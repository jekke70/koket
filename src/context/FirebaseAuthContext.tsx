import React, {createContext, useCallback, useContext, useEffect, useMemo, useState} from 'react';
import {onAuthStateChanged, signInWithPopup, signOut, User} from 'firebase/auth';
import {doc, onSnapshot} from 'firebase/firestore';
import {
  auth,
  buildFirestoreErrorInfo,
  db,
  googleProvider,
  handleFirestoreError,
  hasNamedDatabase,
  OperationType,
  sharedDefaultDb,
} from '../firebase';

interface FirebaseAuthContextValue {
  user: User | null;
  authReady: boolean;
  isFirebasePlus: boolean;
  isCheckingEntitlement: boolean;
  isSigningIn: boolean;
  authErrorCode: 'signin_failed' | null;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
  clearAuthError: () => void;
}

const FirebaseAuthContext = createContext<FirebaseAuthContextValue>({
  user: null,
  authReady: false,
  isFirebasePlus: false,
  isCheckingEntitlement: false,
  isSigningIn: false,
  authErrorCode: null,
  signInWithGoogle: async () => undefined,
  signOutUser: async () => undefined,
  clearAuthError: () => undefined,
});

function hasEntitlementFlag(data: Record<string, unknown> | undefined): boolean {
  if (!data) return false;
  return data.isAllAccessPlus === true || data.isPlus === true;
}

export const FirebaseAuthProvider: React.FC<{children: React.ReactNode}> = ({children}) => {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [defaultDbPlus, setDefaultDbPlus] = useState(false);
  const [appletDbPlus, setAppletDbPlus] = useState(false);
  const [defaultDbChecked, setDefaultDbChecked] = useState(true);
  const [appletDbChecked, setAppletDbChecked] = useState(true);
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
        setUser(null);
        setAuthReady(true);
      }
    );
    return unsubscribe;
  }, []);

  const uid = user?.uid ?? null;

  useEffect(() => {
    if (!authReady || !uid) {
      setDefaultDbPlus(false);
      setAppletDbPlus(false);
      setDefaultDbChecked(true);
      setAppletDbChecked(true);
      return;
    }

    const userDocPath = `users/${uid}`;
    setDefaultDbChecked(false);
    setAppletDbChecked(!hasNamedDatabase);

    const unsubscribers: (() => void)[] = [];

    // 1) Listen to shared (default) Firestore database in campsite-swe
    const defaultRef = doc(sharedDefaultDb, 'users', uid);
    unsubscribers.push(
      onSnapshot(
        defaultRef,
        (snapshot) => {
          const data = snapshot.exists()
            ? (snapshot.data() as Record<string, unknown>)
            : undefined;
          setDefaultDbPlus(hasEntitlementFlag(data));
          setDefaultDbChecked(true);
        },
        (error) => {
          setDefaultDbPlus(false);
          setDefaultDbChecked(true);
          if (!hasNamedDatabase) {
            handleFirestoreError(error, OperationType.GET, userDocPath);
          } else {
            const errInfo = buildFirestoreErrorInfo(error, OperationType.GET, userDocPath);
            console.warn('Shared (default) Firestore lookup notice:', JSON.stringify(errInfo));
          }
        }
      )
    );

    // 2) Also listen to the applet's configured Firestore database if separate from (default)
    if (hasNamedDatabase) {
      const appletRef = doc(db, 'users', uid);
      unsubscribers.push(
        onSnapshot(
          appletRef,
          (snapshot) => {
            const data = snapshot.exists()
              ? (snapshot.data() as Record<string, unknown>)
              : undefined;
            setAppletDbPlus(hasEntitlementFlag(data));
            setAppletDbChecked(true);
          },
          (error) => {
            setAppletDbPlus(false);
            setAppletDbChecked(true);
            handleFirestoreError(error, OperationType.GET, userDocPath);
          }
        )
      );
    }

    return () => {
      for (const unsub of unsubscribers) {
        unsub();
      }
    };
  }, [authReady, uid]);

  const signInWithGoogle = useCallback(async () => {
    setAuthErrorCode(null);
    setIsSigningIn(true);
    try {
      await signInWithPopup(auth, googleProvider);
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
  }, []);

  const signOutUser = useCallback(async () => {
    setAuthErrorCode(null);
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Firebase Sign-Out error:', error);
    }
  }, []);

  const clearAuthError = useCallback(() => {
    setAuthErrorCode(null);
  }, []);

  const isFirebasePlus = defaultDbPlus || appletDbPlus;
  const isCheckingEntitlement = Boolean(uid) && (!defaultDbChecked || !appletDbChecked);

  const value = useMemo<FirebaseAuthContextValue>(
    () => ({
      user,
      authReady,
      isFirebasePlus,
      isCheckingEntitlement,
      isSigningIn,
      authErrorCode,
      signInWithGoogle,
      signOutUser,
      clearAuthError,
    }),
    [
      user,
      authReady,
      isFirebasePlus,
      isCheckingEntitlement,
      isSigningIn,
      authErrorCode,
      signInWithGoogle,
      signOutUser,
      clearAuthError,
    ]
  );

  return <FirebaseAuthContext.Provider value={value}>{children}</FirebaseAuthContext.Provider>;
};

export function useFirebaseAuth(): FirebaseAuthContextValue {
  return useContext(FirebaseAuthContext);
}
