import React, {createContext, useCallback, useContext, useEffect, useMemo, useState} from 'react';
import {onAuthStateChanged, signInWithPopup, signOut, User} from 'firebase/auth';
import {doc, getDoc, onSnapshot} from 'firebase/firestore';
import {
  auth,
  buildFirestoreErrorInfo,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../firebase';

interface FirebaseAuthContextValue {
  user: User | null;
  authReady: boolean;
  isPro: boolean;
  isFirebasePlus: boolean;
  isCheckingEntitlement: boolean;
  isSigningIn: boolean;
  authErrorCode: 'signin_failed' | null;
  signInWithGoogle: () => Promise<void>;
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
  signInWithGoogle: async () => undefined,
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

export const FirebaseAuthProvider: React.FC<{children: React.ReactNode}> = ({children}) => {
  const [user, setUser] = useState<User | null>(() => auth.currentUser);
  const [authReady, setAuthReady] = useState<boolean>(() => Boolean(auth.currentUser));
  const [isFirebasePlus, setIsFirebasePlus] = useState(false);
  const [isCheckingEntitlement, setIsCheckingEntitlement] = useState(true);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [authErrorCode, setAuthErrorCode] = useState<'signin_failed' | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      auth,
      (nextUser) => {
        setUser(nextUser);
        setAuthReady(true);
      },
      (error) => {
        console.warn('Firebase Auth state listener error:', error);
        setUser(auth.currentUser ?? null);
        setAuthReady(true);
      }
    );
    return unsubscribe;
  }, []);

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

  const signInWithGoogle = useCallback(async () => {
    setAuthErrorCode(null);
    setIsSigningIn(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      if (result.user) {
        setUser(result.user);
        setAuthReady(true);
        void fetchEntitlementOnce(result.user.uid);
      }
    } catch (error) {
      const code =
        typeof error === 'object' && error !== null && 'code' in error
          ? String((error as {code?: unknown}).code)
          : '';
      if (code !== 'auth/popup-closed-by-user' && code !== 'auth/cancelled-popup-request') {
        console.error('Google Sign-In error:', error);
        setAuthErrorCode('signin_failed');
      }
    } finally {
      setIsSigningIn(false);
    }
  }, [fetchEntitlementOnce]);

  const signOutUser = useCallback(async () => {
    setAuthErrorCode(null);
    try {
      await signOut(auth);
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
