import React, {useEffect, useState} from 'react';
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Crown,
  ExternalLink,
  Gift,
  KeyRound,
  LogOut,
  PlusCircle,
  Printer,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import {Recipe} from '../types';
import {CATEGORY_META} from '../utils/recipeUtils';
import {STRIPE_CHECKOUT_URL, verifyVipCode} from '../utils/plusAccess';
import {useFirebaseAuth} from '../context/FirebaseAuthContext';
import {buildCrazyCamperUrl, getLocalizedTimeLabel, useI18n} from '../i18n';
import {LEGAL_CONTENT, LegalTab} from '../i18n/legal';
import {RecipeImage} from './RecipeImage';

function detectInstalledAndroidOrTwa(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    if (window.sessionStorage.getItem('cc_twa_detected') === '1') {
      return true;
    }
    const ref = document.referrer || '';
    if (ref.startsWith('android-app://')) {
      window.sessionStorage.setItem('cc_twa_detected', '1');
      return true;
    }
    const ua = window.navigator.userAgent || '';
    const isAndroid = /android/i.test(ua);
    const isAndroidWebView = /;\s*wv\)/i.test(ua);
    const isStandalone =
      window.matchMedia?.('(display-mode: standalone)').matches ||
      window.matchMedia?.('(display-mode: fullscreen)').matches ||
      window.matchMedia?.('(display-mode: minimal-ui)').matches;
    return isAndroid && (isStandalone || isAndroidWebView);
  } catch {
    return false;
  }
}

interface PlusUpgradeModalProps {
  open: boolean;
  isPlusUnlocked: boolean;
  contextRecipe: Recipe | null;
  contextReason: string | null;
  onClose: () => void;
  onUnlockPlus: (source: 'vip' | 'stripe') => void;
  onPrintBook: () => void;
  onOpenCustomRecipe: () => void;
  onOpenLegal?: (tab: LegalTab) => void;
}

