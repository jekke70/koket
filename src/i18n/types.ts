export type LangCode = 'sv' | 'en' | 'de' | 'nl' | 'fr' | 'it' | 'es';

export interface LanguageOption {
  code: LangCode;
  flag: string;
  label: string;
  shortLabel: string;
}

export const LANG_STORAGE_KEY = 'cc_koket_lang_v1';

export const LANGUAGES: LanguageOption[] = [
  {code: 'sv', flag: '🇸🇪', label: 'Svenska', shortLabel: 'SV'},
  {code: 'en', flag: '🇬🇧', label: 'English', shortLabel: 'EN'},
  {code: 'de', flag: '🇩🇪', label: 'Deutsch', shortLabel: 'DE'},
  {code: 'nl', flag: '🇳🇱', label: 'Nederlands', shortLabel: 'NL'},
  {code: 'fr', flag: '🇫🇷', label: 'Français', shortLabel: 'FR'},
  {code: 'it', flag: '🇮🇹', label: 'Italiano', shortLabel: 'IT'},
  {code: 'es', flag: '🇪🇸', label: 'Español', shortLabel: 'ES'},
];

export interface RecipeTranslation {
  title: string;
  summary: string;
  prepLabel?: string;
  campTip?: string;
  ingredients: {name: string; unit: string}[];
  steps: string[];
}

export type RecipeTranslationMap = Record<string, RecipeTranslation>;

export interface BonusTipTranslation {
  title: string;
  method: string;
  description: string;
}

export interface CrazyCamperAppTranslation {
  name: string;
  description: string;
}
