import React from 'react';
import {Lightbulb} from 'lucide-react';
import {BONUS_TIPS} from '../data/bonusTips';
import {localizeBonusTip, useI18n} from '../i18n';

export const BonusTipsView: React.FC = () => {
  const {lang, t} = useI18n();

  return (
    <section aria-labelledby="bonus-tips-heading" className="space-y-6">
      {/* Intro Header */}
      <div className="rounded-2xl bg-[#fdfbf7] border border-[#e3d9c6] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-[#d97706]">
            <Lightbulb className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span className="text-xs font-bold tracking-wide text-[#92400e]">
              {t.bonusTipsKicker}
            </span>
          </div>
          <h2
            id="bonus-tips-heading"
            className="font-display text-2xl sm:text-3xl font-bold text-[#1b3022]"
          >
            {t.bonusTipsHeading}
          </h2>
          <p className="text-sm text-[#4a564d] max-w-2xl leading-relaxed">
            {t.bonusTipsSubtitle}
          </p>
        </div>
      </div>

      {/* Tips Card Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {BONUS_TIPS.map((rawTip, index) => {
          const tip = localizeBonusTip(rawTip, lang);
          return (
            <article
              key={tip.id}
              className="rounded-2xl bg-[#fdfbf7] border border-[#e3d9c6] hover:border-[#cbbd9f] p-5 flex flex-col justify-between gap-4 shadow-xs transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <span
                    aria-hidden="true"
                    className="w-12 h-12 rounded-2xl bg-[#f5f0e6] border border-[#e3d9c6] flex items-center justify-center text-2xl shrink-0"
                  >
                    {tip.emoji}
                  </span>
                  <span className="text-xs font-semibold text-[#7b6f5b] tabular-nums pt-1">
                    {t.bonusTipNumber(String(index + 1).padStart(2, '0'), tip.method)}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-[#1b3022] leading-snug">
                  {tip.title}
                </h3>

                <p className="text-sm text-[#3d4b41] leading-relaxed">
                  {tip.description}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
