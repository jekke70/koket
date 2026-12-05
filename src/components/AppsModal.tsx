import React, {useEffect} from 'react';
import {Check, ExternalLink, X} from 'lucide-react';
import {CRAZY_CAMPER_APPS} from '../data/crazyCamperApps';
import {buildCrazyCamperUrl, localizeApp, useI18n} from '../i18n';

interface AppsModalProps {
  open: boolean;
  onClose: () => void;
}

export const AppsModal: React.FC<AppsModalProps> = ({open, onClose}) => {
  const {lang, t} = useI18n();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#132218]/70 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="apps-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-2xl max-h-[90vh] flex flex-col rounded-t-3xl sm:rounded-2xl bg-[#fdfbf7] text-[#1f2922] shadow-2xl border border-[#ddd2bc] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-[#1b3022] text-[#fdfbf7] px-5 sm:px-6 py-4 flex items-center justify-between gap-4 shrink-0">
          <div>
            <h2 id="apps-modal-title" className="font-display text-xl sm:text-2xl font-bold">
              {t.appsTitle}
            </h2>
            <p className="text-xs sm:text-sm text-[#c7d6cb] mt-0.5">
              {t.appsSubtitle}
            </p>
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

        {/* Apps Grid */}
        <div className="p-4 sm:p-6 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-3">
          {CRAZY_CAMPER_APPS.map((rawApp) => {
            const app = localizeApp(rawApp, lang);
            if (app.isCurrent) {
              return (
                <div
                  key={app.id}
                  className="rounded-xl bg-[#f5f0e6] border-2 border-[#2d5a3c] p-4 flex flex-col justify-between gap-2"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-xl shrink-0" aria-hidden="true">
                          {app.emoji}
                        </span>
                        <h3 className="font-display font-bold text-base text-[#1b3022] leading-snug">
                          {app.name}
                        </h3>
                      </div>
                      <div className="flex items-center gap-1.5 flex-wrap justify-end shrink-0">
                        <span className="inline-flex items-center rounded-md bg-[#fef3c7] text-[#92400e] border border-[#fde68a] px-2 py-0.5 text-[11px] font-bold whitespace-nowrap">
                          {t.priceTagFreePlus}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-md bg-[#2d5a3c] text-white px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap">
                          <Check className="w-3 h-3" aria-hidden="true" />
                          {t.appsYouAreHere}
                        </span>
                      </div>
                    </div>
                    <p className="text-xs text-[#4b584e] mt-1.5 leading-relaxed">
                      {app.description}
                    </p>
                  </div>
                  <span className="text-[11px] font-medium text-[#2d5a3c] tabular-nums">
                    {app.url}
                  </span>
                </div>
              );
            }

            return (
              <a
                key={app.id}
                href={buildCrazyCamperUrl(app.url, lang)}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl bg-white hover:bg-[#faf6ee] border border-[#e3d9c6] hover:border-[#d97706] p-4 flex flex-col justify-between gap-2 transition-all"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-xl shrink-0" aria-hidden="true">
                        {app.emoji}
                      </span>
                      <h3 className="font-display font-bold text-base text-[#1b3022] group-hover:text-[#2d5a3c] leading-snug">
                        {app.name}
                      </h3>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span
                        className={`inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-bold whitespace-nowrap border ${
                          app.pricingType === 'free'
                            ? 'bg-[#e6f4ea] text-[#1e5631] border-[#a3d9b1]'
                            : 'bg-[#fef3c7] text-[#92400e] border-[#fde68a]'
                        }`}
                      >
                        {app.pricingType === 'free' ? t.priceTag100Free : t.priceTagFreePlus}
                      </span>
                      <ExternalLink
                        className="w-4 h-4 text-[#8c7e65] group-hover:text-[#d97706] shrink-0 transition-colors"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                  <p className="text-xs text-[#4b584e] mt-1.5 leading-relaxed">
                    {app.description}
                  </p>
                </div>
                <span className="text-[11px] font-medium text-[#7b6f5b] group-hover:text-[#b45309] transition-colors">
                  {app.url}
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
};
