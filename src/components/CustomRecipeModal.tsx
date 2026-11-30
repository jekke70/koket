import React, {useEffect, useState} from 'react';
import {Plus, Trash2, X} from 'lucide-react';
import {Ingredient, Recipe, RecipeCategory} from '../types';
import {CATEGORY_META} from '../utils/recipeUtils';
import {useI18n} from '../i18n';

interface CustomRecipeModalProps {
  open: boolean;
  editingRecipe: Recipe | null;
  onClose: () => void;
  onSave: (recipe: Recipe) => void;
}

interface DraftIngredient {
  amount: string;
  unit: string;
  name: string;
}

const ALL_METHODS: RecipeCategory[] = [
  'eld',
  'grill',
  'gasol',
  'ugn',
  'vandring',
  'ingenspis',
  'dessert',
];

export const CustomRecipeModal: React.FC<CustomRecipeModalProps> = ({
  open,
  editingRecipe,
  onClose,
  onSave,
}) => {
  const {t} = useI18n();
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [selectedTags, setSelectedTags] = useState<RecipeCategory[]>(['gasol']);
  const [prepMinutes, setPrepMinutes] = useState('25');
  const [defaultServings, setDefaultServings] = useState(4);
  const [ingredients, setIngredients] = useState<DraftIngredient[]>([
    {amount: '400', unit: 'g', name: ''},
    {amount: '2', unit: 'dl', name: ''},
  ]);
  const [stepsText, setStepsText] = useState('');
  const [campTip, setCampTip] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;
    if (editingRecipe) {
      setTitle(editingRecipe.title);
      setSummary(editingRecipe.summary);
      setSelectedTags(
        editingRecipe.tags && editingRecipe.tags.length > 0
          ? editingRecipe.tags
          : [editingRecipe.category]
      );
      setPrepMinutes(String(editingRecipe.prepMinutes));
      setDefaultServings(editingRecipe.defaultServings);
      setIngredients(
        editingRecipe.ingredients.map((i) => ({
          amount: i.amount ? String(i.amount) : '',
          unit: i.unit,
          name: i.name,
        }))
      );
      setStepsText(editingRecipe.steps.join('\n'));
      setCampTip(editingRecipe.campTip || '');
    } else {
      setTitle('');
      setSummary('');
      setSelectedTags(['gasol']);
      setPrepMinutes('25');
      setDefaultServings(4);
      setIngredients([
        {amount: '400', unit: 'g', name: ''},
        {amount: '2', unit: 'dl', name: ''},
      ]);
      setStepsText('');
      setCampTip('');
    }
    setError('');
  }, [open, editingRecipe]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const toggleTag = (tag: RecipeCategory) => {
    setSelectedTags((prev) => {
      if (prev.includes(tag)) {
        return prev.length > 1 ? prev.filter((item) => item !== tag) : prev;
      }
      return [...prev, tag];
    });
  };

  const updateIng = (idx: number, field: keyof DraftIngredient, val: string) => {
    setIngredients((prev) =>
      prev.map((row, i) => (i === idx ? {...row, [field]: val} : row))
    );
  };

  const addIngRow = () => {
    setIngredients((prev) => [...prev, {amount: '1', unit: '', name: ''}]);
  };

  const removeIngRow = (idx: number) => {
    setIngredients((prev) => (prev.length > 1 ? prev.filter((_, i) => i !== idx) : prev));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTitle = title.trim();
    if (!cleanTitle) {
      setError(t.customErrTitle);
      return;
    }

    const parsedIngredients: Ingredient[] = ingredients
      .map((row) => ({
        name: row.name.trim(),
        amount: parseFloat(row.amount.replace(',', '.')) || 0,
        unit: row.unit.trim(),
        group: 'Skafferi & kryddor' as const,
      }))
      .filter((row) => row.name.length > 0);

    if (parsedIngredients.length === 0) {
      setError(t.customErrIngredients);
      return;
    }

    const parsedSteps = stepsText
      .split('\n')
      .map((s) => s.trim())
      .filter((s) => s.length > 0);

    if (parsedSteps.length === 0) {
      setError(t.customErrSteps);
      return;
    }

    const primaryCategory = selectedTags[0] || 'gasol';

    const recipe: Recipe = {
      id: editingRecipe ? editingRecipe.id : `custom-${Date.now()}`,
      title: cleanTitle,
      summary: summary.trim() || t.customDefaultSummary,
      category: primaryCategory,
      tags: selectedTags,
      prepMinutes: Math.max(1, parseInt(prepMinutes, 10) || 20),
      defaultServings: Math.min(6, Math.max(1, defaultServings)),
      ingredients: parsedIngredients,
      steps: parsedSteps,
      campTip: campTip.trim() || undefined,
      isCustom: true,
    };

    onSave(recipe);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#132218]/75 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="custom-recipe-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-2xl max-h-[92vh] flex flex-col rounded-t-3xl sm:rounded-2xl bg-[#fdfbf7] text-[#1f2922] shadow-2xl border border-[#ddd2bc] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#1b3022] text-[#fdfbf7] px-5 sm:px-6 py-4 flex items-center justify-between gap-3 shrink-0">
          <div>
            <h2 id="custom-recipe-title" className="font-display text-xl font-bold">
              {editingRecipe ? t.customModalEditTitle : t.customModalNewTitle}
            </h2>
            <p className="text-xs text-[#c7d6cb] mt-0.5">{t.customModalSubtitle}</p>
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

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
          {error && (
            <div className="rounded-xl bg-[#fee2e2] border border-[#fca5a5] px-4 py-3 text-sm font-medium text-[#991b1b]">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label htmlFor="cr-title" className="block text-xs font-bold text-[#1b3022] mb-1.5">
                {t.customFieldTitle}
              </label>
              <input
                id="cr-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={t.customPlaceholderTitle}
                className="w-full min-h-[44px] rounded-xl bg-white border border-[#d6cbb4] px-3.5 text-sm focus:border-[#2d5a3c] focus:outline-none"
                required
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="cr-summary" className="block text-xs font-bold text-[#1b3022] mb-1.5">
                {t.customFieldSummary}
              </label>
              <input
                id="cr-summary"
                type="text"
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder={t.customPlaceholderSummary}
                className="w-full min-h-[44px] rounded-xl bg-white border border-[#d6cbb4] px-3.5 text-sm focus:border-[#2d5a3c] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <span className="block text-xs font-bold text-[#1b3022] mb-2">
                {t.customFieldMethods}
              </span>
              <div className="flex flex-wrap gap-2">
                {ALL_METHODS.map((method) => {
                  const active = selectedTags.includes(method);
                  const m = CATEGORY_META[method];
                  return (
                    <button
                      key={method}
                      type="button"
                      onClick={() => toggleTag(method)}
                      aria-pressed={active}
                      className={`min-h-[40px] rounded-xl px-3 py-1.5 text-xs font-semibold border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#2d5a3c] text-white border-[#2d5a3c]'
                          : 'bg-white text-[#223026] border-[#d6cbb4] hover:bg-[#f5f0e6]'
                      }`}
                    >
                      {m.emoji} {t.categories[method]}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label htmlFor="cr-time" className="block text-xs font-bold text-[#1b3022] mb-1.5">
                {t.customFieldTime}
              </label>
              <input
                id="cr-time"
                type="number"
                min={1}
                max={240}
                value={prepMinutes}
                onChange={(e) => setPrepMinutes(e.target.value)}
                className="w-full min-h-[44px] rounded-xl bg-white border border-[#d6cbb4] px-3 text-sm tabular-nums focus:border-[#2d5a3c] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="cr-servings" className="block text-xs font-bold text-[#1b3022] mb-1.5">
                {t.customFieldServings}
              </label>
              <select
                id="cr-servings"
                value={defaultServings}
                onChange={(e) => setDefaultServings(Number(e.target.value))}
                className="w-full min-h-[44px] rounded-xl bg-white border border-[#d6cbb4] px-3 text-sm tabular-nums focus:border-[#2d5a3c] focus:outline-none"
              >
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <option key={n} value={n}>
                    {n} {t.portionsShort}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Ingredients Builder */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-[#1b3022]">
                {t.customFieldIngredients(defaultServings)}
              </label>
              <button
                type="button"
                onClick={addIngRow}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#2d5a3c] hover:text-[#1b3022] py-1 px-2 rounded-lg hover:bg-[#ebe3d3] transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                {t.customAddRow}
              </button>
            </div>

            <div className="space-y-2">
              {ingredients.map((row, idx) => (
                <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                  <input
                    type="text"
                    inputMode="decimal"
                    value={row.amount}
                    onChange={(e) => updateIng(idx, 'amount', e.target.value)}
                    placeholder={t.customPlaceholderAmount}
                    aria-label={t.customPlaceholderAmount}
                    className="col-span-3 sm:col-span-2 min-h-[42px] rounded-xl bg-white border border-[#d6cbb4] px-2.5 text-sm tabular-nums focus:border-[#2d5a3c] focus:outline-none"
                  />
                  <input
                    type="text"
                    value={row.unit}
                    onChange={(e) => updateIng(idx, 'unit', e.target.value)}
                    placeholder={t.customPlaceholderUnit}
                    aria-label={t.customPlaceholderUnit}
                    className="col-span-3 sm:col-span-2 min-h-[42px] rounded-xl bg-white border border-[#d6cbb4] px-2.5 text-sm focus:border-[#2d5a3c] focus:outline-none"
                  />
                  <input
                    type="text"
                    value={row.name}
                    onChange={(e) => updateIng(idx, 'name', e.target.value)}
                    placeholder={t.customPlaceholderIng}
                    aria-label={t.customPlaceholderIng}
                    className="col-span-5 sm:col-span-7 min-h-[42px] rounded-xl bg-white border border-[#d6cbb4] px-3 text-sm focus:border-[#2d5a3c] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => removeIngRow(idx)}
                    aria-label={t.deleteBtn}
                    className="col-span-1 min-h-[42px] flex items-center justify-center rounded-xl text-[#8d826e] hover:text-[#dc2626] hover:bg-[#fee2e2]/60 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Steps */}
          <div>
            <label htmlFor="cr-steps" className="block text-xs font-bold text-[#1b3022] mb-1.5">
              {t.customFieldSteps}
            </label>
            <textarea
              id="cr-steps"
              rows={4}
              value={stepsText}
              onChange={(e) => setStepsText(e.target.value)}
              placeholder={t.customPlaceholderSteps}
              className="w-full rounded-xl bg-white border border-[#d6cbb4] p-3 text-sm leading-relaxed focus:border-[#2d5a3c] focus:outline-none"
              required
            />
          </div>

          {/* Optional Tip */}
          <div>
            <label htmlFor="cr-tip" className="block text-xs font-bold text-[#1b3022] mb-1.5">
              {t.customFieldTip}
            </label>
            <input
              id="cr-tip"
              type="text"
              value={campTip}
              onChange={(e) => setCampTip(e.target.value)}
              placeholder={t.customPlaceholderTip}
              className="w-full min-h-[44px] rounded-xl bg-white border border-[#d6cbb4] px-3.5 text-sm focus:border-[#2d5a3c] focus:outline-none"
            />
          </div>

          {/* Submit Footer */}
          <div className="pt-2 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[46px] rounded-xl bg-[#ebe3d3] hover:bg-[#e1d6c1] text-[#1b3022] px-5 py-2.5 text-sm font-semibold transition-colors cursor-pointer"
            >
              {t.customCancel}
            </button>
            <button
              type="submit"
              className="min-h-[46px] rounded-xl bg-[#2d5a3c] hover:bg-[#23472f] text-white px-6 py-2.5 text-sm font-semibold transition-colors shadow-xs cursor-pointer"
            >
              {editingRecipe ? t.customSaveEdit : t.customSaveNew}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
