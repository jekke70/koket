import {useEffect, useMemo, useRef, useState} from 'react';
import {
  BookOpen,
  Dices,
  ExternalLink,
  Lightbulb,
  Plus,
  Search,
  ShoppingBasket,
  Users,
  UtensilsCrossed,
  WifiOff,
  X,
} from 'lucide-react';
import {BUILTIN_RECIPES} from './data/recipes';
import {BONUS_TIPS} from './data/bonusTips';
import {FilterKey, Recipe, ShoppingItem} from './types';
import {
  HERO_IMAGE,
  mergeIngredientsIntoShoppingList,
  normalizeRecipe,
} from './utils/recipeUtils';
import {isRecipeFree, PLUS_STORAGE_KEY} from './utils/plusAccess';
import {useOnlineStatus, usePWAInstall} from './hooks/usePWAInstall';
import {Header} from './components/Header';
import {AppsModal} from './components/AppsModal';
import {InstallModal} from './components/InstallModal';
import {RecipeCard} from './components/RecipeCard';
import {RecipeDetailModal} from './components/RecipeDetailModal';
import {ShoppingListDrawer} from './components/ShoppingListDrawer';
import {CustomRecipeModal} from './components/CustomRecipeModal';
import {RandomizerModal} from './components/RandomizerModal';
import {BonusTipsView} from './components/BonusTipsView';
import {PlusUpgradeModal} from './components/PlusUpgradeModal';
import {PrintableRecipeBook} from './components/PrintableRecipeBook';
import {LegalModal} from './components/LegalModal';
import {AuthModal} from './components/AuthModal';
import {useFirebaseAuth} from './context/FirebaseAuthContext';
import {buildCrazyCamperUrl, localizeRecipe, useI18n} from './i18n';
import {LEGAL_CONTENT, LegalTab} from './i18n/legal';

const STORAGE_KEYS = {
  favorites: 'cc_koket_favorites_v1',
  shopping: 'cc_koket_shopping_v1',
  customRecipes: 'cc_koket_custom_recipes_v1',
  servings: 'cc_koket_servings_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as unknown;
    if (parsed === null || parsed === undefined) return fallback;
    if (Array.isArray(fallback) && !Array.isArray(parsed)) return fallback;
    return parsed as T;
  } catch {
    return fallback;
  }
}

const FILTER_KEYS: FilterKey[] = [
  'alla',
  'eld',
  'grill',
  'gasol',
  'ugn',
  'vandring',
  'ingenspis',
  'dessert',
  'favoriter',
];

type MainTab = 'recept' | 'bonustips';
type PlusReasonKey = 'customRecipe' | 'pdfBook' | null;

