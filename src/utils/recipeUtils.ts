import {Ingredient, Recipe, RecipeCategory, ShoppingItem} from '../types';
import imgEldFallback from '../assets/images/book_folieburgare_1796040389497.jpg';
import imgGrillFallback from '../assets/images/dish_muurikka_grill_1796038127620.jpg';
import imgGasolFallback from '../assets/images/book_hamburgarstuvning_1796040387075.jpg';
import imgUgnFallback from '../assets/images/book_fiskrullader_1796040389765.jpg';
import imgVandringFallback from '../assets/images/dish_onepot_pasta_1796038127189.jpg';
import imgIngenspisFallback from '../assets/images/dish_skagen_wrap_1796038128868.jpg';
import imgDessertFallback from '../assets/images/book_kanelapple_1796040394111.jpg';
import imgHeroCamping from '../assets/images/hero_camping_kitchen_1796038124572.jpg';

export const CATEGORY_META: Record<
  RecipeCategory,
  {
    label: string;
    shortLabel: string;
    emoji: string;
    image: string;
    accentBg: string;
    accentText: string;
  }
> = {
  eld: {
    label: 'Öppen eld & Glöd',
    shortLabel: 'Öppen eld & Glöd',
    emoji: '🔥',
    image: imgEldFallback,
    accentBg: '#f3e5d8',
    accentText: '#853c15',
  },
  grill: {
    label: 'Grill',
    shortLabel: 'Grill',
    emoji: '🥩',
    image: imgGrillFallback,
    accentBg: '#f3e5d8',
    accentText: '#853c15',
  },
  gasol: {
    label: 'Gasolspis & Stekpanna',
    shortLabel: 'Gasolspis & Stekpanna',
    emoji: '🍳',
    image: imgGasolFallback,
    accentBg: '#e4ede6',
    accentText: '#1f4a2e',
  },
  ugn: {
    label: 'Ugn / Omnia',
    shortLabel: 'Ugn / Omnia',
    emoji: '🥘',
    image: imgUgnFallback,
    accentBg: '#efe7d6',
    accentText: '#7c4a12',
  },
  vandring: {
    label: 'Vandring & Stormkök',
    shortLabel: 'Vandring & Stormkök',
    emoji: '🎒',
    image: imgVandringFallback,
    accentBg: '#e7ece8',
    accentText: '#2c4a38',
  },
  ingenspis: {
    label: 'Ingen spis / Kallt',
    shortLabel: 'Ingen spis / Kallt',
    emoji: '🥗',
    image: imgIngenspisFallback,
    accentBg: '#e6f2ec',
    accentText: '#1e523a',
  },
  dessert: {
    label: 'Dessert & Snacks',
    shortLabel: 'Dessert & Snacks',
    emoji: '🍰',
    image: imgDessertFallback,
    accentBg: '#f6ebd7',
    accentText: '#92400e',
  },
};

export const HERO_IMAGE = imgHeroCamping;

const LEGACY_CATEGORY_MAP: Record<string, RecipeCategory> = {
  eld: 'eld',
  grill: 'grill',
  gasol: 'gasol',
  ugn: 'ugn',
  omnia: 'ugn',
  vandring: 'vandring',
  ingenspis: 'ingenspis',
  dessert: 'dessert',
};

export function normalizeRecipe(recipe: Recipe): Recipe {
  const mappedCategory = LEGACY_CATEGORY_MAP[recipe.category] || 'gasol';
  const rawTags = Array.isArray(recipe.tags) && recipe.tags.length > 0 ? recipe.tags : [mappedCategory];
  const mappedTags = Array.from(
    new Set(rawTags.map((t) => LEGACY_CATEGORY_MAP[t] || mappedCategory))
  );
  return {
    ...recipe,
    category: mappedCategory,
    tags: mappedTags,
  };
}

export function getRecipeTimeLabel(recipe: Recipe): string {
  if (recipe.prepLabel) return recipe.prepLabel;
  return `${recipe.prepMinutes} min`;
}

export function scaleAmount(amount: number, defaultServings: number, targetServings: number): number {
  if (defaultServings <= 0) return amount;
  return (amount * targetServings) / defaultServings;
}

