import React, {useEffect, useState} from 'react';
import {
  Check,
  Clock,
  Heart,
  Lightbulb,
  Minus,
  Pencil,
  Plus,
  ShoppingCart,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import {getLocalizedTimeLabel, useI18n} from '../i18n';
import {Recipe} from '../types';
import {CATEGORY_META, formatIngredientLine} from '../utils/recipeUtils';
import {RecipeImage} from './RecipeImage';

interface RecipeDetailModalProps {
  recipe: Recipe | null;
  servings: number;
  onChangeServings: (n: number) => void;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onAddToShoppingList: (recipe: Recipe, servings: number) => void;
  onClose: () => void;
  onEditCustom?: (recipe: Recipe) => void;
  onDeleteCustom?: (id: string) => void;
}

export const RecipeDetailModal: React.FC<RecipeDetailModalProps> = ({
  recipe,
  servings,
  onChangeServings,
  isFavorite,
  onToggleFavorite,
  onAddToShoppingList,
  onClose,
  onEditCustom,
  onDeleteCustom,
}) => {
  const {t} = useI18n();
  const [checkedIngredients, setCheckedIngredients] = useState<Record<number, boolean>>({});
  const [checkedSteps, setCheckedSteps] = useState<Record<number, boolean>>({});
  const [justAdded, setJustAdded] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    setCheckedIngredients({});
    setCheckedSteps({});
    setJustAdded(false);
    setConfirmDelete(false);
  }, [recipe?.id]);

  useEffect(() => {
    if (!recipe) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [recipe, onClose]);

  if (!recipe) return null;

  const meta = CATEGORY_META[recipe.category];
  const imgSrc = recipe.imageUrl || recipe.image || meta.image;

  const handleAdd = () => {
    onAddToShoppingList(recipe, servings);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 2000);
  };

  const toggleIng = (idx: number) => {
    setCheckedIngredients((prev) => ({...prev, [idx]: !prev[idx]}));
  };

  const toggleStep = (idx: number) => {
    setCheckedSteps((prev) => ({...prev, [idx]: !prev[idx]}));
  };

  const tagLabels = (recipe.tags && recipe.tags.length > 0 ? recipe.tags : [recipe.category]).map(
    (tag) => `${CATEGORY_META[tag].emoji} ${t.categories[tag]}`
  );
  const timeLabel = getLocalizedTimeLabel(recipe, t.minUnit);
  const metaItems = [...tagLabels, timeLabel];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#132218]/75 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="recipe-detail-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-3xl max-h-[92vh] flex flex-col rounded-t-3xl sm:rounded-2xl bg-[#fdfbf7] text-[#1f2922] shadow-2xl border border-[#ddd2bc] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Hero Image Bar */}
        <div className="relative h-48 sm:h-60 w-full bg-[#1b3022] shrink-0 overflow-hidden">
          <RecipeImage
            src={imgSrc}
            title={recipe.title}
            category={recipe.category}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1b3022]/90 via-[#1b3022]/35 to-[#1b3022]/30"
          />

          {/* Top Controls */}
          <div className="absolute top-3 right-3 left-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              {recipe.isCustom && onEditCustom && (
                <button
                  type="button"
                  onClick={() => onEditCustom(recipe)}
                  className="min-h-[42px] inline-flex items-center gap-1.5 rounded-xl bg-[#1b3022]/80 hover:bg-[#1b3022] text-white px-3 text-xs font-semibold backdrop-blur-xs transition-colors cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                  {t.editBtn}
                </button>
              )}
              {recipe.isCustom && onDeleteCustom && (
                <button
                  type="button"
                  onClick={() => {
                    if (confirmDelete) {
                      onDeleteCustom(recipe.id);
                      onClose();
                    } else {
                      setConfirmDelete(true);
                    }
                  }}
                  className={`min-h-[42px] inline-flex items-center gap-1.5 rounded-xl px-3 text-xs font-semibold backdrop-blur-xs transition-colors cursor-pointer ${
                    confirmDelete
                      ? 'bg-[#dc2626] text-white'
                      : 'bg-[#1b3022]/80 hover:bg-[#dc2626] text-white'
                  }`}
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  {confirmDelete ? t.confirmDeleteBtn : t.deleteBtn}
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onToggleFavorite(recipe.id)}
                aria-label={isFavorite ? t.favRemoveAria(recipe.title) : t.favAddAria(recipe.title)}
                className={`min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full backdrop-blur-sm transition-colors cursor-pointer ${
                  isFavorite
                    ? 'bg-[#fdfbf7] text-[#dc2626]'
                    : 'bg-[#1b3022]/75 text-white hover:bg-[#1b3022]'
                }`}
              >
                <Heart className={`w-5 h-5 ${isFavorite ? 'fill-[#dc2626]' : ''}`} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label={t.closeBtn}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full bg-[#1b3022]/75 hover:bg-[#1b3022] text-white backdrop-blur-sm transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Title over scrim */}
          <div className="absolute bottom-4 left-5 right-5 text-[#fdfbf7]">
            <p className="text-xs sm:text-sm font-medium text-[#e9dfc9] mb-1">
              {metaItems.join(' · ')}
            </p>
            <h2 id="recipe-detail-title" className="font-display text-2xl sm:text-3xl font-bold leading-tight">
              {recipe.title}
            </h2>
          </div>
        </div>

        {/* Scrollable Recipe Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          <p className="text-sm sm:text-base text-[#3c4a40] leading-relaxed">
            {recipe.summary}
          </p>

          {/* Portion Scaler Bar (1–6 portioner) */}
          <div className="rounded-2xl bg-[#f5f0e6] border border-[#e3d9c6] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Users className="w-5 h-5 text-[#2d5a3c] shrink-0" aria-hidden="true" />
              <div>
                <p className="text-sm font-bold text-[#1b3022]">
                  {t.portionsHeading}
                </p>
                <p className="text-xs text-[#645a48]">
                  {t.portionsSubheading}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => onChangeServings(Math.max(1, servings - 1))}
                disabled={servings <= 1}
                aria-label={t.decreasePortionsAria}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl bg-white border border-[#ddd2bc] text-[#1b3022] hover:bg-[#ebe3d3] disabled:opacity-40 transition-colors cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-1 bg-white border border-[#ddd2bc] rounded-xl p-1">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => onChangeServings(n)}
                    aria-pressed={servings === n}
                    className={`min-h-[36px] min-w-[34px] rounded-lg text-sm font-bold tabular-nums transition-colors cursor-pointer ${
                      servings === n
                        ? 'bg-[#2d5a3c] text-white shadow-xs'
                        : 'text-[#435247] hover:bg-[#f5f0e6]'
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onChangeServings(Math.min(6, servings + 1))}
                disabled={servings >= 6}
                aria-label={t.increasePortionsAria}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl bg-white border border-[#ddd2bc] text-[#1b3022] hover:bg-[#ebe3d3] disabled:opacity-40 transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Two-column layout on desktop: Ingredients + Steps */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Ingredients */}
            <div className="md:col-span-5 space-y-3">
              <div className="flex items-center justify-between border-b border-[#e5dcc8] pb-2">
                <h3 className="font-display text-lg font-bold text-[#1b3022]">
                  {t.ingredientsHeading}
                </h3>
                <span className="text-xs font-semibold text-[#665b48] tabular-nums">
                  {servings} {servings === 1 ? t.portionSingular : t.portionPlural}
                </span>
              </div>

              <ul className="divide-y divide-[#efe7d8]">
                {recipe.ingredients.map((ing, idx) => {
                  const isChecked = !!checkedIngredients[idx];
                  return (
                    <li key={`${ing.name}-${idx}`}>
                      <button
                        type="button"
                        onClick={() => toggleIng(idx)}
                        className="w-full py-2.5 flex items-start gap-3 text-left group cursor-pointer"
                      >
                        <span
                          className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                            isChecked
                              ? 'bg-[#2d5a3c] border-[#2d5a3c] text-white'
                              : 'border-[#c4b89f] bg-white group-hover:border-[#2d5a3c]'
                          }`}
                        >
                          {isChecked && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                        </span>
                        <span
                          className={`text-sm leading-snug tabular-nums transition-colors ${
                            isChecked ? 'line-through text-[#8c8270]' : 'text-[#223026]'
                          }`}
                        >
                          {formatIngredientLine(ing, recipe.defaultServings, servings)}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Steps */}
            <div className="md:col-span-7 space-y-3">
              <div className="flex items-center justify-between border-b border-[#e5dcc8] pb-2">
                <h3 className="font-display text-lg font-bold text-[#1b3022]">
                  {t.stepsHeading}
                </h3>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#665b48] tabular-nums">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  {timeLabel}
                </span>
              </div>

              <ol className="space-y-3">
                {recipe.steps.map((step, idx) => {
                  const isDone = !!checkedSteps[idx];
                  return (
                    <li key={idx}>
                      <button
                        type="button"
                        onClick={() => toggleStep(idx)}
                        className={`w-full text-left flex items-start gap-3 rounded-xl p-3 border transition-colors cursor-pointer ${
                          isDone
                            ? 'bg-[#f5f0e6]/70 border-[#e5dcc8] text-[#7c7465]'
                            : 'bg-white border-[#ebe3d3] hover:border-[#d4c6ab] text-[#223026]'
                        }`}
                      >
                        <span
                          className={`w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center shrink-0 tabular-nums transition-colors ${
                            isDone
                              ? 'bg-[#2d5a3c] text-white'
                              : 'bg-[#f5f0e6] text-[#1b3022] border border-[#ddd2bc]'
                          }`}
                        >
                          {isDone ? <Check className="w-3.5 h-3.5" /> : idx + 1}
                        </span>
                        <span
                          className={`text-sm leading-relaxed ${
                            isDone ? 'line-through' : ''
                          }`}
                        >
                          {step}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>

              {/* Camping tip */}
              {recipe.campTip && (
                <div className="rounded-xl bg-[#fef8ec] border border-[#f2d69c] p-4 flex items-start gap-3">
                  <Lightbulb className="w-5 h-5 text-[#d97706] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-bold text-[#92400e] mb-0.5">
                      {t.campTipHeading}
                    </p>
                    <p className="text-sm text-[#573c18] leading-relaxed">
                      {recipe.campTip}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sticky Bottom CTA Footer */}
        <div className="px-5 sm:px-6 py-3.5 bg-[#f5f0e6] border-t border-[#e3d9c6] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleAdd}
            className={`flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all cursor-pointer shadow-xs ${
              justAdded
                ? 'bg-[#1b3022] text-white'
                : 'bg-[#2d5a3c] hover:bg-[#23472f] active:scale-[0.99] text-white'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.addedToShoppingToastBtn}</span>
              </>
            ) : (
              <>
                <ShoppingCart className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.addRecipeToShoppingBtn(servings)}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[48px] rounded-xl bg-white hover:bg-[#ebe3d3] border border-[#ddd2bc] text-[#1b3022] px-5 py-3 text-sm font-semibold transition-colors cursor-pointer"
          >
            {t.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