export default function App() {
  const {lang, t} = useI18n();
  const {canNativeInstall, isInstalled, isIOS, install} = usePWAInstall();
  const isOnline = useOnlineStatus();

  const {user: firebaseUser, isPro: isFirebasePro} = useFirebaseAuth();

  // Persistent state in localStorage
  const [favorites, setFavorites] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.favorites, [])
  );
  const [shoppingList, setShoppingList] = useState<ShoppingItem[]>(() =>
    readStorage<ShoppingItem[]>(STORAGE_KEYS.shopping, [])
  );
  const [customRecipes, setCustomRecipes] = useState<Recipe[]>(() =>
    readStorage<Recipe[]>(STORAGE_KEYS.customRecipes, []).map(normalizeRecipe)
  );
  const [servings, setServings] = useState<number>(() => {
    const saved = readStorage<number>(STORAGE_KEYS.servings, 4);
    return saved >= 1 && saved <= 6 ? saved : 4;
  });
  const [isLocalPlusUnlocked, setIsLocalPlusUnlocked] = useState<boolean>(() =>
    readStorage<boolean>(PLUS_STORAGE_KEY, false)
  );
  const isPro = isLocalPlusUnlocked || isFirebasePro;
  const isPlusUnlocked = isPro;
  const prevFirebaseProRef = useRef<boolean>(isFirebasePro);
  const lastSeenUidRef = useRef<string | null>(firebaseUser?.uid ?? null);

  // UI state
  const [activeTab, setActiveTab] = useState<MainTab>('recept');
  const [activeFilter, setActiveFilter] = useState<FilterKey>('alla');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRecipeId, setSelectedRecipeId] = useState<string | null>(null);
  const [isAppsModalOpen, setIsAppsModalOpen] = useState(false);
  const [isInstallModalOpen, setIsInstallModalOpen] = useState(false);
  const [isShoppingOpen, setIsShoppingOpen] = useState(false);
  const [isCustomModalOpen, setIsCustomModalOpen] = useState(false);
  const [editingCustomRecipe, setEditingCustomRecipe] = useState<Recipe | null>(null);
  const [isRandomizerOpen, setIsRandomizerOpen] = useState(false);
  const [plusModalOpen, setPlusModalOpen] = useState(false);
  const [plusContextRecipeId, setPlusContextRecipeId] = useState<string | null>(null);
  const [plusContextReasonKey, setPlusContextReasonKey] = useState<PlusReasonKey>(null);
  const [legalModalTab, setLegalModalTab] = useState<LegalTab | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [toastHasShoppingLink, setToastHasShoppingLink] = useState(false);

  const legal = LEGAL_CONTENT[lang];

  // Sync to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favorites));
    } catch {
      // Ignore storage quota errors
    }
  }, [favorites]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.shopping, JSON.stringify(shoppingList));
    } catch {
      // Ignore storage quota errors
    }
  }, [shoppingList]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.customRecipes, JSON.stringify(customRecipes));
    } catch {
      // Ignore storage quota errors
    }
  }, [customRecipes]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.servings, JSON.stringify(servings));
    } catch {
      // Ignore storage quota errors
    }
  }, [servings]);

  useEffect(() => {
    try {
      window.localStorage.setItem(PLUS_STORAGE_KEY, JSON.stringify(isLocalPlusUnlocked));
    } catch {
      // Ignore storage quota errors
    }
  }, [isLocalPlusUnlocked]);

  const showToast = (msg: string, withShoppingLink = false) => {
    setToastMessage(msg);
    setToastHasShoppingLink(withShoppingLink);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 3400);
  };

  // Detect automatic Pro/Plus unlock from Firebase Firestore (users/{uid}.isAllAccessPlus || isPlus)
  useEffect(() => {
    const wasFirebasePro = prevFirebaseProRef.current;
    prevFirebaseProRef.current = isFirebasePro;
    const currentUid = firebaseUser?.uid ?? null;
    const userJustSignedIn = currentUid !== null && lastSeenUidRef.current !== currentUid;
    lastSeenUidRef.current = currentUid;

    if (!wasFirebasePro && isFirebasePro && (plusModalOpen || userJustSignedIn)) {
      showToast(t.toastFirebasePlusUnlocked);
      if (plusContextRecipeId) {
        setSelectedRecipeId(plusContextRecipeId);
        setPlusContextRecipeId(null);
        setPlusModalOpen(false);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isFirebasePro, firebaseUser?.uid]);

  // Detect automatic return from Stripe (?plus=success)
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('plus') === 'success') {
        setIsLocalPlusUnlocked(true);
        window.localStorage.setItem(PLUS_STORAGE_KEY, 'true');
        params.delete('plus');
        const nextQuery = params.toString();
        const cleanUrl = `${window.location.pathname}${nextQuery ? `?${nextQuery}` : ''}${window.location.hash}`;
        window.history.replaceState({}, '', cleanUrl);
        showToast(t.toastStripeUnlocked);
      }
    } catch {
      // Ignore URL parsing errors
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const localizedBuiltinRecipes = useMemo(
    () => BUILTIN_RECIPES.map((r) => localizeRecipe(r, lang)),
    [lang]
  );

  const allRecipes = useMemo(
    () => [...customRecipes, ...localizedBuiltinRecipes],
    [customRecipes, localizedBuiltinRecipes]
  );

  const selectedRecipe = useMemo(
    () => (selectedRecipeId ? allRecipes.find((r) => r.id === selectedRecipeId) ?? null : null),
    [allRecipes, selectedRecipeId]
  );

  const plusContextRecipe = useMemo(
    () =>
      plusContextRecipeId
        ? allRecipes.find((r) => r.id === plusContextRecipeId) ?? null
        : null,
    [allRecipes, plusContextRecipeId]
  );

  const plusContextReason =
    plusContextReasonKey === 'customRecipe'
      ? t.plusReasonCustomRecipe
      : plusContextReasonKey === 'pdfBook'
        ? t.plusReasonPdfBook
        : null;

  const openPlusModal = (recipe: Recipe | null = null, reasonKey: PlusReasonKey = null) => {
    setPlusContextRecipeId(recipe ? recipe.id : null);
    setPlusContextReasonKey(reasonKey);
    setPlusModalOpen(true);
  };

  const handleUnlockPlus = (source: 'vip' | 'stripe') => {
    setIsLocalPlusUnlocked(true);
    try {
      window.localStorage.setItem(PLUS_STORAGE_KEY, 'true');
    } catch {
      // Ignore storage quota errors
    }
    if (source === 'vip') {
      showToast(t.toastVipUnlocked);
    } else {
      showToast(t.toastStripeUnlocked);
    }
    if (plusContextRecipeId) {
      setSelectedRecipeId(plusContextRecipeId);
      setPlusContextRecipeId(null);
    }
  };

  const handleOpenRecipe = (recipe: Recipe) => {
    if (!isPlusUnlocked && !isRecipeFree(recipe)) {
      openPlusModal(recipe, null);
      return;
    }
    setSelectedRecipeId(recipe.id);
  };

  const handleRequestCustomRecipe = (editing: Recipe | null = null) => {
    if (!isPlusUnlocked) {
      openPlusModal(null, 'customRecipe');
      return;
    }
    setEditingCustomRecipe(editing);
    setIsCustomModalOpen(true);
  };

  const handlePrintRecipeBook = () => {
    if (!isPlusUnlocked) {
      openPlusModal(null, 'pdfBook');
      return;
    }
    window.print();
  };

  const matchesMethod = (recipe: Recipe, key: FilterKey): boolean => {
    if (key === 'alla') return true;
    if (key === 'favoriter') return favorites.includes(recipe.id);
    if (Array.isArray(recipe.tags) && recipe.tags.length > 0) {
      return recipe.tags.includes(key);
    }
    return recipe.category === key;
  };

  const filteredRecipes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allRecipes.filter((recipe) => {
      if (!matchesMethod(recipe, activeFilter)) return false;

      if (q) {
        const matchesTitle = recipe.title.toLowerCase().includes(q);
        const matchesSummary = recipe.summary.toLowerCase().includes(q);
        const matchesIng = recipe.ingredients.some((i) =>
          i.name.toLowerCase().includes(q)
        );
        if (!matchesTitle && !matchesSummary && !matchesIng) return false;
      }

      return true;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allRecipes, activeFilter, searchQuery, favorites]);

  const uncheckedShoppingCount = useMemo(
    () => shoppingList.filter((i) => !i.checked).length,
    [shoppingList]
  );

  const handleInstallClick = async () => {
    if (canNativeInstall) {
      const accepted = await install();
      if (!accepted) {
        setIsInstallModalOpen(true);
      }
    } else {
      setIsInstallModalOpen(true);
    }
  };

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddToShoppingList = (recipe: Recipe, targetServings: number) => {
    if (!isPlusUnlocked && !isRecipeFree(recipe)) {
      openPlusModal(recipe, null);
      return;
    }
    setShoppingList((prev) =>
      mergeIngredientsIntoShoppingList(prev, recipe, targetServings)
    );
    showToast(t.toastAddedIngredients(recipe.title, targetServings), true);
  };

  const handleToggleShoppingItem = (id: string) => {
    setShoppingList((prev) =>
      prev.map((item) => (item.id === id ? {...item, checked: !item.checked} : item))
    );
  };

  const handleRemoveShoppingItem = (id: string) => {
    setShoppingList((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAddManualShoppingItem = (name: string) => {
    const newItem: ShoppingItem = {
      id: `manual-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name,
      amount: 0,
      unit: '',
      group: 'Bröd & övrigt',
      checked: false,
      sources: [t.shoppingOwnItemSource],
    };
    setShoppingList((prev) => [newItem, ...prev]);
  };

  const handleClearCheckedShopping = () => {
    setShoppingList((prev) => prev.filter((item) => !item.checked));
  };

  const handleClearAllShopping = () => {
    setShoppingList([]);
  };

  const handleSaveCustomRecipe = (recipe: Recipe) => {
    const normalized = normalizeRecipe(recipe);
    setCustomRecipes((prev) => {
      const exists = prev.some((r) => r.id === normalized.id);
      if (exists) {
        return prev.map((r) => (r.id === normalized.id ? normalized : r));
      }
      return [normalized, ...prev];
    });
    setActiveTab('recept');
    setSelectedRecipeId(normalized.id);
    showToast(t.toastSavedCustom(normalized.title));
  };

  const handleDeleteCustomRecipe = (id: string) => {
    setCustomRecipes((prev) => prev.filter((r) => r.id !== id));
    setFavorites((prev) => prev.filter((fid) => fid !== id));
    setSelectedRecipeId((curr) => (curr === id ? null : curr));
    showToast(t.toastDeletedCustom);
  };

  const getFilterCount = (key: FilterKey): number => {
    if (key === 'alla') return allRecipes.length;
    if (key === 'favoriter') return allRecipes.filter((r) => favorites.includes(r.id)).length;
    return allRecipes.filter((r) => matchesMethod(r, key)).length;
  };

  return (
    <>
      <div id="top" className="print:hidden min-h-screen flex flex-col bg-[#f5f0e6] text-[#1f2922]">
        <Header
          isInstalled={isInstalled}
          isPlusUnlocked={isPlusUnlocked}
          onInstallClick={handleInstallClick}
          onOpenAppsModal={() => setIsAppsModalOpen(true)}
          onOpenPlusModal={() => openPlusModal(null, null)}
          onOpenAuthModal={() => setIsAuthModalOpen(true)}
        />

      {/* Offline banner when network is unavailable */}
      {!isOnline && (
        <div className="bg-[#d97706] text-white px-4 py-2 text-center text-xs sm:text-sm font-medium flex items-center justify-center gap-2">
          <WifiOff className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{t.offlineBanner}</span>
        </div>
      )}

      {/* Hero Band */}
      <section className="bg-[#1b3022] text-[#fdfbf7] border-b border-[#2d5a3c]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-stretch">
            {/* Hero Copy & Primary Actions */}
            <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
              <div className="space-y-3">
                <p className="text-xs sm:text-sm font-medium text-[#d8e3db]">
                  {t.heroMethodsLine}
                </p>
                <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.12] tracking-tight text-[#fdfbf7]">
                  {t.heroTitle}
                </h1>
                <p className="text-sm sm:text-base text-[#cfdcd3] leading-relaxed max-w-2xl">
                  {t.heroSubtitle}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('recept');
                    setIsRandomizerOpen(true);
                  }}
                  className="min-h-[52px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#d97706] hover:bg-[#b45309] active:scale-[0.99] text-white px-5 py-3 text-sm sm:text-base font-bold shadow-md transition-all cursor-pointer"
                >
                  <Dices className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>{t.heroRandomizerBtn}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleRequestCustomRecipe(null)}
                  className="min-h-[52px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#2d5a3c] hover:bg-[#386e4a] active:scale-[0.99] border border-white/15 text-[#fdfbf7] px-4 py-3 text-sm font-semibold transition-all whitespace-nowrap cursor-pointer"
                >
                  <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    {t.heroAddCustomBtn}
                    {!isPlusUnlocked ? ' 👑' : ''}
                  </span>
                </button>
              </div>
            </div>

            {/* Hero Editorial Photo */}
            <div className="lg:col-span-5">
              <div className="relative h-56 sm:h-72 lg:h-full min-h-[230px] rounded-2xl overflow-hidden border border-white/15 shadow-lg bg-[#23402d]">
                <img
                  src={HERO_IMAGE}
                  alt={t.heroImageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#132218]/75 to-transparent"
                />
                <p className="absolute bottom-3 left-4 right-4 text-xs font-medium text-[#f5f0e6]/95">
                  {t.heroMethodsLine}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {/* Top Primary Section Tabs: Recept vs Camparens Bonustips */}
        <nav
          aria-label={t.tabRecipes}
          className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ddd2bc] pb-4"
        >
          <div className="inline-flex items-center gap-1.5 p-1.5 rounded-2xl bg-[#ebe3d3] border border-[#ddd2bc]">
            <button
              type="button"
              onClick={() => setActiveTab('recept')}
              aria-pressed={activeTab === 'recept'}
              className={`min-h-[44px] inline-flex items-center gap-2 rounded-xl px-4 sm:px-5 py-2 text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'recept'
                  ? 'bg-[#1b3022] text-[#fdfbf7] shadow-xs'
                  : 'text-[#3a493e] hover:text-[#1b3022]'
              }`}
            >
              <UtensilsCrossed className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.tabRecipes}</span>
              <span
                className={`text-xs tabular-nums ${
                  activeTab === 'recept' ? 'text-[#f59e0b]' : 'text-[#7b6f5b]'
                }`}
              >
                ({allRecipes.length})
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('bonustips')}
              aria-pressed={activeTab === 'bonustips'}
              className={`min-h-[44px] inline-flex items-center gap-2 rounded-xl px-4 sm:px-5 py-2 text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'bonustips'
                  ? 'bg-[#1b3022] text-[#fdfbf7] shadow-xs'
                  : 'text-[#3a493e] hover:text-[#1b3022]'
              }`}
            >
              <Lightbulb
                className={`w-4 h-4 shrink-0 ${
                  activeTab === 'bonustips' ? 'text-[#f59e0b]' : 'text-[#d97706]'
                }`}
                aria-hidden="true"
              />
              <span>{t.tabBonusTips}</span>
              <span
                className={`text-xs tabular-nums ${
                  activeTab === 'bonustips' ? 'text-[#f59e0b]' : 'text-[#7b6f5b]'
                }`}
              >
                ({BONUS_TIPS.length})
              </span>
            </button>
          </div>

          {/* Quick PDF Book & Shopping List Access from both tabs */}
          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={handlePrintRecipeBook}
              className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#fdfbf7] hover:bg-[#ebe3d3] active:scale-[0.99] text-[#1b3022] border border-[#d6cbb4] px-3.5 py-2.5 text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              <BookOpen className="w-4 h-4 text-[#2d5a3c] shrink-0" aria-hidden="true" />
              <span>
                {t.pdfBookBtn}
                {!isPlusUnlocked ? ' 👑' : ''}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setIsShoppingOpen(true)}
              className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#1b3022] hover:bg-[#2d5a3c] active:scale-[0.99] text-[#fdfbf7] px-4 py-2.5 text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBasket className="w-4 h-4 text-[#f59e0b] shrink-0" aria-hidden="true" />
              <span>{t.shoppingListBtn}</span>
              <span className="inline-flex items-center justify-center min-w-[22px] h-[22px] rounded-full bg-[#d97706] text-white text-xs font-bold px-1.5 tabular-nums">
                {uncheckedShoppingCount}
              </span>
            </button>
          </div>
        </nav>

        {activeTab === 'bonustips' ? (
          <BonusTipsView />
        ) : (
          <>
            {/* Controls Toolbar: Search + Global Portions */}
            <section
              aria-label={t.searchAriaLabel}
              className="rounded-2xl bg-[#fdfbf7] border border-[#e3d9c6] p-3.5 sm:p-4 shadow-xs flex flex-col lg:flex-row items-stretch lg:items-center gap-3"
            >
              {/* Search Input */}
              <div className="relative flex-1">
                <Search
                  className="w-4 h-4 text-[#7c7260] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  aria-label={t.searchAriaLabel}
                  className="w-full min-h-[46px] rounded-xl bg-[#f5f0e6]/70 focus:bg-white border border-[#ddd2bc] focus:border-[#2d5a3c] pl-10 pr-9 text-sm text-[#1f2922] placeholder:text-[#7c7260] focus:outline-none transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label={t.clearSearchAria}
                    className="absolute right-2 top-1/2 -translate-y-1/2 min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg text-[#7c7260] hover:text-[#1b3022] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Global Portion Selector */}
              <div className="flex items-center gap-2 rounded-xl bg-[#f5f0e6] border border-[#ddd2bc] px-3 py-1.5 min-h-[46px] justify-between sm:justify-start">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1b3022] whitespace-nowrap">
                  <Users className="w-4 h-4 text-[#2d5a3c]" aria-hidden="true" />
                  {t.portionsLabel}
                </span>
                <div className="flex items-center gap-1" role="group" aria-label={t.portionsLabel}>
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setServings(n)}
                      aria-pressed={servings === n}
                      className={`min-h-[32px] min-w-[30px] rounded-lg text-xs font-bold tabular-nums transition-colors cursor-pointer ${
                        servings === n
                          ? 'bg-[#2d5a3c] text-white'
                          : 'text-[#435247] hover:bg-[#e7decb]'
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {/* Method Filter Buttons */}
            <section aria-label={t.tabRecipes} className="space-y-3">
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap">
                {FILTER_KEYS.map((key) => {
                  const isActive = activeFilter === key;
                  const count = getFilterCount(key);
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setActiveFilter(key)}
                      aria-pressed={isActive}
                      className={`min-h-[42px] inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer border ${
                        isActive
                          ? 'bg-[#2d5a3c] text-white border-[#2d5a3c] shadow-xs'
                          : 'bg-[#fdfbf7] hover:bg-[#ebe3d3] text-[#1f2922] border-[#ddd2bc]'
                      }`}
                    >
                      <span>{t.filters[key]}</span>
                      <span
                        className={`text-[11px] tabular-nums ${
                          isActive ? 'text-[#d3eadb]' : 'text-[#7c7260]'
                        }`}
                      >
                        ({count})
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Quiet result summary line */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-[#5c5342]">
                <p className="tabular-nums">
                  {t.showingRecipesPrefix}{' '}
                  <strong className="text-[#1b3022]">{filteredRecipes.length}</strong>{' '}
                  {t.showingRecipesMiddle}{' '}
                  <strong className="text-[#1b3022]">
                    {servings} {t.portionsShort}
                  </strong>
                </p>
                {(activeFilter !== 'alla' || searchQuery) && (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveFilter('alla');
                      setSearchQuery('');
                    }}
                    className="font-semibold text-[#2d5a3c] hover:text-[#1b3022] underline underline-offset-2 cursor-pointer"
                  >
                    {t.showAllRecipes}
                  </button>
                )}
              </div>
            </section>

            {/* Recipes Grid */}
            {filteredRecipes.length === 0 ? (
              <div className="rounded-2xl bg-[#fdfbf7] border border-[#e3d9c6] p-10 text-center space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-[#f5f0e6] flex items-center justify-center mx-auto text-2xl">
                  {activeFilter === 'favoriter' ? '❤️' : '🍳'}
                </div>
                <div className="space-y-1">
                  <h2 className="font-display text-xl font-bold text-[#1b3022]">
                    {activeFilter === 'favoriter' ? t.emptyFavTitle : t.emptyFilterTitle}
                  </h2>
                  <p className="text-sm text-[#58655b] max-w-md mx-auto">
                    {activeFilter === 'favoriter' ? t.emptyFavDesc : t.emptyFilterDesc}
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveFilter('alla');
                      setSearchQuery('');
                    }}
                    className="min-h-[44px] rounded-xl bg-[#2d5a3c] hover:bg-[#23472f] text-white px-5 py-2.5 text-sm font-semibold transition-colors cursor-pointer"
                  >
                    {t.showAllCount(allRecipes.length)}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRequestCustomRecipe(null)}
                    className="min-h-[44px] rounded-xl bg-[#ebe3d3] hover:bg-[#dfd4be] text-[#1b3022] px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer"
                  >
                    {t.addCustomBtnShort}
                    {!isPlusUnlocked ? ' 👑' : ''}
                  </button>
                </div>
              </div>
            ) : (
              <section
                aria-label={t.tabRecipes}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
              >
                {filteredRecipes.map((recipe) => (
                  <RecipeCard
                    key={recipe.id}
                    recipe={recipe}
                    servings={servings}
                    isFavorite={favorites.includes(recipe.id)}
                    isLocked={!isPlusUnlocked && !isRecipeFree(recipe)}
                    onToggleFavorite={toggleFavorite}
                    onOpenRecipe={handleOpenRecipe}
                    onAddToShoppingList={handleAddToShoppingList}
                  />
                ))}
              </section>
            )}
          </>
        )}
      </main>

      {/* Subtle Toast Confirmation */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 sm:bottom-6 left-1/2 -translate-x-1/2 z-40 max-w-[92vw] rounded-xl bg-[#1b3022] text-[#fdfbf7] border border-white/15 px-4 py-2.5 text-xs sm:text-sm font-medium shadow-xl flex items-center gap-3"
        >
          <span>{toastMessage}</span>
          {toastHasShoppingLink && (
            <button
              type="button"
              onClick={() => {
                setToastMessage(null);
                setIsShoppingOpen(true);
              }}
              className="text-[#f59e0b] hover:text-[#fbbf24] font-bold whitespace-nowrap underline underline-offset-2 cursor-pointer"
            >
              {t.toastViewList}
            </button>
          )}
        </div>
      )}

      {/* Mobile Thumb-Zone Floating Shopping Button when list has items */}
      {uncheckedShoppingCount > 0 && !isShoppingOpen && (
        <button
          type="button"
          onClick={() => setIsShoppingOpen(true)}
          className="sm:hidden fixed bottom-4 right-4 z-30 min-h-[50px] inline-flex items-center gap-2 rounded-2xl bg-[#1b3022] text-[#fdfbf7] border border-[#d97706]/50 px-4 py-3 text-sm font-bold shadow-xl active:scale-95 transition-transform cursor-pointer"
        >
          <ShoppingBasket className="w-5 h-5 text-[#f59e0b]" aria-hidden="true" />
          <span>{t.shoppingListBtn}</span>
          <span className="inline-flex items-center justify-center min-w-[22px] h-[22px] rounded-full bg-[#d97706] text-white text-xs font-bold px-1.5 tabular-nums">
            {uncheckedShoppingCount}
          </span>
        </button>
      )}

      {/* Warm Discreet Footer */}
      <footer className="mt-12 border-t border-[#e3d9c6] bg-[#efe8da] text-[#4a564d]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="space-y-1.5">
            <p className="font-display font-bold text-sm text-[#1b3022]">{t.footerBrand}</p>
            <p className="text-xs text-[#645a48]">{t.footerSub}</p>
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1 pt-0.5 text-xs text-[#5c5342]">
              <button
                type="button"
                onClick={() => setLegalModalTab('terms')}
                className="underline underline-offset-2 hover:text-[#1b3022] transition-colors cursor-pointer py-1"
              >
                {legal.footerTermsLink}
              </button>
              <span aria-hidden="true" className="text-[#b8ab95]">
                ·
              </span>
              <button
                type="button"
                onClick={() => setLegalModalTab('privacy')}
                className="underline underline-offset-2 hover:text-[#1b3022] transition-colors cursor-pointer py-1"
              >
                {legal.footerPrivacyLink}
              </button>
            </div>
          </div>

          <a
            href={buildCrazyCamperUrl('https://app.crazycamper.org', lang)}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-[#fdfbf7] hover:bg-white border border-[#d6cbb4] hover:border-[#2d5a3c] px-4 py-2 text-xs sm:text-sm font-semibold text-[#1b3022] hover:text-[#2d5a3c] transition-colors shadow-2xs shrink-0"
          >
            <span>{t.footerCampsiteLink}</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-60 hidden sm:inline" aria-hidden="true" />
          </a>
        </div>
      </footer>

      {/* Modals & Drawers */}
      <AppsModal open={isAppsModalOpen} onClose={() => setIsAppsModalOpen(false)} />

      <InstallModal
        open={isInstallModalOpen}
        onClose={() => setIsInstallModalOpen(false)}
        canNativeInstall={canNativeInstall}
        isIOS={isIOS}
        onTriggerNativeInstall={install}
      />

      <PlusUpgradeModal
        open={plusModalOpen}
        isPlusUnlocked={isPlusUnlocked}
        contextRecipe={plusContextRecipe}
        contextReason={plusContextReason}
        onClose={() => {
          setPlusModalOpen(false);
          setPlusContextRecipeId(null);
          setPlusContextReasonKey(null);
        }}
        onUnlockPlus={handleUnlockPlus}
        onPrintBook={handlePrintRecipeBook}
        onOpenCustomRecipe={() => handleRequestCustomRecipe(null)}
        onOpenLegal={(tab) => setLegalModalTab(tab)}
      />

      <LegalModal
        open={legalModalTab !== null}
        activeTab={legalModalTab ?? 'terms'}
        onChangeTab={(tab) => setLegalModalTab(tab)}
        onClose={() => setLegalModalTab(null)}
      />

      <AuthModal
        open={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />

      <RecipeDetailModal
        recipe={selectedRecipe}
        servings={servings}
        onChangeServings={setServings}
        isFavorite={selectedRecipe ? favorites.includes(selectedRecipe.id) : false}
        onToggleFavorite={toggleFavorite}
        onAddToShoppingList={handleAddToShoppingList}
        onClose={() => setSelectedRecipeId(null)}
        onEditCustom={(recipe) => {
          setSelectedRecipeId(null);
          handleRequestCustomRecipe(recipe);
        }}
        onDeleteCustom={handleDeleteCustomRecipe}
      />

      <ShoppingListDrawer
        open={isShoppingOpen}
        items={shoppingList}
        onClose={() => setIsShoppingOpen(false)}
        onToggleItem={handleToggleShoppingItem}
        onRemoveItem={handleRemoveShoppingItem}
        onAddManualItem={handleAddManualShoppingItem}
        onClearChecked={handleClearCheckedShopping}
        onClearAll={handleClearAllShopping}
      />

      <CustomRecipeModal
        open={isCustomModalOpen}
        editingRecipe={editingCustomRecipe}
        onClose={() => {
          setIsCustomModalOpen(false);
          setEditingCustomRecipe(null);
        }}
        onSave={handleSaveCustomRecipe}
      />

      <RandomizerModal
        open={isRandomizerOpen}
        pool={filteredRecipes}
        isPlusUnlocked={isPlusUnlocked}
        onClose={() => setIsRandomizerOpen(false)}
        onSelectRecipe={handleOpenRecipe}
      />
      </div>

      {isPlusUnlocked && (
        <PrintableRecipeBook recipes={allRecipes} servings={servings} />
      )}
    </>
  );
}
