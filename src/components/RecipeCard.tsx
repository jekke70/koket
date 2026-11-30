import React, {useState} from 'react';
import {Check, Heart, Lock, ShoppingCart} from 'lucide-react';
import {getLocalizedTimeLabel, useI18n} from '../i18n';
import {Recipe} from '../types';
import {CATEGORY_META} from '../utils/recipeUtils';
import {RecipeImage} from './RecipeImage';

interface RecipeCardProps {
  recipe: Recipe;
  servings: number;
  isFavorite: boolean;
  isLocked: boolean;
  onToggleFavorite: (id: string) => void;
  onOpenRecipe: (recipe: Recipe) => void;
  onAddToShoppingList: (recipe: Recipe, servings: number) => void;
}

export const RecipeCard: React.FC<RecipeCardProps> = ({
  recipe,
  servings,
  isFavorite,
  isLocked,
  onToggleFavorite,
  onOpenRecipe,
  onAddToShoppingList,
}) => {
  const {t} = useI18n();
  const [justAdded, setJustAdded] = useState(false);

  const meta = CATEGORY_META[recipe.category];
  const imgSrc = recipe.imageUrl || recipe.image || meta.image;

  const handleAddClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isLocked) {
      onOpenRecipe(recipe);
      return;
    }
    onAddToShoppingList(recipe, servings);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1800);
  };

  const handleFavClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleFavorite(recipe.id);
  };

  const tagLabels = (recipe.tags && recipe.tags.length > 0 ? recipe.tags : [recipe.category]).map(
    (tag) => `${CATEGORY_META[tag].emoji} ${t.categories[tag]}`
  );
  const metaParts: string[] = [...tagLabels, getLocalizedTimeLabel(recipe, t.minUnit)];
  if (recipe.isCustom) metaParts.push(t.customRecipeTag);

  return (
    <article className="group flex flex-col rounded-2xl bg-[#fdfbf7] border border-[#e3d9c6] hover:border-[#cbbd9f] shadow-xs hover:shadow-md transition-all duration-200 overflow-hidden">
      {/* Clickable Top Visual + Copy */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => onOpenRecipe(recipe)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpenRecipe(recipe);
          }
        }}
        className="flex-1 flex flex-col text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d97706]"
      >
        {/* Image Header */}
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#ebe3d3]">
          <RecipeImage
            src={imgSrc}
            title={recipe.title}
            category={recipe.category}
            className="group-hover:scale-[1.03] transition-transform duration-300"
          />

          {/* Subtle bottom scrim for visual grounding */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#1b3022]/60 to-transparent"
          />

          {/* Discreet Gold Plus Badge on locked recipes */}
          {isLocked && (
            <span className="absolute top-2.5 left-2.5 z-10 inline-flex items-center gap-1 rounded-lg bg-[#1b3022]/90 border border-[#f59e0b]/80 px-2.5 py-1 text-xs font-bold text-[#fde68a] shadow-md backdrop-blur-xs">
              <span>{t.plusBadge}</span>
            </span>
          )}

          {/* Favorite Heart Button (44px touch target) */}
          <button
            type="button"
            onClick={handleFavClick}
            aria-label={isFavorite ? t.favRemoveAria(recipe.title) : t.favAddAria(recipe.title)}
            aria-pressed={isFavorite}
            className={`absolute top-2.5 right-2.5 z-10 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full backdrop-blur-sm transition-all cursor-pointer ${
              isFavorite
                ? 'bg-[#fdfbf7] text-[#dc2626] shadow-md scale-100'
                : 'bg-[#1b3022]/65 text-white hover:bg-[#1b3022]/85'
            }`}
          >
            <Heart
              className={`w-5 h-5 transition-transform ${isFavorite ? 'fill-[#dc2626] scale-110' : ''}`}
              aria-hidden="true"
            />
          </button>

          {/* Bottom-left quick info text on scrim */}
          <div className="pointer-events-none absolute bottom-2.5 left-3 right-3 z-10 flex items-center justify-between text-xs font-medium text-[#fdfbf7]">
            <span className="tabular-nums">{t.ingredientsCount(recipe.ingredients.length)}</span>
            <span className="tabular-nums">
              {servings} {t.portionsShort}
            </span>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-5 flex-1 flex flex-col">
          {/* Clean unboxed metadata kicker */}
          <p className="text-xs font-medium text-[#665b48] leading-snug mb-1.5">
            {metaParts.join(' · ')}
          </p>

          <h3 className="font-display font-bold text-lg text-[#1b3022] group-hover:text-[#2d5a3c] leading-snug transition-colors">
            {recipe.title}
          </h3>

          <p className="text-sm text-[#4a564d] mt-1.5 leading-relaxed line-clamp-2">
            {recipe.summary}
          </p>
        </div>
      </div>

      {/* Card Footer Actions */}
      <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-2 border-t border-[#efe7d8] flex items-center gap-2">
        {isLocked ? (
          <button
            type="button"
            onClick={() => onOpenRecipe(recipe)}
            className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#f5f0e6] hover:bg-[#fef3c7] text-[#92400e] border border-[#e5c88c] hover:border-[#d97706] px-3.5 py-2 text-xs font-bold transition-all cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5 shrink-0 text-[#d97706]" aria-hidden="true" />
            <span>{t.unlockWithPlusBtn}</span>
          </button>
        ) : (
          <>
            <button
              type="button"
              onClick={handleAddClick}
              className={`flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-all cursor-pointer ${
                justAdded
                  ? 'bg-[#2d5a3c] text-white'
                  : 'bg-[#f5f0e6] hover:bg-[#ebe3d3] text-[#1b3022] border border-[#ddd2bc]'
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">{t.addedToListShort}</span>
                </>
              ) : (
                <>
                  <ShoppingCart className="w-4 h-4 shrink-0 text-[#2d5a3c]" aria-hidden="true" />
                  <span className="truncate">{t.addToShoppingListBtn}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onOpenRecipe(recipe)}
              className="min-h-[44px] inline-flex items-center justify-center rounded-xl bg-[#2d5a3c] hover:bg-[#23472f] active:scale-[0.98] text-white px-4 py-2 text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.viewRecipeBtn}
            </button>
          </>
        )}
      </div>
    </article>
  );
};
