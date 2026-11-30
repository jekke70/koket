import React, {useEffect} from 'react';
import {Download, PlusSquare, Share, Smartphone, X} from 'lucide-react';
import {useI18n} from '../i18n';

interface InstallModalProps {
  open: boolean;
  onClose: () => void;
  canNativeInstall: boolean;
  isIOS: boolean;
  onTriggerNativeInstall: () => Promise<boolean>;
}

export const InstallModal: React.FC<InstallModalProps> = ({
  open,
  onClose,
  canNativeInstall,
  isIOS,
  onTriggerNativeInstall,
}) => {
  const {t} = useI18n();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleInstall = async () => {
    const accepted = await onTriggerNativeInstall();
    if (accepted) onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#132218]/70 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="install-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl bg-[#fdfbf7] text-[#1f2922] shadow-2xl border border-[#ddd2bc] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#1b3022] text-[#fdfbf7] px-5 py-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Smartphone className="w-5 h-5 text-[#f59e0b]" aria-hidden="true" />
            <h2 id="install-modal-title" className="font-display text-lg font-bold">
              {t.installTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeBtn}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-5">
          <p className="text-sm text-[#435247] leading-relaxed">
            {t.installIntro}
          </p>

          {canNativeInstall && (
            <button
              type="button"
              onClick={handleInstall}
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#2d5a3c] hover:bg-[#23472f] text-white font-semibold text-sm px-4 py-3 shadow-sm transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              {t.installNativeBtn}
            </button>
          )}

          {/* 2-step guide for iPhone / Safari */}
          <div
            className={`rounded-xl p-4 border ${
              isIOS
                ? 'bg-[#fef9ee] border-[#d97706]/50'
                : 'bg-[#f5f0e6] border-[#e3d9c6]'
            }`}
          >
            <h3 className="font-display font-bold text-sm text-[#1b3022] mb-3">
              {t.installIosHeading}
            </h3>
            <ol className="space-y-3 text-sm text-[#2c3a30]">
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-[#1b3022] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                  1
                </span>
                <span>
                  {t.installIosStep1Prefix} <strong>{t.installIosStep1Bold}</strong>{' '}
                  <Share className="w-4 h-4 inline-block text-[#d97706] -mt-0.5 mx-0.5" aria-hidden="true" />{' '}
                  {t.installIosStep1Suffix}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-[#1b3022] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                  2
                </span>
                <span>
                  {t.installIosStep2Prefix} <strong>{t.installIosStep2Bold1}</strong>{' '}
                  <PlusSquare className="w-4 h-4 inline-block text-[#2d5a3c] -mt-0.5 mx-0.5" aria-hidden="true" />{' '}
                  {t.installIosStep2Mid} <strong>{t.installIosStep2Bold2}</strong>.
                </span>
              </li>
            </ol>
          </div>

          {!canNativeInstall && !isIOS && (
            <div className="rounded-xl bg-[#f5f0e6] border border-[#e3d9c6] p-4">
              <h3 className="font-display font-bold text-sm text-[#1b3022] mb-2">
                {t.installAndroidHeading}
              </h3>
              <p className="text-xs sm:text-sm text-[#435247] leading-relaxed">
                {t.installAndroidBody}
              </p>
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            className="w-full min-h-[44px] rounded-xl bg-[#ebe3d3] hover:bg-[#e1d6c1] text-[#1b3022] text-sm font-semibold py-2.5 transition-colors cursor-pointer"
          >
            {t.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
