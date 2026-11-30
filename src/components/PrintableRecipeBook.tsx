import React from 'react';
import {Recipe} from '../types';
import {BONUS_TIPS} from '../data/bonusTips';
import {CATEGORY_META, formatAmount, scaleAmount} from '../utils/recipeUtils';
import {getLocalizedTimeLabel, localizeBonusTip, useI18n} from '../i18n';

interface PrintableRecipeBookProps {
  recipes: Recipe[];
  servings: number;
}

export const PrintableRecipeBook: React.FC<PrintableRecipeBookProps> = ({
  recipes,
  servings,
}) => {
  const {lang, t} = useI18n();

  return (
    <div className="hidden print:block bg-white text-[#1b3022] font-sans">
      {/* Cover / Book Header */}
      <header className="border-b-2 border-[#1b3022] pb-5 mb-8">
        <p className="text-xs font-bold uppercase tracking-widest text-[#2d5a3c]">
          {t.printKicker}
        </p>
        <h1 className="font-display text-3xl font-bold text-[#1b3022] mt-1">{t.printTitle}</h1>
        <p className="text-sm text-[#4a564d] mt-1.5">
          {t.printSubtitle(recipes.length, servings, BONUS_TIPS.length)}
        </p>
      </header>

      {/* Recipes */}
      <section className="space-y-8">
        {recipes.map((recipe, idx) => {
          const tags = (
            recipe.tags && recipe.tags.length > 0 ? recipe.tags : [recipe.category]
          ).map((tag) => `${CATEGORY_META[tag].emoji} ${t.categories[tag]}`);

          return (
            <article
              key={recipe.id}
              className="break-inside-avoid border border-[#ddd2bc] rounded-xl p-5 bg-[#fdfbf7]"
            >
              <div className="flex items-baseline justify-between gap-4 border-b border-[#e8decb] pb-2.5 mb-3">
                <div>
                  <p className="text-[11px] font-semibold text-[#665b48]">
                    {t.printRecipeNum(idx + 1)} · {tags.join(' · ')}
                  </p>
                  <h2 className="font-display text-xl font-bold text-[#1b3022] mt-0.5">
                    {recipe.title}
                  </h2>
                </div>
                <p className="text-xs font-semibold text-[#2d5a3c] whitespace-nowrap">
                  {getLocalizedTimeLabel(recipe, t.minUnit)} · {servings} {t.portionsShort}
                </p>
              </div>

              <p className="text-xs text-[#4a564d] mb-3 leading-relaxed">{recipe.summary}</p>

              <div className="grid grid-cols-12 gap-5">
                <div className="col-span-5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#1b3022] mb-1.5">
                    {t.ingredientsHeading}
                  </h3>
                  <ul className="space-y-1 text-xs text-[#1f2922]">
                    {recipe.ingredients.map((ing, i) => {
                      const scaled = scaleAmount(ing.amount, recipe.defaultServings, servings);
                      const formatted = formatAmount(scaled);
                      const qty = formatted
                        ? `${formatted} ${ing.unit}`.trim()
                        : ing.unit;
                      return (
                        <li key={`${ing.name}-${i}`} className="flex justify-between gap-2">
                          <span>{ing.name}</span>
                          {qty && <span className="font-semibold whitespace-nowrap">{qty}</span>}
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="col-span-7">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#1b3022] mb-1.5">
                    {t.stepsHeading}
                  </h3>
                  <ol className="space-y-1.5 text-xs text-[#1f2922] list-decimal list-inside leading-relaxed">
                    {recipe.steps.map((step, sIdx) => (
                      <li key={sIdx}>{step}</li>
                    ))}
                  </ol>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {/* Bonus Tips Section */}
      <section className="mt-10 pt-6 border-t-2 border-[#1b3022] break-before-page">
        <h2 className="font-display text-2xl font-bold text-[#1b3022] mb-4">{t.tabBonusTips}</h2>
        <div className="grid grid-cols-2 gap-4">
          {BONUS_TIPS.map((rawTip) => {
            const tip = localizeBonusTip(rawTip, lang);
            return (
              <div
                key={tip.id}
                className="break-inside-avoid border border-[#ddd2bc] rounded-xl p-3.5 bg-[#fdfbf7]"
              >
                <p className="font-display font-bold text-sm text-[#1b3022]">
                  {tip.emoji} {tip.title}
                </p>
                <p className="text-xs text-[#4a564d] mt-1 leading-relaxed">{tip.description}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
