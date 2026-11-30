import React, {useEffect, useState} from 'react';
import {Dices, X} from 'lucide-react';
import {Recipe} from '../types';
import {CATEGORY_META} from '../utils/recipeUtils';
import {isRecipeFree} from '../utils/plusAccess';
import {getLocalizedTimeLabel, useI18n} from '../i18n';
import {RecipeImage} from './RecipeImage';

interface RandomizerModalProps {
  open: boolean;
  pool: Recipe[];
  isPlusUnlocked: boolean;
  onClose: () => void;
  onSelectRecipe: (recipe: Recipe) => void;
}

export const RandomizerModal: React.FC<RandomizerModalProps> = ({
  open,
  pool,
  isPlusUnlocked,
  onClose,
  onSelectRecipe,
}) => {
  const {t} = useI18n();
  const [currentId, setCurrentId] = useState<string | null>(null);
  const [isSpinning, setIsSpinning] = useState(false);

  const current = currentId ? pool.find((r) => r.id === currentId) ?? pool[0] ?? null : null;

  const spin = () => {
    if (pool.length === 0) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || pool.length === 1) {
      const winner = pool[Math.floor(Math.random() * pool.length)];
      setCurrentId(winner.id);
      setIsSpinning(false);
      return;
    }

    setIsSpinning(true);
    let ticks = 0;
    const totalTicks = 12;
    const interval = window.setInterval(() => {
      ticks += 1;
      const pick = pool[Math.floor(Math.random() * pool.length)];
      setCurrentId(pick.id);
      if (ticks >= totalTicks) {
        window.clearInterval(interval);
        const finalPick = pool[Math.floor(Math.random() * pool.length)];
        setCurrentId(finalPick.id);
        setIsSpinning(false);
      }
    }, 75);
  };

  useEffect(() => {
    if (open) {
      spin();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const meta = current ? CATEGORY_META[current.category] : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#132218]/75 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="randomizer-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl bg-[#fdfbf7] text-[#1f2922] shadow-2xl border border-[#ddd2bc] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#1b3022] text-[#fdfbf7] px-5 py-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Dices
              className={`w-5 h-5 text-[#f59e0b] ${isSpinning ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            <h2 id="randomizer-title" className="font-display text-lg font-bold">
              {t.randomizerTitle}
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

        <div className="p-5 sm:p-6">
          {pool.length === 0 ? (
            <div className="text-center py-6 space-y-3">
              <p className="text-sm text-[#4a564d]">{t.randomizerEmpty}</p>
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] rounded-xl bg-[#2d5a3c] text-white px-5 py-2.5 text-sm font-semibold cursor-pointer"
              >
                {t.randomizerOk}
              </button>
            </div>
          ) : (
            current &&
            meta && (
              <div className="space-y-4">
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-[#ebe3d3] border border-[#e3d9c6]">
                  <RecipeImage
                    src={current.imageUrl || current.image || meta.image}
                    title={current.title}
                    category={current.category}
                    compact
                    className={isSpinning ? 'opacity-75' : 'opacity-100'}
                  />
                  {!isPlusUnlocked && !isRecipeFree(current) && (
                    <span className="absolute top-2.5 left-2.5 z-10 inline-flex items-center gap-1 rounded-lg bg-[#1b3022]/90 border border-[#f59e0b]/80 px-2.5 py-1 text-xs font-bold text-[#fde68a] shadow-md">
                      {t.plusBadge}
                    </span>
                  )}
                </div>

                <div className="space-y-1">
                  <p className="text-xs font-medium text-[#665b48]">
                    {[
                      ...(current.tags && current.tags.length > 0
                        ? current.tags
                        : [current.category]
                      ).map((tag) => `${CATEGORY_META[tag].emoji} ${t.categories[tag]}`),
                      getLocalizedTimeLabel(current, t.minUnit),
                    ].join(' · ')}
                  </p>
                  <h3 className="font-display text-2xl font-bold text-[#1b3022] leading-snug">
                    {current.title}
                  </h3>
                  <p className="text-sm text-[#4a564d] leading-relaxed">{current.summary}</p>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
                  <button
                    type="button"
                    disabled={isSpinning}
                    onClick={() => {
                      onClose();
                      onSelectRecipe(current);
                    }}
                    className="flex-1 min-h-[48px] rounded-xl bg-[#2d5a3c] hover:bg-[#23472f] disabled:opacity-60 text-white px-4 py-3 text-sm font-semibold transition-colors cursor-pointer"
                  >
                    {!isPlusUnlocked && !isRecipeFree(current)
                      ? t.randomizerUnlockRecipe
                      : t.randomizerOpenRecipe}
                  </button>
                  <button
                    type="button"
                    disabled={isSpinning || pool.length <= 1}
                    onClick={spin}
                    className="min-h-[48px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#d97706] hover:bg-[#b45309] disabled:opacity-60 text-white px-4 py-3 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Dices className="w-4 h-4" aria-hidden="true" />
                    {t.randomizerSpinAgain}
                  </button>
                </div>

                <p className="text-[11px] text-center text-[#7c7260] tabular-nums">
                  {t.randomizerPoolHint(pool.length)}
                </p>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
};
