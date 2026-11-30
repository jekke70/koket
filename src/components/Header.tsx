import React from 'react';
import {Download, Grid2x2} from 'lucide-react';
import {useI18n} from '../i18n';
import {LanguageSwitcher} from './LanguageSwitcher';

interface HeaderProps {
  isInstalled: boolean;
  isPlusUnlocked: boolean;
  onInstallClick: () => void;
  onOpenAppsModal: () => void;
  onOpenPlusModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  isInstalled,
  isPlusUnlocked,
  onInstallClick,
  onOpenAppsModal,
  onOpenPlusModal,
}) => {
  const {t} = useI18n();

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
              {!isPlusUnlocked && (
                <span className="inline-flex items-center rounded-md bg-[#2d5a3c] border border-[#4c8a60]/50 px-2 py-0.5 text-[11px] font-semibold text-[#e6f4ea] whitespace-nowrap">
                  {t.freeRecipesBadge}
                </span>
              )}
            </div>
            <p className="text-xs text-[#c7d6cb] leading-tight mt-0.5">
              {t.byCrazyCamper}
            </p>
          </div>
        </a>

        {/* Header actions */}
        <div className="flex items-center gap-2 sm:gap-2.5 flex-wrap">
          <LanguageSwitcher />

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
