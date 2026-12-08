import React, {useEffect, useRef, useState} from 'react';
import {Check, ChevronDown, Download, Grid2x2, LogOut} from 'lucide-react';
import {useFirebaseAuth} from '../context/FirebaseAuthContext';
import {useI18n} from '../i18n';
import {LanguageSwitcher} from './LanguageSwitcher';

interface HeaderProps {
  isInstalled: boolean;
  isPlusUnlocked: boolean;
  onInstallClick: () => void;
  onOpenAppsModal: () => void;
  onOpenPlusModal: () => void;
}

const GoogleIcon: React.FC<{className?: string}> = ({className = 'w-4 h-4 shrink-0'}) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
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
);

export const Header: React.FC<HeaderProps> = ({
  isInstalled,
  isPlusUnlocked,
  onInstallClick,
  onOpenAppsModal,
  onOpenPlusModal,
}) => {
  const {t} = useI18n();
  const {
    user,
    isFirebasePlus,
    isCheckingEntitlement,
    isSigningIn,
    signInWithGoogle,
    signOutUser,
  } = useFirebaseAuth();
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const accountMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!accountMenuOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (accountMenuRef.current && !accountMenuRef.current.contains(e.target as Node)) {
        setAccountMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAccountMenuOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [accountMenuOpen]);

  const userDisplayLabel = user?.displayName || user?.email || '';
  const userInitial = (user?.displayName || user?.email || 'G').trim().charAt(0).toUpperCase();

  return (
    <header className="sticky top-0 z-40 bg-[#1b3022] text-[#fdfbf7] border-b border-white/10 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
        {/* Brand lockup */}
        <a
          href="#top"
          className="flex items-center gap-3 min-w-0 group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d97706] rounded-lg"
        >
          <span
            aria-hidden="true"
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#2d5a3c] border border-white/15 flex items-center justify-center text-xl sm:text-2xl shrink-0 shadow-inner"
          >
            🍳
          </span>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-display font-bold text-lg sm:text-xl tracking-tight text-[#fdfbf7] whitespace-nowrap">
                {t.appName}
              </span>
              <span className="inline-flex items-center rounded-md bg-[#2d5a3c] border border-[#4c8a60]/50 px-2 py-0.5 text-[11px] font-semibold text-[#e6f4ea] whitespace-nowrap">
                {t.priceTagFreePlus}
              </span>
            </div>
            <p className="text-xs text-[#c7d6cb] leading-tight mt-0.5">
              {t.byCrazyCamper}
            </p>
          </div>
        </a>

        {/* Header actions */}
        <div className="flex items-center gap-2 sm:gap-2.5 flex-wrap">
          <LanguageSwitcher />

          {/* Google Account Status / Sign-In */}
          {user ? (
            <div ref={accountMenuRef} className="relative shrink-0">
              <button
                type="button"
                onClick={() => setAccountMenuOpen((prev) => !prev)}
                aria-haspopup="menu"
                aria-expanded={accountMenuOpen}
                title={user.email || userDisplayLabel}
                className="min-h-[42px] inline-flex items-center gap-2 rounded-xl bg-[#23402d] hover:bg-[#2d5a3c] border border-white/20 text-[#fdfbf7] px-2.5 sm:px-3 py-1.5 text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer"
              >
                {user.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="w-6 h-6 rounded-full object-cover border border-white/25 shrink-0"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="w-6 h-6 rounded-full bg-[#d97706] text-white text-xs font-bold flex items-center justify-center shrink-0"
                  >
                    {userInitial}
                  </span>
                )}
                <span className="max-w-[110px] sm:max-w-[160px] truncate">{userDisplayLabel}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 opacity-80 transition-transform shrink-0 ${
                    accountMenuOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {accountMenuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-2 w-72 rounded-2xl bg-[#fdfbf7] text-[#1f2922] border border-[#ddd2bc] shadow-2xl p-3.5 z-50 space-y-3"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    {user.photoURL ? (
                      <img
                        src={user.photoURL}
                        alt=""
                        referrerPolicy="no-referrer"
                        className="w-9 h-9 rounded-full object-cover border border-[#ddd2bc] shrink-0"
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="w-9 h-9 rounded-full bg-[#2d5a3c] text-white text-sm font-bold flex items-center justify-center shrink-0"
                      >
                        {userInitial}
                      </span>
                    )}
                    <div className="min-w-0">
                      {user.displayName && (
                        <p className="text-sm font-bold text-[#1b3022] truncate">
                          {user.displayName}
                        </p>
                      )}
                      {user.email && (
                        <p className="text-xs text-[#5c5342] truncate">{user.email}</p>
                      )}
                    </div>
                  </div>

                  <div
                    className={`rounded-xl px-3 py-2 text-xs font-medium border ${
                      isFirebasePlus
                        ? 'bg-[#e9f5ed] border-[#b9dfc5] text-[#1e5631]'
                        : 'bg-[#f5f0e6] border-[#e3d9c6] text-[#5c5342]'
                    }`}
                  >
                    {isFirebasePlus ? (
                      <span className="inline-flex items-center gap-1.5 font-semibold">
                        <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{t.plusGoogleActiveViaAccount}</span>
                      </span>
                    ) : isCheckingEntitlement ? (
                      <span>{t.plusGoogleChecking}</span>
                    ) : (
                      <span>{t.plusGoogleNoPlusFound}</span>
                    )}
                  </div>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setAccountMenuOpen(false);
                      void signOutUser();
                    }}
                    className="w-full min-h-[40px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#ebe3d3] hover:bg-[#dfd4be] text-[#1b3022] px-3 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <LogOut className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{t.plusGoogleSignOutBtn}</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              type="button"
              disabled={isSigningIn}
              onClick={() => void signInWithGoogle()}
              className="min-h-[42px] inline-flex items-center gap-2 rounded-xl bg-[#fdfbf7] hover:bg-white active:scale-[0.98] border border-white/25 text-[#1b3022] px-3 py-2 text-xs sm:text-sm font-semibold transition-all shadow-sm whitespace-nowrap shrink-0 disabled:opacity-60 cursor-pointer"
            >
              <GoogleIcon />
              <span>{isSigningIn ? t.plusGoogleSigningIn : t.plusGoogleSignInBtn}</span>
            </button>
          )}

          {isPlusUnlocked ? (
            <button
              type="button"
              onClick={onOpenPlusModal}
              className="min-h-[42px] inline-flex items-center gap-1.5 rounded-xl bg-[#22543d] hover:bg-[#2d5a3c] border border-[#68d391]/45 text-[#dcfce7] px-3.5 py-2 text-xs sm:text-sm font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{t.plusActiveBadge}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenPlusModal}
              className="min-h-[42px] inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#d97706] to-[#b45309] hover:from-[#b45309] hover:to-[#92400e] active:scale-[0.98] border border-[#fde68a]/35 text-white px-3.5 py-2 text-xs sm:text-sm font-bold transition-all shadow-sm whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{t.unlockAllButton}</span>
            </button>
          )}

          {!isInstalled && (
            <button
              type="button"
              onClick={onInstallClick}
              className="min-h-[42px] inline-flex items-center gap-1.5 rounded-xl bg-[#2d5a3c] hover:bg-[#386e4a] active:scale-[0.98] border border-white/15 text-[#fdfbf7] px-3.5 py-2 text-xs sm:text-sm font-semibold transition-all shadow-sm whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.installAppButton}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenAppsModal}
            className="min-h-[42px] inline-flex items-center gap-1.5 rounded-xl bg-[#23402d] hover:bg-[#2d5a3c] active:scale-[0.98] border border-white/15 text-[#fdfbf7] px-3.5 py-2 text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Grid2x2 className="w-4 h-4 shrink-0 hidden sm:inline" aria-hidden="true" />
            <span>{t.moreAppsButton}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