export function formatAmount(value: number): string {
  if (!Number.isFinite(value) || value <= 0) return '';
  const rounded = Math.round(value * 100) / 100;

  const whole = Math.floor(rounded);
  const frac = rounded - whole;

  if (Math.abs(frac) < 0.05) {
    return String(whole);
  }
  if (Math.abs(frac - 0.25) < 0.06) {
    return whole > 0 ? `${whole} ¼` : '¼';
  }
  if (Math.abs(frac - 0.5) < 0.06) {
    return whole > 0 ? `${whole} ½` : '½';
  }
  if (Math.abs(frac - 0.75) < 0.06) {
    return whole > 0 ? `${whole} ¾` : '¾';
  }
  if (Math.abs(frac - 0.33) < 0.06) {
    return whole > 0 ? `${whole} ⅓` : '⅓';
  }
  if (Math.abs(frac - 0.67) < 0.06) {
    return whole > 0 ? `${whole} ⅔` : '⅔';
  }

  if (rounded >= 100) {
    return String(Math.round(rounded / 5) * 5);
  }
  if (rounded >= 15) {
    return String(Math.round(rounded));
  }

  return (Math.round(rounded * 10) / 10).toString().replace('.', ',');
}

export function formatIngredientLine(ing: Ingredient, defaultServings: number, targetServings: number): string {
  const scaled = scaleAmount(ing.amount, defaultServings, targetServings);
  const qty = formatAmount(scaled);
  const unit = ing.unit.trim();
  if (!qty) return ing.name;
  return unit ? `${qty} ${unit} ${ing.name}` : `${qty} ${ing.name}`;
}

export function mergeIngredientsIntoShoppingList(
  currentList: ShoppingItem[],
  recipe: Recipe,
  servings: number
): ShoppingItem[] {
  const next = currentList.map((item) => ({...item, sources: [...item.sources]}));

  for (const ing of recipe.ingredients) {
    const scaled = scaleAmount(ing.amount, recipe.defaultServings, servings);
    const normName = ing.name.trim().toLowerCase();
    const normUnit = ing.unit.trim().toLowerCase();

    const existing = next.find(
      (item) =>
        item.name.trim().toLowerCase() === normName &&
        item.unit.trim().toLowerCase() === normUnit &&
        !item.checked
    );

    if (existing) {
      existing.amount = Math.round((existing.amount + scaled) * 100) / 100;
      if (!existing.sources.includes(recipe.title)) {
        existing.sources.push(recipe.title);
      }
    } else {
      next.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        name: ing.name.trim(),
        amount: Math.round(scaled * 100) / 100,
        unit: ing.unit.trim(),
        group: ing.group || 'Skafferi & kryddor',
        checked: false,
        sources: [recipe.title],
      });
    }
  }

  return next;
}

export interface ClipboardShoppingOptions {
  title?: string;
  checkedHeading?: string;
  groupLabels?: Record<string, string>;
}

export function buildClipboardShoppingText(
  items: ShoppingItem[],
  options?: ClipboardShoppingOptions
): string {
  const unchecked = items.filter((i) => !i.checked);
  const checked = items.filter((i) => i.checked);

  const title = options?.title || '🛒 Inköpslista – Crazy Camper: Campingköket';
  const checkedHeading = options?.checkedHeading || 'Avbockat:';
  const groupLabels = options?.groupLabels;

  const lines: string[] = [title, ''];

  const grouped = new Map<string, ShoppingItem[]>();
  for (const item of unchecked) {
    const g = item.group || 'Bröd & övrigt';
    if (!grouped.has(g)) grouped.set(g, []);
    grouped.get(g)!.push(item);
  }

  for (const [group, list] of grouped.entries()) {
    const displayGroup = groupLabels?.[group] || group;
    lines.push(`${displayGroup}:`);
    for (const item of list) {
      const qty = formatAmount(item.amount);
      const prefix = qty ? (item.unit ? `${qty} ${item.unit} ` : `${qty} `) : '';
      lines.push(`☐ ${prefix}${item.name}`);
    }
    lines.push('');
  }

  if (checked.length > 0) {
    lines.push(checkedHeading);
    for (const item of checked) {
      const qty = formatAmount(item.amount);
      const prefix = qty ? (item.unit ? `${qty} ${item.unit} ` : `${qty} `) : '';
      lines.push(`☑ ${prefix}${item.name}`);
    }
  }

  return lines.join('\n').trim();
}