export const PlusUpgradeModal: React.FC<PlusUpgradeModalProps> = ({
  open,
  isPlusUnlocked,
  contextRecipe,
  contextReason,
  onClose,
  onUnlockPlus,
  onPrintBook,
  onOpenCustomRecipe,
  onOpenLegal,
}) => {
  const {lang, t} = useI18n();
  const legal = LEGAL_CONTENT[lang];
  const {
    user,
    isFirebasePlus,
    isCheckingEntitlement,
    isSigningIn,
    authErrorCode,
    signInWithGoogle,
    signOutUser,
    refreshEntitlement,
    clearAuthError,
  } = useFirebaseAuth();
  const [showVipForm, setShowVipForm] = useState(false);
  const [vipInput, setVipInput] = useState('');
  const [vipError, setVipError] = useState<string | null>(null);
  const [isAndroidTwa] = useState<boolean>(detectInstalledAndroidOrTwa);

  const stripeUrl = STRIPE_CHECKOUT_URL;

  useEffect(() => {
    if (!open) return;
    setVipInput('');
    setVipError(null);
    setShowVipForm(false);
    clearAuthError();
    if (user && !isFirebasePlus) {
      void refreshEntitlement();
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose, clearAuthError, user, isFirebasePlus, refreshEntitlement]);

  if (!open) return null;

  const handleVipSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = verifyVipCode(vipInput);
    if (result.ok) {
      setVipError(null);
      onUnlockPlus('vip');
      onClose();
    } else {
      const errorMsg =
        result.errorCode === 'not_configured'
          ? t.plusVipNotConfigured
          : result.errorCode === 'empty'
            ? t.plusVipEmpty
            : t.plusVipInvalid;
      setVipError(errorMsg);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#132218]/75 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="plus-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg max-h-[92vh] flex flex-col rounded-t-3xl sm:rounded-2xl bg-[#fdfbf7] text-[#1f2922] shadow-2xl border border-[#ddd2bc] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Forest Green + Warm Gold Header */}
        <div className="bg-[#1b3022] text-[#fdfbf7] px-5 sm:px-6 py-4 flex items-start justify-between gap-3 border-b border-[#d97706]/30">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#fbbf24]">
              <Crown className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isPlusUnlocked ? t.plusKickerActive : t.plusKickerFree}</span>
            </div>
            <h2
              id="plus-modal-title"
              className="font-display text-xl sm:text-2xl font-bold leading-tight text-[#fdfbf7]"
            >
              {isPlusUnlocked ? t.plusTitleActive : t.plusTitleFree}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeBtn}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-5 sm:p-6 space-y-5">
          {isPlusUnlocked ? (
            <div className="space-y-5">
              <div className="rounded-xl bg-[#e9f5ed] border border-[#b9dfc5] p-4 flex items-start gap-3">
                <span className="w-9 h-9 rounded-lg bg-[#2d5a3c] text-white flex items-center justify-center shrink-0">
                  <Check className="w-5 h-5" aria-hidden="true" />
                </span>
                <div className="space-y-1">
                  <p className="font-semibold text-sm text-[#1b3022]">{t.plusActiveHeading}</p>
                  <p className="text-xs sm:text-sm text-[#3c5243] leading-relaxed">
                    {t.plusActiveBody}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    window.setTimeout(onPrintBook, 120);
                  }}
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#2d5a3c] hover:bg-[#23472f] text-white px-4 py-3 text-sm font-semibold transition-colors cursor-pointer"
                >
                  <Printer className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.plusPrintBookBtn}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenCustomRecipe();
                  }}
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#ebe3d3] hover:bg-[#dfd4be] text-[#1b3022] px-4 py-3 text-sm font-semibold transition-colors cursor-pointer"
                >
                  <PlusCircle className="w-4 h-4 shrink-0 text-[#2d5a3c]" aria-hidden="true" />
                  <span>{t.addCustomBtnShort}</span>
                </button>
              </div>

              {user ? (
                <div className="pt-3 border-t border-[#e8decb] flex items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2.5 min-w-0">
                    {user.photoURL ? (
                      <img
                        src={user.photoURL}
                        alt=""
                        referrerPolicy="no-referrer"
                        className="w-8 h-8 rounded-full object-cover border border-[#ddd2bc] shrink-0"
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="w-8 h-8 rounded-full bg-[#2d5a3c] text-white text-xs font-bold flex items-center justify-center shrink-0"
                      >
                        {(user.displayName || user.email || 'G').trim().charAt(0).toUpperCase()}
                      </span>
                    )}
                    <div className="min-w-0">
                      <p className="font-semibold text-[#1b3022] truncate">
                        {t.plusGoogleSignedInAs(
                          user.displayName && user.email
                            ? `${user.displayName} (${user.email})`
                            : user.email || user.displayName || user.uid
                        )}
                      </p>
                      {isFirebasePlus && (
                        <p className="text-[#2d5a3c] mt-0.5">{t.plusGoogleActiveViaAccount}</p>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => void signOutUser()}
                    className="min-h-[36px] inline-flex items-center gap-1.5 rounded-lg bg-[#f5f0e6] hover:bg-[#ebe3d3] border border-[#ddd2bc] px-3 py-1.5 font-semibold text-[#4a564d] hover:text-[#1b3022] transition-colors shrink-0 cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.plusGoogleSignOutBtn}</span>
                  </button>
                </div>
              ) : (
                <div className="pt-3 border-t border-[#e8decb] space-y-2">
                  <button
                    type="button"
                    disabled={isSigningIn}
                    onClick={() => void signInWithGoogle()}
                    className="w-full min-h-[42px] inline-flex items-center justify-center gap-2 rounded-xl bg-white hover:bg-[#f8f5ee] border border-[#d6cbb4] hover:border-[#2d5a3c] px-4 py-2 text-xs sm:text-sm font-semibold text-[#1f2922] transition-colors disabled:opacity-60 cursor-pointer"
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
                </div>
              )}
            </div>
          ) : (
            <>
              {/* Contextual preview if opened from a locked recipe */}
              {contextRecipe && (
                <div className="flex items-center gap-3.5 rounded-xl bg-[#f5f0e6] border border-[#e3d9c6] p-3">
                  <div className="w-20 h-16 rounded-lg overflow-hidden shrink-0 bg-[#ebe3d3]">
                    <RecipeImage
                      src={
                        contextRecipe.imageUrl ||
                        contextRecipe.image ||
                        CATEGORY_META[contextRecipe.category].image
                      }
                      title={contextRecipe.title}
                      category={contextRecipe.category}
                      compact
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-wide text-[#b45309]">
                      {t.plusContextKicker(getLocalizedTimeLabel(contextRecipe, t.minUnit))}
                    </p>
                    <p className="font-display font-bold text-base text-[#1b3022] truncate">
                      {contextRecipe.title}
                    </p>
                    <p className="text-xs text-[#58655b] line-clamp-1">{t.plusContextHint}</p>
                  </div>
                </div>
              )}

              {!contextRecipe && contextReason && (
                <div className="rounded-xl bg-[#fef3c7]/70 border border-[#f59e0b]/40 px-4 py-3 text-xs sm:text-sm font-medium text-[#78350f]">
                  {contextReason}
                </div>
              )}

              {/* Value Proposition List (4 exact perks) */}
              <div className="space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-[#665b48]">
                  {t.plusBenefitsHeading}
                </p>

                <ul className="space-y-2.5">
                  <li className="flex items-start gap-3 rounded-xl bg-[#f5f0e6]/70 border border-[#e8decb] p-3">
                    <span
                      aria-hidden="true"
                      className="w-8 h-8 rounded-lg bg-[#2d5a3c]/12 text-[#2d5a3c] flex items-center justify-center shrink-0 text-base"
                    >
                      🍳
                    </span>
                    <div className="text-sm leading-snug">
                      <strong className="text-[#1b3022]">{t.plusBenefit1Strong}</strong>{' '}
                      <span className="text-[#4a564d]">{t.plusBenefit1Rest}</span>
                    </div>
                  </li>

                  <li className="flex items-start gap-3 rounded-xl bg-[#f5f0e6]/70 border border-[#e8decb] p-3">
                    <span
                      aria-hidden="true"
                      className="w-8 h-8 rounded-lg bg-[#2d5a3c]/12 text-[#2d5a3c] flex items-center justify-center shrink-0"
                    >
                      <BookOpen className="w-4 h-4" />
                    </span>
                    <div className="text-sm leading-snug">
                      <strong className="text-[#1b3022]">{t.plusBenefit2Strong}</strong>{' '}
                      <span className="text-[#4a564d]">{t.plusBenefit2Rest}</span>
                    </div>
                  </li>

                  <li className="flex items-start gap-3 rounded-xl bg-[#f5f0e6]/70 border border-[#e8decb] p-3">
                    <span
                      aria-hidden="true"
                      className="w-8 h-8 rounded-lg bg-[#2d5a3c]/12 text-[#2d5a3c] flex items-center justify-center shrink-0"
                    >
                      <PlusCircle className="w-4 h-4" />
                    </span>
                    <div className="text-sm leading-snug">
                      <strong className="text-[#1b3022]">{t.plusBenefit3Strong}</strong>{' '}
                      <span className="text-[#4a564d]">{t.plusBenefit3Rest}</span>
                    </div>
                  </li>

                  <li className="flex items-start gap-3 rounded-xl bg-[#fef3c7]/60 border border-[#f59e0b]/45 p-3">
                    <span
                      aria-hidden="true"
                      className="w-8 h-8 rounded-lg bg-[#d97706] text-white flex items-center justify-center shrink-0"
                    >
                      <Gift className="w-4 h-4" />
                    </span>
                    <div className="text-sm leading-snug space-y-1">
                      <p>
                        <strong className="text-[#92400e]">{t.plusBenefit4Strong}</strong>{' '}
                        <span className="text-[#5c3d16]">
                          {t.plusBenefit4Before}{' '}
                          <strong className="text-[#78350f]">{t.plusBenefit4Highlight}</strong>{' '}
                          {t.plusBenefit4After}
                        </span>
                      </p>
                      <p className="text-xs text-[#854d0e] font-medium leading-relaxed">
                        {t.plusBenefit4Note}
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Primary Checkout CTA */}
              <div className="space-y-2.5 pt-1">
                <a
                  href={stripeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[54px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#d97706] hover:bg-[#b45309] active:scale-[0.99] text-white px-5 py-3.5 text-base font-bold shadow-md transition-all text-center"
                >
                  <Sparkles className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>{t.plusCtaBtn}</span>
                  <ExternalLink className="w-4 h-4 shrink-0 opacity-85" aria-hidden="true" />
                </a>

                <p className="flex items-center justify-center gap-1.5 text-xs text-[#645a48] text-center">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#2d5a3c] shrink-0" aria-hidden="true" />
                  <span>{t.plusTrustNote}</span>
                </p>

                {onOpenLegal && (
                  <p className="text-[11px] text-[#7a6f5d] text-center leading-relaxed">
                    {legal.plusLegalPrefix}{' '}
                    <button
                      type="button"
                      onClick={() => onOpenLegal('terms')}
                      className="underline underline-offset-2 hover:text-[#1b3022] cursor-pointer"
                    >
                      {legal.footerTermsLink}
                    </button>{' '}
                    {legal.plusLegalAnd}{' '}
                    <button
                      type="button"
                      onClick={() => onOpenLegal('privacy')}
                      className="underline underline-offset-2 hover:text-[#1b3022] cursor-pointer"
                    >
                      {legal.footerPrivacyLink}
                    </button>
                    .
                  </p>
                )}

                {!isPlusUnlocked && !isFirebasePlus && !isAndroidTwa && (
                  <div className="rounded-xl bg-[#f5f0e6] border border-[#ddd2bc] p-3.5 space-y-2.5 text-center">
                    <p className="text-xs sm:text-[13px] text-[#3a493e] leading-relaxed font-medium">
                      {t.plusAllAccessText}
                    </p>
                    <a
                      href={buildCrazyCamperUrl('https://crazycamper.org/#all-access', lang)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full min-h-[42px] inline-flex items-center justify-center rounded-xl bg-[#1b3022] hover:bg-[#2d5a3c] active:scale-[0.99] text-[#fdfbf7] px-4 py-2.5 text-xs sm:text-sm font-bold transition-colors shadow-2xs"
                    >
                      {t.plusAllAccessBtn}
                    </a>
                  </div>
                )}
              </div>

              {/* Crazy Camper Account (Google Sign-In for All-Access Plus / Campsite Swe Plus) */}
              <div className="pt-3 border-t border-[#e8decb] space-y-2.5">
                <p className="text-xs font-semibold text-[#5c5342] text-center">
                  {t.plusGoogleHeading}
                </p>

                {!user ? (
                  <button
                    type="button"
                    disabled={isSigningIn}
                    onClick={() => void signInWithGoogle()}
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
                ) : (
                  <div className="rounded-xl bg-[#f5f0e6] border border-[#e3d9c6] p-3 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0 text-xs">
                      {user.photoURL ? (
                        <img
                          src={user.photoURL}
                          alt=""
                          referrerPolicy="no-referrer"
                          className="w-8 h-8 rounded-full object-cover border border-[#ddd2bc] shrink-0"
                        />
                      ) : (
                        <span
                          aria-hidden="true"
                          className="w-8 h-8 rounded-full bg-[#2d5a3c] text-white text-xs font-bold flex items-center justify-center shrink-0"
                        >
                          {(user.displayName || user.email || 'G').trim().charAt(0).toUpperCase()}
                        </span>
                      )}
                      <div className="min-w-0">
                        <p className="font-semibold text-[#1b3022] truncate">
                          {t.plusGoogleSignedInAs(
                            user.displayName && user.email
                              ? `${user.displayName} (${user.email})`
                              : user.email || user.displayName || user.uid
                          )}
                        </p>
                        <p className="text-[#5c5342] mt-0.5">
                          {isCheckingEntitlement ? t.plusGoogleChecking : t.plusGoogleNoPlusFound}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => void signOutUser()}
                      className="min-h-[36px] inline-flex items-center gap-1.5 rounded-lg bg-white hover:bg-[#ebe3d3] border border-[#d6cbb4] px-3 py-1.5 text-xs font-semibold text-[#4a564d] hover:text-[#1b3022] transition-colors shrink-0 cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.plusGoogleSignOutBtn}</span>
                    </button>
                  </div>
                )}

                {authErrorCode === 'signin_failed' && (
                  <p role="alert" className="text-xs font-medium text-[#b91c1c] text-center">
                    {t.plusGoogleAuthError}
                  </p>
                )}
              </div>

              {/* Discreet VIP / Value Code Toggle */}
              <div className="pt-2 border-t border-[#e8decb]">
                <button
                  type="button"
                  onClick={() => {
                    setShowVipForm((prev) => !prev);
                    setVipError(null);
                  }}
                  aria-expanded={showVipForm}
                  className="w-full flex items-center justify-center gap-1.5 py-1.5 text-xs font-semibold text-[#5c5342] hover:text-[#1b3022] transition-colors cursor-pointer"
                >
                  <KeyRound className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.plusHaveVipCode}</span>
                  {showVipForm ? (
                    <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                </button>

                {showVipForm && (
                  <form onSubmit={handleVipSubmit} className="mt-2.5 space-y-2">
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={vipInput}
                        onChange={(e) => {
                          setVipInput(e.target.value);
                          if (vipError) setVipError(null);
                        }}
                        placeholder={t.plusVipPlaceholder}
                        aria-label={t.plusVipPlaceholder}
                        autoComplete="off"
                        spellCheck={false}
                        className="flex-1 min-h-[44px] rounded-xl bg-white border border-[#d6cbb4] focus:border-[#2d5a3c] px-3.5 text-sm text-[#1f2922] placeholder:text-[#8c8270] focus:outline-none uppercase tracking-wide"
                      />
                      <button
                        type="submit"
                        className="min-h-[44px] rounded-xl bg-[#2d5a3c] hover:bg-[#23472f] text-white px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {t.plusVipActivateBtn}
                      </button>
                    </div>
                    {vipError && (
                      <p role="alert" className="text-xs font-medium text-[#b91c1c] px-1">
                        {vipError}
                      </p>
                    )}
                  </form>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
