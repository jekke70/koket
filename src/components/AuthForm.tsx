import React, {useId, useState} from 'react';
import {Eye, EyeOff, Loader2, Mail} from 'lucide-react';
import {AuthErrorCode, useFirebaseAuth} from '../context/FirebaseAuthContext';
import {UIStrings, useI18n} from '../i18n';

interface AuthFormProps {
  onSuccess?: () => void;
  compact?: boolean;
}

function getAuthErrorMessage(code: AuthErrorCode, t: UIStrings): string | null {
  switch (code) {
    case 'invalid_email':
      return t.authErrInvalidEmail;
    case 'invalid_credentials':
      return t.authErrInvalidCredentials;
    case 'email_in_use':
      return t.authErrEmailInUse;
    case 'weak_password':
      return t.authErrWeakPassword;
    case 'too_many_requests':
      return t.authErrTooManyRequests;
    case 'network_error':
      return t.authErrNetwork;
    case 'operation_not_allowed':
      return t.authErrOperationNotAllowed;
    case 'missing_email':
      return t.authErrMissingEmail;
    case 'missing_password':
      return t.authErrMissingPassword;
    case 'signin_failed':
      return t.plusGoogleAuthError;
    default:
      return null;
  }
}

export const AuthForm: React.FC<AuthFormProps> = ({onSuccess, compact = false}) => {
  const {t} = useI18n();
  const {
    isSigningIn,
    authErrorCode,
    signInWithGoogle,
    signInWithEmail,
    registerWithEmail,
    sendPasswordReset,
    clearAuthError,
  } = useFirebaseAuth();

  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [resetMessage, setResetMessage] = useState<string | null>(null);

  const emailId = useId();
  const passwordId = useId();

  const errorMessage = getAuthErrorMessage(authErrorCode, t);

  const handleModeChange = (nextMode: 'signin' | 'signup') => {
    setMode(nextMode);
    setResetMessage(null);
    clearAuthError();
  };

  const handleGoogleClick = async () => {
    setResetMessage(null);
    const ok = await signInWithGoogle();
    if (ok) {
      onSuccess?.();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setResetMessage(null);
    const ok =
      mode === 'signin'
        ? await signInWithEmail(email, password)
        : await registerWithEmail(email, password);
    if (ok) {
      onSuccess?.();
    }
  };

  const handleForgotPassword = async () => {
    setResetMessage(null);
    const trimmed = email.trim();
    const ok = await sendPasswordReset(trimmed);
    if (ok) {
      setResetMessage(t.authResetSent(trimmed));
    }
  };

  return (
    <div className={compact ? 'space-y-3' : 'space-y-3.5'}>
      {/* Continue with Google at the top */}
      <button
        type="button"
        disabled={isSigningIn}
        onClick={() => void handleGoogleClick()}
        className="w-full min-h-[44px] inline-flex items-center justify-center gap-2.5 rounded-xl bg-white hover:bg-[#f8f5ee] border border-[#d6cbb4] hover:border-[#2d5a3c] px-4 py-2.5 text-sm font-semibold text-[#1f2922] transition-colors shadow-2xs disabled:opacity-60 cursor-pointer"
      >
        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="#4285F4"
            d="M23.49 12.27c0-.79-.07-1.55-.2-2.27H12v4.3h6.45c-.28 1.48-1.12 2.74-2.38 3.58v2.97h3.85c2.25-2.07 3.57-5.13 3.57-8.58z"
          />
          <path
            fill="#34A853"
            d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.85-2.97c-1.07.72-2.44 1.15-4.08 1.15-3.14 0-5.8-2.12-6.75-4.97H1.28v3.07C3.25 21.3 7.31 24 12 24z"
          />
          <path
            fill="#FBBC05"
            d="M5.25 14.3a7.17 7.17 0 0 1 0-4.6V6.63H1.28a12 12 0 0 0 0 10.74l3.97-3.07z"
          />
          <path
            fill="#EA4335"
            d="M12 4.73c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0 7.31 0 3.25 2.7 1.28 6.63l3.97 3.07c.95-2.85 3.61-4.97 6.75-4.97z"
          />
        </svg>
        <span>{isSigningIn ? t.plusGoogleSigningIn : t.plusGoogleSignInBtn}</span>
      </button>

      {/* Divider */}
      <div className="relative flex items-center py-0.5">
        <div className="flex-grow border-t border-[#e3d9c6]" />
        <span className="mx-3 shrink-0 text-[11px] font-semibold uppercase tracking-wider text-[#7a6f5d]">
          {t.authOrDivider}
        </span>
        <div className="flex-grow border-t border-[#e3d9c6]" />
      </div>

      {/* Sign in / Create account toggle */}
      <div
        role="tablist"
        aria-label={t.authModalTitle}
        className="grid grid-cols-2 gap-1 rounded-xl bg-[#efe8da] p-1 border border-[#e3d9c6]"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'signin'}
          onClick={() => handleModeChange('signin')}
          className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
            mode === 'signin'
              ? 'bg-[#fdfbf7] text-[#1b3022] shadow-2xs'
              : 'text-[#5c5342] hover:text-[#1b3022]'
          }`}
        >
          {t.authTabSignIn}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'signup'}
          onClick={() => handleModeChange('signup')}
          className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
            mode === 'signup'
              ? 'bg-[#fdfbf7] text-[#1b3022] shadow-2xs'
              : 'text-[#5c5342] hover:text-[#1b3022]'
          }`}
        >
          {t.authTabSignUp}
        </button>
      </div>

      {/* Email & password form */}
      <form onSubmit={(e) => void handleSubmit(e)} noValidate className="space-y-2.5">
        <div className="space-y-1">
          <label htmlFor={emailId} className="block text-xs font-semibold text-[#3a493e]">
            {t.authEmailLabel}
          </label>
          <input
            id={emailId}
            type="email"
            inputMode="email"
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (authErrorCode) clearAuthError();
              if (resetMessage) setResetMessage(null);
            }}
            placeholder={t.authEmailPlaceholder}
            disabled={isSigningIn}
            className="w-full min-h-[42px] rounded-xl bg-white border border-[#d6cbb4] focus:border-[#2d5a3c] px-3.5 text-sm text-[#1f2922] placeholder:text-[#8c8270] focus:outline-none disabled:opacity-60"
          />
        </div>

        <div className="space-y-1">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor={passwordId} className="block text-xs font-semibold text-[#3a493e]">
              {t.authPasswordLabel}
            </label>
            {mode === 'signin' && (
              <button
                type="button"
                disabled={isSigningIn}
                onClick={() => void handleForgotPassword()}
                className="text-xs font-semibold text-[#2d5a3c] hover:text-[#1b3022] underline underline-offset-2 disabled:opacity-60 cursor-pointer"
              >
                {t.authForgotPassword}
              </button>
            )}
          </div>
          <div className="relative">
            <input
              id={passwordId}
              type={showPassword ? 'text' : 'password'}
              autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (authErrorCode) clearAuthError();
              }}
              placeholder={t.authPasswordPlaceholder}
              disabled={isSigningIn}
              className="w-full min-h-[42px] rounded-xl bg-white border border-[#d6cbb4] focus:border-[#2d5a3c] pl-3.5 pr-11 text-sm text-[#1f2922] placeholder:text-[#8c8270] focus:outline-none disabled:opacity-60"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? t.authHidePassword : t.authShowPassword}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 min-h-[34px] min-w-[34px] flex items-center justify-center rounded-lg text-[#5c5342] hover:text-[#1b3022] cursor-pointer"
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Eye className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {errorMessage && (
          <p
            role="alert"
            className="rounded-xl bg-[#fef2f2] border border-[#fecaca] px-3 py-2 text-xs font-medium text-[#b91c1c]"
          >
            {errorMessage}
          </p>
        )}

        {resetMessage && (
          <p
            role="status"
            className="rounded-xl bg-[#e9f5ed] border border-[#b9dfc5] px-3 py-2 text-xs font-medium text-[#1e5631]"
          >
            {resetMessage}
          </p>
        )}

        <button
          type="submit"
          disabled={isSigningIn}
          className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#2d5a3c] hover:bg-[#23472f] active:scale-[0.99] text-white px-4 py-2.5 text-sm font-semibold transition-all disabled:opacity-60 cursor-pointer"
        >
          {isSigningIn ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
              <span>{t.authSubmitting}</span>
            </>
          ) : (
            <>
              <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{mode === 'signin' ? t.authSubmitSignIn : t.authSubmitSignUp}</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
};
