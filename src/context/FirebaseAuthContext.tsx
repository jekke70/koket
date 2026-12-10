import React, {createContext, useCallback, useContext, useEffect, useMemo, useRef, useState} from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  User,
} from 'firebase/auth';
import {doc, getDoc, onSnapshot, serverTimestamp, setDoc} from 'firebase/firestore';
import {
  auth,
  buildFirestoreErrorInfo,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../firebase';

export type AuthErrorCode =
  | 'invalid_email'
  | 'invalid_credentials'
  | 'email_in_use'
  | 'weak_password'
  | 'too_many_requests'
  | 'network_error'
  | 'operation_not_allowed'
  | 'missing_email'
  | 'missing_password'
  | 'signin_failed'
  | null;

interface FirebaseAuthContextValue {
  user: User | null;
  authReady: boolean;
  isPro: boolean;
  isFirebasePlus: boolean;
  isCheckingEntitlement: boolean;
  isSigningIn: boolean;
  authErrorCode: AuthErrorCode;
  signInWithGoogle: () => Promise<boolean>;
  signInWithEmail: (email: string, password: string) => Promise<boolean>;
  registerWithEmail: (email: string, password: string) => Promise<boolean>;
  sendPasswordReset: (email: string) => Promise<boolean>;
  signOutUser: () => Promise<void>;
  refreshEntitlement: () => Promise<void>;
  clearAuthError: () => void;
}

const FirebaseAuthContext = createContext<FirebaseAuthContextValue>({
  user: null,
  authReady: false,
  isPro: false,
  isFirebasePlus: false,
  isCheckingEntitlement: false,
  isSigningIn: false,
  authErrorCode: null,
  signInWithGoogle: async () => false,
  signInWithEmail: async () => false,
  registerWithEmail: async () => false,
  sendPasswordReset: async () => false,
  signOutUser: async () => undefined,
  refreshEntitlement: async () => undefined,
  clearAuthError: () => undefined,
});

function hasEntitlementFlag(data: Record<string, unknown> | undefined): boolean {
  if (!data) return false;
  return (
    data.isAllAccessPlus === true ||
    data.isPlus === true ||
    data.isAllAccessPlus === 'true' ||
    data.isPlus === 'true'
  );
}

function getFirebaseErrorCode(error: unknown): string {
  if (typeof error === 'object' && error !== null && 'code' in error) {
    return String((error as {code?: unknown}).code || '');
  }
  return '';
}

function mapFirebaseAuthError(code: string): AuthErrorCode {
  switch (code) {
    case 'auth/invalid-email':
      return 'invalid_email';
    case 'auth/invalid-credential':
    case 'auth/invalid-login-credentials':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'invalid_credentials';
    case 'auth/email-already-in-use':
      return 'email_in_use';
    case 'auth/weak-password':
      return 'weak_password';
    case 'auth/too-many-requests':
      return 'too_many_requests';
    case 'auth/network-request-failed':
      return 'network_error';
    case 'auth/operation-not-allowed':
      return 'operation_not_allowed';
    default:
      return 'signin_failed';
  }
}

export const FirebaseAuthProvider: React.FC<{children: React.ReactNode}> = ({children}) => {
  const [user, setUser] = useState<User | null>(() => auth.currentUser);
  const [authReady, setAuthReady] = useState<boolean>(() => Boolean(auth.currentUser));
  const [isFirebasePlus, setIsFirebasePlus] = useState(false);
  const [isCheckingEntitlement, setIsCheckingEntitlement] = useState(true);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [authErrorCode, setAuthErrorCode] = useState<AuthErrorCode>(null);
  const syncedUidRef = useRef<string | null>(null);

  const syncUserDocument = useCallback(async (firebaseUser: User, explicitAuthEvent = false) => {
    const targetUid = firebaseUser.uid;
    if (!targetUid) return;
    if (!explicitAuthEvent && syncedUidRef.current === targetUid) {
      return;
    }

    const userDocPath = `users/${targetUid}`;
    const userDocRef = doc(db, 'users', targetUid);

    let docExists = false;
    try {
      const snap = await getDoc(userDocRef);
      docExists = snap.exists();
      if (docExists) {
        const data = snap.data() as Record<string, unknown>;
        setIsFirebasePlus(hasEntitlementFlag(data));
      }
      setIsCheckingEntitlement(false);
    } catch (error) {
      const errInfo = buildFirestoreErrorInfo(error, OperationType.GET, userDocPath);
      console.warn('Firestore users/{uid} read notice during profile sync:', JSON.stringify(errInfo));
    }

    const cleanEmail = (firebaseUser.email || '').trim().slice(0, 320);
    if (cleanEmail.length < 3) {
      syncedUidRef.current = targetUid;
      return;
    }

    const cleanDisplayName = (firebaseUser.displayName || '').trim().slice(0, 120);
    const rawProvider = firebaseUser.providerData?.[0]?.providerId || 'password';
    const cleanProvider = rawProvider.trim().slice(0, 40) || 'password';

    const basePayload: Record<string, unknown> = {
      uid: targetUid,
      email: cleanEmail,
      authProvider: cleanProvider,
      updatedAt: serverTimestamp(),
      lastLoginAt: serverTimestamp(),
    };
    if (cleanDisplayName) {
      basePayload.displayName = cleanDisplayName;
    }

    try {
      if (!docExists) {
        await setDoc(
          userDocRef,
          {
            ...basePayload,
            createdAt: serverTimestamp(),
          },
          {merge: true}
        );
      } else {
        await setDoc(userDocRef, basePayload, {merge: true});
      }
      syncedUidRef.current = targetUid;
    } catch (error) {
      const errInfo = buildFirestoreErrorInfo(
        error,
        docExists ? OperationType.UPDATE : OperationType.CREATE,
        userDocPath
      );
      console.warn('Firestore users/{uid} profile sync notice:', JSON.stringify(errInfo));
    }
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      auth,
      (nextUser) => {
        setUser(nextUser);
        setAuthReady(true);
        if (nextUser) {
          void syncUserDocument(nextUser, false);
        } else {
          syncedUidRef.current = null;
        }
      },
      (error) => {
        console.warn('Firebase Auth state listener error:', error);
        setUser(auth.currentUser ?? null);
        setAuthReady(true);
      }
    );
    return unsubscribe;
  }, [syncUserDocument]);

  const uid = user?.uid ?? null;

  const fetchEntitlementOnce = useCallback(async (targetUid: string) => {
    const userDocPath = `users/${targetUid}`;
    try {
      const snap = await getDoc(doc(db, 'users', targetUid));
      const data = snap.exists() ? (snap.data() as Record<string, unknown>) : undefined;
      setIsFirebasePlus(hasEntitlementFlag(data));
      setIsCheckingEntitlement(false);
    } catch (error) {
      setIsCheckingEntitlement(false);
      const errInfo = buildFirestoreErrorInfo(error, OperationType.GET, userDocPath);
      console.warn('Firestore users/{uid} getDoc notice:', JSON.stringify(errInfo));
    }
  }, []);

  useEffect(() => {
    if (!uid) {
      setIsFirebasePlus(false);
      setIsCheckingEntitlement(false);
      return;
    }

    const userDocPath = `users/${uid}`;
    setIsCheckingEntitlement(true);

    // 1) Immediate one-shot getDoc read so Pro/Plus access unlocks immediately upon login
    void fetchEntitlementOnce(uid);

    // 2) Live onSnapshot listener on users/{uid} in the (default) campsite-swe Firestore database
    const userDocRef = doc(db, 'users', uid);
    const unsubscribe = onSnapshot(
      userDocRef,
      (snapshot) => {
        const data = snapshot.exists()
          ? (snapshot.data() as Record<string, unknown>)
          : undefined;
        setIsFirebasePlus(hasEntitlementFlag(data));
        setIsCheckingEntitlement(false);
      },
      (error) => {
        setIsCheckingEntitlement(false);
        try {
          handleFirestoreError(error, OperationType.GET, userDocPath);
        } catch {
          // Structured error logged
        }
      }
    );

    return () => {
      unsubscribe();
    };
  }, [uid, fetchEntitlementOnce]);

  const signInWithGoogle = useCallback(async (): Promise<boolean> => {
    setAuthErrorCode(null);
    setIsSigningIn(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      if (result.user) {
        setUser(result.user);
        setAuthReady(true);
        await syncUserDocument(result.user, true);
        void fetchEntitlementOnce(result.user.uid);
        return true;
      }
      return false;
    } catch (error) {
      const code = getFirebaseErrorCode(error);
      if (code !== 'auth/popup-closed-by-user' && code !== 'auth/cancelled-popup-request') {
        console.error('Google Sign-In error:', error);
        setAuthErrorCode(mapFirebaseAuthError(code));
      }
      return false;
    } finally {
      setIsSigningIn(false);
    }
  }, [fetchEntitlementOnce, syncUserDocument]);

  const signInWithEmail = useCallback(
    async (emailInput: string, password: string): Promise<boolean> => {
      const email = emailInput.trim();
      if (!email) {
        setAuthErrorCode('missing_email');
        return false;
      }
      if (!password) {
        setAuthErrorCode('missing_password');
        return false;
      }

      setAuthErrorCode(null);
      setIsSigningIn(true);
      try {
        const result = await signInWithEmailAndPassword(auth, email, password);
        if (result.user) {
          setUser(result.user);
          setAuthReady(true);
          await syncUserDocument(result.user, true);
          void fetchEntitlementOnce(result.user.uid);
          return true;
        }
        return false;
      } catch (error) {
        const code = getFirebaseErrorCode(error);
        console.error('Email Sign-In error:', code || error);
        setAuthErrorCode(mapFirebaseAuthError(code));
        return false;
      } finally {
        setIsSigningIn(false);
      }
    },
    [fetchEntitlementOnce, syncUserDocument]
  );

  const registerWithEmail = useCallback(
    async (emailInput: string, password: string): Promise<boolean> => {
      const email = emailInput.trim();
      if (!email) {
        setAuthErrorCode('missing_email');
        return false;
      }
      if (!password) {
        setAuthErrorCode('missing_password');
        return false;
      }
      if (password.length < 6) {
        setAuthErrorCode('weak_password');
        return false;
      }

      setAuthErrorCode(null);
      setIsSigningIn(true);
      try {
        const result = await createUserWithEmailAndPassword(auth, email, password);
        if (result.user) {
          setUser(result.user);
          setAuthReady(true);
          await syncUserDocument(result.user, true);
          void fetchEntitlementOnce(result.user.uid);
          return true;
        }
        return false;
      } catch (error) {
        const code = getFirebaseErrorCode(error);
        console.error('Email Sign-Up error:', code || error);
        setAuthErrorCode(mapFirebaseAuthError(code));
        return false;
      } finally {
        setIsSigningIn(false);
      }
    },
    [fetchEntitlementOnce, syncUserDocument]
  );

  const sendPasswordReset = useCallback(async (emailInput: string): Promise<boolean> => {
    const email = emailInput.trim();
    if (!email) {
      setAuthErrorCode('missing_email');
      return false;
    }

    setAuthErrorCode(null);
    setIsSigningIn(true);
    try {
      await sendPasswordResetEmail(auth, email);
      return true;
    } catch (error) {
      const code = getFirebaseErrorCode(error);
      console.error('Password reset error:', code || error);
      setAuthErrorCode(mapFirebaseAuthError(code));
      return false;
    } finally {
      setIsSigningIn(false);
    }
  }, []);

  const signOutUser = useCallback(async () => {
    setAuthErrorCode(null);
    try {
      await signOut(auth);
      syncedUidRef.current = null;
      setUser(null);
      setIsFirebasePlus(false);
    } catch (error) {
      console.error('Firebase Sign-Out error:', error);
    }
  }, []);

  const refreshEntitlement = useCallback(async () => {
    const activeUid = auth.currentUser?.uid ?? uid;
    if (!activeUid) return;
    await fetchEntitlementOnce(activeUid);
  }, [uid, fetchEntitlementOnce]);

  const clearAuthError = useCallback(() => {
    setAuthErrorCode(null);
  }, []);

  const isPro = isFirebasePlus;

  const value = useMemo<FirebaseAuthContextValue>(
    () => ({
      user,
      authReady,
      isPro,
      isFirebasePlus,
      isCheckingEntitlement,
      isSigningIn,
      authErrorCode,
      signInWithGoogle,
      signInWithEmail,
      registerWithEmail,
      sendPasswordReset,
      signOutUser,
      refreshEntitlement,
      clearAuthError,
    }),
    [
      user,
      authReady,
      isPro,
      isFirebasePlus,
      isCheckingEntitlement,
      isSigningIn,
      authErrorCode,
      signInWithGoogle,
      signInWithEmail,
      registerWithEmail,
      sendPasswordReset,
      signOutUser,
      refreshEntitlement,
      clearAuthError,
    ]
  );

  return <FirebaseAuthContext.Provider value={value}>{children}</FirebaseAuthContext.Provider>;
};

export function useFirebaseAuth(): FirebaseAuthContextValue {
  return useContext(FirebaseAuthContext);
}
