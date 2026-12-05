export type RecipeCategory =
  | 'eld'
  | 'grill'
  | 'gasol'
  | 'ugn'
  | 'vandring'
  | 'ingenspis'
  | 'dessert';

export type FilterKey =
  | 'alla'
  | RecipeCategory
  | 'favoriter';

export interface Ingredient {
  name: string;
  amount: number;
  unit: string;
  group?:
    | 'Grönsaker & frukt'
    | 'Kyl & mejeri'
    | 'Kött, fisk & vego'
    | 'Skafferi & kryddor'
    | 'Bröd & övrigt';
}

export interface Recipe {
  id: string;
  title: string;
  summary: string;
  category: RecipeCategory;
  tags: RecipeCategory[];
  prepMinutes: number;
  prepLabel?: string;
  defaultServings: number;
  servingsLabel?: string;
  ingredients: Ingredient[];
  steps: string[];
  campTip?: string;
  isCustom?: boolean;
  imageUrl?: string;
  image?: string;
}

export interface BonusTip {
  id: string;
  emoji: string;
  title: string;
  method: string;
  description: string;
}

export interface ShoppingItem {
  id: string;
  name: string;
  amount: number;
  unit: string;
  group: string;
  checked: boolean;
  sources: string[];
}

export type AppPricingType = 'free' | 'free_plus';

export interface CrazyCamperApp {
  id: number;
  emoji: string;
  name: string;
  domain: string;
  url: string;
  description: string;
  isCurrent?: boolean;
  pricingType: AppPricingType;
}
