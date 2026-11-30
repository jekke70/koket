import React, {useEffect} from 'react';
import {FileText, ShieldCheck, X} from 'lucide-react';
import {useI18n} from '../i18n';
import {LEGAL_CONTENT, LegalTab} from '../i18n/legal';

interface LegalModalProps {
  open: boolean;
  activeTab: LegalTab;
  onChangeTab: (tab: LegalTab) => void;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({
  open,
  activeTab,
  onChangeTab,
  onClose,
}) => {
  const {lang, t} = useI18n();
  const content = LEGAL_CONTENT[lang];

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopImmediatePropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [open, onClose]);

  if (!open) return null;

  const isPrivacy = activeTab === 'privacy';
  const intro = isPrivacy ? content.privacyIntro : content.termsIntro;
  const sections = isPrivacy ? content.privacySections : content.termsSections;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-[#132218]/75 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-2xl max-h-[90vh] flex flex-col rounded-t-3xl sm:rounded-2xl bg-[#fdfbf7] text-[#1f2922] shadow-2xl border border-[#ddd2bc] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#1b3022] text-[#fdfbf7] px-5 sm:px-6 py-4 flex items-start justify-between gap-3 shrink-0">
          <div>
            <p className="text-xs font-semibold text-[#fbbf24]">
              🍳 Crazy Camper: {t.appName}
            </p>
            <h2 id="legal-modal-title" className="font-display text-xl sm:text-2xl font-bold mt-0.5">
              {content.modalTitle}
            </h2>
            <p className="text-xs text-[#c7d6cb] mt-0.5">
              {content.lastUpdatedLabel}: {content.lastUpdatedDate}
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

        {/* Tab Switcher */}
        <div className="px-5 sm:px-6 pt-3.5 pb-3 bg-[#f5f0e6] border-b border-[#e3d9c6] shrink-0">
          <div
            role="tablist"
            aria-label={content.modalTitle}
            className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#ebe3d3] border border-[#ddd2bc]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={!isPrivacy}
              onClick={() => onChangeTab('terms')}
              className={`min-h-[42px] inline-flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                !isPrivacy
                  ? 'bg-[#1b3022] text-[#fdfbf7] shadow-2xs'
                  : 'text-[#3a493e] hover:text-[#1b3022]'
              }`}
            >
              <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{content.termsTab}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={isPrivacy}
              onClick={() => onChangeTab('privacy')}
              className={`min-h-[42px] inline-flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                isPrivacy
                  ? 'bg-[#1b3022] text-[#fdfbf7] shadow-2xs'
                  : 'text-[#3a493e] hover:text-[#1b3022]'
              }`}
            >
              <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{content.privacyTab}</span>
            </button>
          </div>
        </div>

        {/* Scrollable Legal Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4">
          <p className="text-sm text-[#3a493e] leading-relaxed bg-[#f5f0e6] border border-[#e3d9c6] rounded-xl p-3.5">
            {intro}
          </p>

          <div className="space-y-3.5">
            {sections.map((section) => (
              <section
                key={section.heading}
                className="rounded-xl bg-white border border-[#e8decb] p-4 space-y-1.5"
              >
                <h3 className="font-display font-bold text-base text-[#1b3022]">
                  {section.heading}
                </h3>
                <p className="text-xs sm:text-sm text-[#4a564d] leading-relaxed">
                  {section.body}
                </p>
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
