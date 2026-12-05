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

function isSupportedLang(code: string | null | undefined): code is LangCode {
  if (!code) return false;
  return VALID_LANGS.has(code.toLowerCase().trim() as LangCode);
}

/**
 * Automatic language detection at startup (in exact priority order):
 * 1) URL parameter ?lang= (e.g. ?lang=de)
 * 2) Saved language in localStorage
 * 3) User's browser language (navigator.language / navigator.languages) matched against 7 supported languages
 * 4) English (en) as automatic fallback for all other languages
 */
export function detectInitialLanguage(): LangCode {
  // 1) URL parameter ?lang=
  if (typeof window !== 'undefined' && window.location) {
    try {
      const searchParams = new URLSearchParams(window.location.search);
      const urlLang = searchParams.get('lang')?.toLowerCase().trim();
      if (isSupportedLang(urlLang)) {
        return urlLang;
      }
    } catch {
      // ignore URL parsing errors
    }
  }

  // 2) Saved language in localStorage
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY)?.toLowerCase().trim();
      if (isSupportedLang(saved)) {
        return saved;
      }
    } catch {
      // ignore storage errors
    }
  }

  // 3) User's browser language (navigator.language / navigator.languages)
  if (typeof navigator !== 'undefined') {
    try {
      const candidates: string[] = [];
      if (Array.isArray(navigator.languages)) {
        candidates.push(...navigator.languages);
      }
      if (navigator.language) {
        candidates.push(navigator.language);
      }

      for (const raw of candidates) {
        if (!raw) continue;
        const base = raw.split('-')[0].toLowerCase().trim();
        if (isSupportedLang(base)) {
          return base;
        }
      }
    } catch {
      // ignore navigator errors
    }
  }

  // 4) English (en) as automatic fallback for all other languages
  return 'en';
}

/**
 * Builds an outgoing URL to crazycamper.org or sister apps with ?lang=<currentLang> appended.
 */
export function buildCrazyCamperUrl(rawUrl: string, lang: LangCode): string {
  try {
    const url = new URL(rawUrl);
    url.searchParams.set('lang', lang);
    return url.toString();
  } catch {
    const separator = rawUrl.includes('?') ? '&' : '?';
    return `${rawUrl}${separator}lang=${encodeURIComponent(lang)}`;
  }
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
  const [lang, setLangState] = useState<LangCode>(detectInitialLanguage);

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
