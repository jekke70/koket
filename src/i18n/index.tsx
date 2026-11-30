import React, {createContext, useContext, useEffect, useMemo, useState} from 'react';
import {BonusTip, CrazyCamperApp, Recipe} from '../types';
import {APPS_TRANSLATIONS, BONUS_TIPS_TRANSLATIONS} from './bonusTipsAndApps';
import {RECIPES_DE} from './recipes/de';
import {RECIPES_EN} from './recipes/en';
import {RECIPES_ES} from './recipes/es';
import {RECIPES_FR} from './recipes/fr';
import {RECIPES_IT} from './recipes/it';
import {RECIPES_NL} from './recipes/nl';
import {LANG_STORAGE_KEY, LANGUAGES, LangCode, RecipeTranslationMap} from './types';
import {UI_STRINGS, UIStrings} from './ui';

export {LANGUAGES, LANG_STORAGE_KEY};
export type {LangCode, UIStrings};

type NonSwedishLang = Exclude<LangCode, 'sv'>;

const RECIPE_TRANSLATIONS: Record<NonSwedishLang, RecipeTranslationMap> = {
  en: RECIPES_EN,
  de: RECIPES_DE,
  nl: RECIPES_NL,
  fr: RECIPES_FR,
  it: RECIPES_IT,
  es: RECIPES_ES,
};

const VALID_LANGS = new Set<LangCode>(LANGUAGES.map((l) => l.code));

function readStoredLanguage(): LangCode {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY) as LangCode | null;
    if (saved && VALID_LANGS.has(saved)) {
      return saved;
    }
  } catch {
    // ignore storage errors
  }
  return 'sv';
}

export function localizeRecipe(recipe: Recipe, lang: LangCode): Recipe {
  if (lang === 'sv' || recipe.isCustom) return recipe;
  const tr = RECIPE_TRANSLATIONS[lang]?.[recipe.id];
  if (!tr) return recipe;

  return {
    ...recipe,
    title: tr.title,
    summary: tr.summary,
    prepLabel: tr.prepLabel ?? recipe.prepLabel,
    campTip: tr.campTip ?? recipe.campTip,
    ingredients: recipe.ingredients.map((ing, idx) => {
      const trIng = tr.ingredients[idx];
      if (!trIng) return ing;
      return {
        ...ing,
        name: trIng.name,
        unit: trIng.unit,
      };
    }),
    steps: tr.steps.length > 0 ? tr.steps : recipe.steps,
  };
}

export function localizeBonusTip(tip: BonusTip, lang: LangCode): BonusTip {
  if (lang === 'sv') return tip;
  const tr = BONUS_TIPS_TRANSLATIONS[lang]?.[tip.id];
  if (!tr) return tip;
  return {
    ...tip,
    title: tr.title,
    method: tr.method,
    description: tr.description,
  };
}

export function localizeApp(app: CrazyCamperApp, lang: LangCode): CrazyCamperApp {
  if (lang === 'sv') return app;
  const tr = APPS_TRANSLATIONS[lang]?.[app.id];
  if (!tr) return app;
  return {
    ...app,
    name: tr.name,
    description: tr.description,
  };
}

export function getLocalizedTimeLabel(recipe: Recipe, minUnit: string): string {
  if (recipe.prepLabel) return recipe.prepLabel;
  return `${recipe.prepMinutes} ${minUnit}`;
}

interface LanguageContextValue {
  lang: LangCode;
  setLang: (lang: LangCode) => void;
  t: UIStrings;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'sv',
  setLang: () => undefined,
  t: UI_STRINGS.sv,
});

export const LanguageProvider: React.FC<{children: React.ReactNode}> = ({children}) => {
  const [lang, setLangState] = useState<LangCode>(readStoredLanguage);

  const setLang = (next: LangCode) => {
    if (!VALID_LANGS.has(next)) return;
    setLangState(next);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang,
      t: UI_STRINGS[lang],
    }),
    [lang]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export function useI18n(): LanguageContextValue {
  return useContext(LanguageContext);
}
