import {FilterKey, RecipeCategory} from '../types';
import {LangCode} from './types';

export interface UIStrings {
  // Brand & Header
  appName: string;
  byCrazyCamper: string;
  freeRecipesBadge: string;
  plusActiveBadge: string;
  unlockAllButton: string;
  installAppButton: string;
  moreAppsButton: string;
  languageLabel: string;
  offlineBanner: string;

  // Hero
  heroMethodsLine: string;
  heroTitle: string;
  heroSubtitle: string;
  heroRandomizerBtn: string;
  heroAddCustomBtn: string;
  heroImageAlt: string;

  // Main Tabs & Toolbar
  tabRecipes: string;
  tabBonusTips: string;
  pdfBookBtn: string;
  shoppingListBtn: string;
  searchPlaceholder: string;
  searchAriaLabel: string;
  clearSearchAria: string;
  portionsLabel: string;
  portionsShort: string;
  portionSingular: string;
  portionPlural: string;
  showingRecipesPrefix: string;
  showingRecipesMiddle: string;
  showAllRecipes: string;
  showAllCount: (count: number) => string;

  // Filters & Categories
  filters: Record<FilterKey, string>;
  categories: Record<RecipeCategory, string>;

  // Empty States
  emptyFavTitle: string;
  emptyFavDesc: string;
  emptyFilterTitle: string;
  emptyFilterDesc: string;
  addCustomBtnShort: string;

  // Recipe Card & Detail
  ingredientsCount: (n: number) => string;
  customRecipeTag: string;
  plusBadge: string;
  unlockWithPlusBtn: string;
  addToShoppingListBtn: string;
  addedToListShort: string;
  viewRecipeBtn: string;
  favAddAria: (title: string) => string;
  favRemoveAria: (title: string) => string;
  editBtn: string;
  deleteBtn: string;
  confirmDeleteBtn: string;
  closeBtn: string;
  portionsHeading: string;
  portionsSubheading: string;
  decreasePortionsAria: string;
  increasePortionsAria: string;
  ingredientsHeading: string;
  stepsHeading: string;
  campTipHeading: string;
  addedToShoppingToastBtn: string;
  addRecipeToShoppingBtn: (servings: number) => string;

  // Shopping List Drawer
  shoppingTitle: string;
  shoppingEmptySubtitle: string;
  shoppingProgress: (left: number, done: number) => string;
  shoppingInputPlaceholder: string;
  shoppingInputAria: string;
  shoppingAddBtnAria: string;
  shoppingEmptyHeading: string;
  shoppingEmptyHint: string;
  shoppingCopyBtn: string;
  shoppingCopiedBtn: string;
  shoppingClearChecked: (n: number) => string;
  shoppingClearAll: string;
  shoppingRemoveAria: (name: string) => string;
  shoppingOwnItemSource: string;
  shoppingClipboardTitle: string;
  shoppingClipboardChecked: string;
  shoppingGroups: Record<string, string>;

  // Randomizer Modal
  randomizerTitle: string;
  randomizerEmpty: string;
  randomizerOk: string;
  randomizerOpenRecipe: string;
  randomizerUnlockRecipe: string;
  randomizerSpinAgain: string;
  randomizerPoolHint: (n: number) => string;

  // Bonus Tips View
  bonusTipsKicker: string;
  bonusTipsHeading: string;
  bonusTipsSubtitle: string;
  bonusTipNumber: (num: string, method: string) => string;

  // Custom Recipe Modal
  customModalNewTitle: string;
  customModalEditTitle: string;
  customModalSubtitle: string;
  customErrTitle: string;
  customErrIngredients: string;
  customErrSteps: string;
  customFieldTitle: string;
  customPlaceholderTitle: string;
  customFieldSummary: string;
  customPlaceholderSummary: string;
  customDefaultSummary: string;
  customFieldMethods: string;
  customFieldTime: string;
  customFieldServings: string;
  customFieldIngredients: (n: number) => string;
  customAddRow: string;
  customPlaceholderAmount: string;
  customPlaceholderUnit: string;
  customPlaceholderIng: string;
  customFieldSteps: string;
  customPlaceholderSteps: string;
  customFieldTip: string;
  customPlaceholderTip: string;
  customCancel: string;
  customSaveNew: string;
  customSaveEdit: string;

  // Install Modal
  installTitle: string;
  installIntro: string;
  installNativeBtn: string;
  installIosHeading: string;
  installIosStep1Prefix: string;
  installIosStep1Bold: string;
  installIosStep1Suffix: string;
  installIosStep2Prefix: string;
  installIosStep2Bold1: string;
  installIosStep2Mid: string;
  installIosStep2Bold2: string;
  installAndroidHeading: string;
  installAndroidBody: string;

  // Apps Modal
  appsTitle: string;
  appsSubtitle: string;
  appsYouAreHere: string;
  priceTag100Free: string;
  priceTagFreePlus: string;

  // Plus Upgrade Modal
  plusPriceDisplay: string;
  plusKickerActive: string;
  plusKickerFree: string;
  plusTitleActive: string;
  plusTitleFree: string;
  plusActiveHeading: string;
  plusActiveBody: string;
  plusPrintBookBtn: string;
  plusContextKicker: (timeLabel: string) => string;
  plusContextHint: string;
  plusBenefitsHeading: string;
  plusBenefit1Strong: string;
  plusBenefit1Rest: string;
  plusBenefit2Strong: string;
  plusBenefit2Rest: string;
  plusBenefit3Strong: string;
  plusBenefit3Rest: string;
  plusBenefit4Strong: string;
  plusBenefit4Before: string;
  plusBenefit4Highlight: string;
  plusBenefit4After: string;
  plusBenefit4Note: string;
  plusCtaBtn: string;
  plusStripeMissingNotice: string;
  plusTrustNote: string;
  plusHaveVipCode: string;
  plusVipPlaceholder: string;
  plusVipActivateBtn: string;
  plusVipNotConfigured: string;
  plusVipEmpty: string;
  plusVipInvalid: string;
  plusReasonCustomRecipe: string;
  plusReasonPdfBook: string;
  plusAllAccessText: string;
  plusAllAccessBtn: string;
  plusGoogleHeading: string;
  plusGoogleSignInBtn: string;
  plusGoogleSigningIn: string;
  plusGoogleChecking: string;
  plusGoogleSignedInAs: (email: string) => string;
  plusGoogleNoPlusFound: string;
  plusGoogleActiveViaAccount: string;
  plusGoogleSignOutBtn: string;
  plusGoogleAuthError: string;
  headerSignInBtn: string;
  authModalTitle: string;
  authModalSubtitle: string;
  authOrDivider: string;
  authTabSignIn: string;
  authTabSignUp: string;
  authEmailLabel: string;
  authEmailPlaceholder: string;
  authPasswordLabel: string;
  authPasswordPlaceholder: string;
  authShowPassword: string;
  authHidePassword: string;
  authForgotPassword: string;
  authResetSent: (email: string) => string;
  authSubmitSignIn: string;
  authSubmitSignUp: string;
  authSubmitting: string;
  authErrInvalidEmail: string;
  authErrInvalidCredentials: string;
  authErrEmailInUse: string;
  authErrWeakPassword: string;
  authErrTooManyRequests: string;
  authErrNetwork: string;
  authErrOperationNotAllowed: string;
  authErrMissingEmail: string;
  authErrMissingPassword: string;

  // Toasts
  toastStripeUnlocked: string;
  toastVipUnlocked: string;
  toastFirebasePlusUnlocked: string;
  toastAddedIngredients: (title: string, servings: number) => string;
  toastViewList: string;
  toastSavedCustom: (title: string) => string;
  toastDeletedCustom: string;

  // Footer
  footerBrand: string;
  footerSub: string;
  footerCampsiteLink: string;

  // Printable Book
  printKicker: string;
  printTitle: string;
  printSubtitle: (recipeCount: number, servings: number, tipCount: number) => string;
  printRecipeNum: (n: number) => string;

  // Misc
  minUnit: string;
}

export const UI_STRINGS: Record<LangCode, UIStrings> = {
  sv: {
    appName: 'Campingköket',
    byCrazyCamper: 'av Crazy Camper',
    freeRecipesBadge: '8 recept gratis',
    plusActiveBadge: '✓ Plus Aktivt',
    unlockAllButton: '👑 Lås upp alla 44 recept (49 kr)',
    installAppButton: '📲 Ladda ner appen',
    moreAppsButton: '🎪 Crazy Camper – Fler appar & spel',
    languageLabel: 'Språk',
    offlineBanner: 'Offline-läge — alla recept, bonustips och din inköpslista fungerar utan täckning.',

    heroMethodsLine: 'Öppen eld · Grill · Gasolspis · Ugn / Omnia · Stormkök · Kallt',
    heroTitle: 'Godare mat på vägen, över glöd och på stormkök.',
    heroSubtitle:
      'Utvalda campingrecept för husbil, plåtis, husvagn, tält och vandring — med skalbara portioner (1–6 port), smart inköpslista och praktiska bonustips för utelivet.',
    heroRandomizerBtn: '🎲 Vad ska vi äta ikväll? (Slumpa recept)',
    heroAddCustomBtn: '➕ Lägg till eget campingrecept',
    heroImageAlt: 'Uppdukat campingbord utanför husbil vid en svensk sjö i kvällssol',

    tabRecipes: '🍳 Recept',
    tabBonusTips: '💡 Camparens Bonustips',
    pdfBookBtn: '📖 Receptbok (PDF)',
    shoppingListBtn: 'Inköpslista',
    searchPlaceholder: 'Sök recept eller ingrediens (t.ex. folie, fisk, bananer, chili, ägg)...',
    searchAriaLabel: 'Sök campingrecept',
    clearSearchAria: 'Rensa sökning',
    portionsLabel: 'Portioner:',
    portionsShort: 'port',
    portionSingular: 'portion',
    portionPlural: 'portioner',
    showingRecipesPrefix: 'Visar',
    showingRecipesMiddle: 'recept · Alla ingredienser skalas automatiskt för',
    showAllRecipes: 'Visa alla recept',
    showAllCount: (c) => `Visa alla ${c} recept`,

    filters: {
      alla: 'Alla',
      eld: '🔥 Öppen eld & Glöd',
      grill: '🥩 Grill',
      gasol: '🍳 Gasolspis & Stekpanna',
      ugn: '🥘 Ugn / Omnia',
      vandring: '🎒 Vandring & Stormkök',
      ingenspis: '🥗 Ingen spis / Kallt',
      dessert: '🍰 Dessert & Snacks',
      favoriter: '❤️ Mina favoriter',
    },
    categories: {
      eld: 'Öppen eld & Glöd',
      grill: 'Grill',
      gasol: 'Gasolspis & Stekpanna',
      ugn: 'Ugn / Omnia',
      vandring: 'Vandring & Stormkök',
      ingenspis: 'Ingen spis / Kallt',
      dessert: 'Dessert & Snacks',
    },

    emptyFavTitle: 'Du har inga sparade favoriter ännu',
    emptyFavDesc: 'Tryck på hjärtat på dina favoriträtter så samlas de här för snabb åtkomst på resan.',
    emptyFilterTitle: 'Inga recept matchade din filtrering',
    emptyFilterDesc: 'Prova ett annat filter, rensa sökfältet eller lägg in ditt eget campingrecept.',
    addCustomBtnShort: '➕ Lägg till eget recept',

    ingredientsCount: (n) => `${n} ingredienser`,
    customRecipeTag: 'Eget recept',
    plusBadge: '👑 Plus',
    unlockWithPlusBtn: '👑 Lås upp med Plus',
    addToShoppingListBtn: '🛒 Lägg i inköpslistan',
    addedToListShort: 'Tillagt i listan',
    viewRecipeBtn: 'Visa recept',
    favAddAria: (t) => `Spara ${t} som favorit`,
    favRemoveAria: (t) => `Ta bort ${t} från favoriter`,
    editBtn: 'Redigera',
    deleteBtn: 'Ta bort',
    confirmDeleteBtn: 'Bekräfta radering',
    closeBtn: 'Stäng',
    portionsHeading: 'Antal portioner',
    portionsSubheading: 'Ingredienserna räknas om automatiskt (1–6 port)',
    decreasePortionsAria: 'Minska portioner',
    increasePortionsAria: 'Öka portioner',
    ingredientsHeading: 'Ingredienser',
    stepsHeading: 'Gör så här',
    campTipHeading: 'Crazy Campers husbilstips',
    addedToShoppingToastBtn: 'Tillagt i inköpslistan!',
    addRecipeToShoppingBtn: (s) => `🛒 Lägg ingredienser i inköpslistan (${s} port)`,

    shoppingTitle: 'Inköpslista',
    shoppingEmptySubtitle: 'Redo för nästa stopp i matbutiken',
    shoppingProgress: (l, d) => `${l} kvar att handla · ${d} avbockade`,
    shoppingInputPlaceholder: 'Lägg till egen vara (t.ex. Kaffe, Grillkol)...',
    shoppingInputAria: 'Lägg till egen vara i inköpslistan',
    shoppingAddBtnAria: 'Lägg till vara',
    shoppingEmptyHeading: 'Inköpslistan är tom',
    shoppingEmptyHint: 'Tryck på "🛒 Lägg i inköpslistan" på valfritt recept så slås ingredienserna ihop automatiskt här.',
    shoppingCopyBtn: '📋 Kopiera inköpslista',
    shoppingCopiedBtn: 'Kopierad! Klistra in i SMS eller Anteckningar',
    shoppingClearChecked: (n) => `Rensa avbockade (${n})`,
    shoppingClearAll: 'Töm listan',
    shoppingRemoveAria: (name) => `Ta bort ${name}`,
    shoppingOwnItemSource: 'Egen vara',
    shoppingClipboardTitle: '🛒 Inköpslista – Crazy Camper: Campingköket',
    shoppingClipboardChecked: 'Avbockat:',
    shoppingGroups: {
      'Grönsaker & frukt': 'Grönsaker & frukt',
      'Kyl & mejeri': 'Kyl & mejeri',
      'Kött, fisk & vego': 'Kött, fisk & vego',
      'Bröd & övrigt': 'Bröd & övrigt',
      'Skafferi & kryddor': 'Skafferi & kryddor',
    },

    randomizerTitle: 'Ikväll äter vi...',
    randomizerEmpty: 'Inga recept matchar dina valda filter just nu. Byt filter eller välj "Alla" för att slumpa!',
    randomizerOk: 'Okej',
    randomizerOpenRecipe: 'Öppna receptet',
    randomizerUnlockRecipe: '👑 Lås upp receptet',
    randomizerSpinAgain: 'Slumpa igen',
    randomizerPoolHint: (n) => `Slumpar bland ${n} recept utifrån dina valda filter`,

    bonusTipsKicker: '10 smarta knep för utelivet',
    bonusTipsHeading: '💡 Camparens Bonustips',
    bonusTipsSubtitle:
      'Enkla, beprövade matknep över öppen eld, kolbädd, gasol och på vandringsturen — helt utan krånglig utrustning och med minimal disk.',
    bonusTipNumber: (num, method) => `Tips ${num} · ${method}`,

    customModalNewTitle: '➕ Lägg till eget campingrecept',
    customModalEditTitle: 'Redigera eget recept',
    customModalSubtitle: 'Sparas lokalt på din enhet och funkar med portionsomräknaren & inköpslistan.',
    customErrTitle: 'Ange ett namn på receptet.',
    customErrIngredients: 'Lägg till minst en ingrediens.',
    customErrSteps: 'Skriv minst ett steg under Gör så här.',
    customFieldTitle: 'Receptnamn *',
    customPlaceholderTitle: 'T.ex. Farmors kolbullar över öppen eld',
    customFieldSummary: 'Kort beskrivning',
    customPlaceholderSummary: 'Varför är denna rätt en favorit på campingresan?',
    customDefaultSummary: 'Eget familjerecept sparat i Crazy Camper: Campingköket.',
    customFieldMethods: 'Tillagningsmetod (välj en eller flera)',
    customFieldTime: 'Tid (minuter)',
    customFieldServings: 'Portioner (1–6)',
    customFieldIngredients: (n) => `Ingredienser (för ${n} port) *`,
    customAddRow: 'Lägg till rad',
    customPlaceholderAmount: 'Mängd',
    customPlaceholderUnit: 'Enhet',
    customPlaceholderIng: 'T.ex. Köttfärs, Lök, Potatis...',
    customFieldSteps: 'Gör så här (skriv ett steg per rad) *',
    customPlaceholderSteps: 'Bryn köttet i pannan.\nTillsätt grönsaker och vätska.\nSjud under lock tills allt är mjukt.',
    customFieldTip: 'Campingtips (valfritt)',
    customPlaceholderTip: 'T.ex. Förbered kryddblandningen hemma i en liten burk.',
    customCancel: 'Avbryt',
    customSaveNew: 'Spara campingrecept',
    customSaveEdit: 'Spara ändringar',

    installTitle: 'Installera Campingköket',
    installIntro:
      'Lägg till Campingköket på hemskärmen så öppnas den som en riktig app och fungerar helt offline ute på ställplatsen — även utan mobiltäckning.',
    installNativeBtn: 'Installera appen direkt',
    installIosHeading: 'iPhone & iPad (Safari) – 2 enkla steg:',
    installIosStep1Prefix: 'Tryck på',
    installIosStep1Bold: 'Dela-knappen',
    installIosStep1Suffix: 'längst ned i Safari.',
    installIosStep2Prefix: 'Scrolla ned och välj',
    installIosStep2Bold1: 'Lägg till på hemskärmen',
    installIosStep2Mid: 'och tryck',
    installIosStep2Bold2: 'Lägg till',
    installAndroidHeading: 'Android (Chrome) & dator:',
    installAndroidBody:
      'Öppna webbläsarens meny (⋮ uppe till höger) och välj Installera app eller Lägg till på startskärmen.',

    appsTitle: '🎪 Crazy Camper-familjen – Appar & spel',
    appsSubtitle: 'Smarta verktyg och spel för husbil, plåtis, husvagn & tält.',
    appsYouAreHere: 'Du är här',
    priceTag100Free: '100 % Gratis',
    priceTagFreePlus: 'Gratis + Tillval',

    plusPriceDisplay: '49 kr',
    plusKickerActive: 'Plus Aktivt',
    plusKickerFree: 'Engångsköp · Inga abonnemang',
    plusTitleActive: '✓ Campingköket Plus är aktivt',
    plusTitleFree: '👑 Campingköket Plus – 49 kr',
    plusActiveHeading: 'Du har full tillgång till hela Campingköket!',
    plusActiveBody: 'Alla 44 campingrecept, utskriftsvänlig PDF-receptbok och egna familjerecept är upplåsta på den här enheten.',
    plusPrintBookBtn: '📖 Spara Receptbok (PDF)',
    plusContextKicker: (t) => `Plus-recept · ${t}`,
    plusContextHint: 'Lås upp ingredienser, steg-för-steg & inköpslista.',
    plusBenefitsHeading: 'Det här får du med Campingköket Plus',
    plusBenefit1Strong: 'Alla 44 campingrecept upplåsta för alltid',
    plusBenefit1Rest: '(engångsköp – inga abonnemang).',
    plusBenefit2Strong: 'Utskriftsvänlig Receptbok (Spara som PDF)',
    plusBenefit2Rest: 'för att ta med offline i husbilen eller husvagnen.',
    plusBenefit3Strong: 'Spara egna familjerecept',
    plusBenefit3Rest: 'direkt i appen.',
    plusBenefit4Strong: 'Bonus på köpet:',
    plusBenefit4Before: 'Du får en personlig värdekod direkt i ditt kvitto efter köpet som ger',
    plusBenefit4Highlight: '1 månad gratis Campsite Swe Pro',
    plusBenefit4After: 'på app.crazycamper.org!',
    plusBenefit4Note: '(Gäller vid start av nytt Campsite Swe Pro-abonnemang)',
    plusCtaBtn: 'Lås upp Campingköket Plus – 49 kr',
    plusStripeMissingNotice:
      'Betallänken till Stripe öppnas i ett nytt fönster.',
    plusTrustNote: 'Engångsbetalning via Stripe · Låses upp direkt efter betalning',
    plusHaveVipCode: 'Har du en värdekod?',
    plusVipPlaceholder: 'Ange din värdekod',
    plusVipActivateBtn: 'Aktivera',
    plusVipNotConfigured: 'Värdekoder är inte aktiverade i denna miljö ännu.',
    plusVipEmpty: 'Skriv in din värdekod först.',
    plusVipInvalid: 'Ogiltig värdekod. Kontrollera stavningen och försök igen.',
    plusReasonCustomRecipe: '➕ Att spara egna familjerecept direkt i appen ingår i Campingköket Plus (49 kr engångsköp).',
    plusReasonPdfBook: '📖 Utskriftsvänlig Receptbok (Spara som PDF) för husbilen & husvagnen ingår i Campingköket Plus (49 kr engångsköp).',
    plusAllAccessText:
      'Vill du låsa upp alla appar och spel i Crazy Camper-familjen? Ta del av vårt fördelaktiga paketpris med All-Access Plus och spara upp till 65 %!',
    plusAllAccessBtn: 'Se paketpris på crazycamper.org ↗',
    plusGoogleHeading: 'Har du redan Crazy Camper All-Access Plus eller Campsite Swe Plus?',
    plusGoogleSignInBtn: 'Fortsätt med Google',
    plusGoogleSigningIn: 'Loggar in...',
    plusGoogleChecking: 'Kontrollerar Plus-status...',
    plusGoogleSignedInAs: (email: string) => `Inloggad som ${email}`,
    plusGoogleNoPlusFound: 'Inget aktivt Plus-medlemskap hittades på detta konto ännu.',
    plusGoogleActiveViaAccount: 'Upplåst automatiskt via ditt Crazy Camper-konto',
    plusGoogleSignOutBtn: 'Logga ut',
    plusGoogleAuthError: 'Det gick inte att logga in just nu. Försök igen.',
    headerSignInBtn: 'Logga in',
    authModalTitle: 'Logga in på Crazy Camper',
    authModalSubtitle: 'Logga in eller skapa konto med Google eller e-post för att synka ditt Plus-medlemskap.',
    authOrDivider: 'eller',
    authTabSignIn: 'Logga in',
    authTabSignUp: 'Skapa konto',
    authEmailLabel: 'E-postadress',
    authEmailPlaceholder: 'namn@exempel.se',
    authPasswordLabel: 'Lösenord',
    authPasswordPlaceholder: 'Minst 6 tecken',
    authShowPassword: 'Visa lösenord',
    authHidePassword: 'Dölj lösenord',
    authForgotPassword: 'Glömt lösenord?',
    authResetSent: (email: string) =>
      `Om ett konto finns för ${email} har vi skickat en återställningslänk dit. Kolla även skräpposten.`,
    authSubmitSignIn: 'Logga in',
    authSubmitSignUp: 'Skapa konto',
    authSubmitting: 'Vänta...',
    authErrInvalidEmail: 'Ange en giltig e-postadress.',
    authErrInvalidCredentials: 'Fel e-postadress eller lösenord. Kontrollera uppgifterna och försök igen.',
    authErrEmailInUse: 'Det finns redan ett konto med den e-postadressen. Prova att logga in istället.',
    authErrWeakPassword: 'Lösenordet måste vara minst 6 tecken långt.',
    authErrTooManyRequests: 'För många försök på kort tid. Vänta en stund och försök igen.',
    authErrNetwork: 'Kunde inte nå inloggningen just nu. Kontrollera internetanslutningen.',
    authErrOperationNotAllowed: 'E-postinloggning är inte aktiverad i Firebase ännu.',
    authErrMissingEmail: 'Fyll i din e-postadress först.',
    authErrMissingPassword: 'Fyll i ditt lösenord först.',

    toastStripeUnlocked: '🎉 Tack för ditt köp! Campingköket Plus är nu aktivt — alla 44 recept är upplåsta.',
    toastVipUnlocked: '👑 Värdekod aktiverad! Campingköket Plus är nu upplåst med alla 44 recept.',
    toastFirebasePlusUnlocked: '👑 Välkommen! Campingköket Plus har låsts upp automatiskt via ditt Crazy Camper-konto.',
    toastAddedIngredients: (title, s) => `Lade till ingredienser från "${title}" (${s} port)`,
    toastViewList: 'Visa lista',
    toastSavedCustom: (title) => `Sparade "${title}" i dina campingrecept!`,
    toastDeletedCustom: 'Ditt egna recept togs bort.',

    footerBrand: '🍳 Crazy Camper: Campingköket',
    footerSub: 'Receptsamling & måltidsplanerare för husbil, plåtis, husvagn & tält — 8 recept gratis + Campingköket Plus.',
    footerCampsiteLink: 'Hitta nästa ställplats på Campsite Swe ↗',

    printKicker: 'Crazy Camper · Offline Receptbok',
    printTitle: '🍳 Campingköket — Komplett Receptsamling',
    printSubtitle: (rc, s, tc) =>
      `${rc} campingrecept anpassade för ${s} portioner + ${tc} praktiska bonustips för husbil, plåtis, husvagn, tält och vandring.`,
    printRecipeNum: (n) => `Recept ${n}`,

    minUnit: 'min',
  },

  en: {
    appName: 'Camping Kitchen',
    byCrazyCamper: 'by Crazy Camper',
    freeRecipesBadge: '8 free recipes',
    plusActiveBadge: '✓ Plus Active',
    unlockAllButton: '👑 Unlock all 44 recipes (~€4.99)',
    installAppButton: '📲 Install app',
    moreAppsButton: '🎪 Crazy Camper – More apps & games',
    languageLabel: 'Language',
    offlineBanner: 'Offline mode — all recipes, bonus tips, and your shopping list work without signal.',

    heroMethodsLine: 'Open Fire · Grill · Gas Stove · Oven / Omnia · Camp Stove · No-Cook',
    heroTitle: 'Better camp meals on the road, over glowing coals, and on camp stoves.',
    heroSubtitle:
      'Hand-picked camping recipes for motorhomes, campervans, caravans, tents, and hikes — with automatic portion scaling (1–6 servings), a smart shopping list, and practical outdoor tips.',
    heroRandomizerBtn: '🎲 What should we cook tonight? (Surprise me)',
    heroAddCustomBtn: '➕ Add your own camping recipe',
    heroImageAlt: 'Outdoor camping table set with dinner beside a campervan by a Swedish lake at sunset',

    tabRecipes: '🍳 Recipes',
    tabBonusTips: '💡 Camper Bonus Tips',
    pdfBookBtn: '📖 Recipe Book (PDF)',
    shoppingListBtn: 'Shopping List',
    searchPlaceholder: 'Search recipes or ingredients (e.g. foil, fish, bananas, chili, egg)...',
    searchAriaLabel: 'Search camping recipes',
    clearSearchAria: 'Clear search',
    portionsLabel: 'Servings:',
    portionsShort: 'serv.',
    portionSingular: 'serving',
    portionPlural: 'servings',
    showingRecipesPrefix: 'Showing',
    showingRecipesMiddle: 'recipes · All ingredients scale automatically for',
    showAllRecipes: 'Show all recipes',
    showAllCount: (c) => `Show all ${c} recipes`,

    filters: {
      alla: 'All',
      eld: '🔥 Open Fire & Coals',
      grill: '🥩 Grill',
      gasol: '🍳 Gas Stove & Skillet',
      ugn: '🥘 Oven / Omnia',
      vandring: '🎒 Hiking & Camp Stove',
      ingenspis: '🥗 No-Cook / Cold',
      dessert: '🍰 Dessert & Snacks',
      favoriter: '❤️ My Favorites',
    },
    categories: {
      eld: 'Open Fire & Coals',
      grill: 'Grill',
      gasol: 'Gas Stove & Skillet',
      ugn: 'Oven / Omnia',
      vandring: 'Hiking & Camp Stove',
      ingenspis: 'No-Cook / Cold',
      dessert: 'Dessert & Snacks',
    },

    emptyFavTitle: 'No saved favorites yet',
    emptyFavDesc: 'Tap the heart on your favorite dishes to keep them handy on your trip.',
    emptyFilterTitle: 'No recipes matched your filter',
    emptyFilterDesc: 'Try another filter, clear your search, or add your own camping recipe.',
    addCustomBtnShort: '➕ Add your own recipe',

    ingredientsCount: (n) => `${n} ingredients`,
    customRecipeTag: 'My recipe',
    plusBadge: '👑 Plus',
    unlockWithPlusBtn: '👑 Unlock with Plus',
    addToShoppingListBtn: '🛒 Add to shopping list',
    addedToListShort: 'Added to list',
    viewRecipeBtn: 'View recipe',
    favAddAria: (t) => `Save ${t} as favorite`,
    favRemoveAria: (t) => `Remove ${t} from favorites`,
    editBtn: 'Edit',
    deleteBtn: 'Delete',
    confirmDeleteBtn: 'Confirm delete',
    closeBtn: 'Close',
    portionsHeading: 'Number of servings',
    portionsSubheading: 'Ingredients scale automatically (1–6 servings)',
    decreasePortionsAria: 'Decrease servings',
    increasePortionsAria: 'Increase servings',
    ingredientsHeading: 'Ingredients',
    stepsHeading: 'Instructions',
    campTipHeading: 'Crazy Camper Tip',
    addedToShoppingToastBtn: 'Added to shopping list!',
    addRecipeToShoppingBtn: (s) => `🛒 Add ingredients to shopping list (${s} serv.)`,

    shoppingTitle: 'Shopping List',
    shoppingEmptySubtitle: 'Ready for your next grocery stop',
    shoppingProgress: (l, d) => `${l} left to buy · ${d} checked`,
    shoppingInputPlaceholder: 'Add custom item (e.g. Coffee, Charcoal)...',
    shoppingInputAria: 'Add custom item to shopping list',
    shoppingAddBtnAria: 'Add item',
    shoppingEmptyHeading: 'Your shopping list is empty',
    shoppingEmptyHint: 'Tap "🛒 Add to shopping list" on any recipe and ingredients merge automatically here.',
    shoppingCopyBtn: '📋 Copy shopping list',
    shoppingCopiedBtn: 'Copied! Paste into Notes or Messages',
    shoppingClearChecked: (n) => `Clear checked (${n})`,
    shoppingClearAll: 'Clear all',
    shoppingRemoveAria: (name) => `Remove ${name}`,
    shoppingOwnItemSource: 'Custom item',
    shoppingClipboardTitle: '🛒 Shopping List – Crazy Camper: Camping Kitchen',
    shoppingClipboardChecked: 'Checked off:',
    shoppingGroups: {
      'Grönsaker & frukt': 'Fruit & Vegetables',
      'Kyl & mejeri': 'Chilled & Dairy',
      'Kött, fisk & vego': 'Meat, Fish & Veggie',
      'Bröd & övrigt': 'Bread & Extras',
      'Skafferi & kryddor': 'Pantry & Spices',
    },

    randomizerTitle: 'Tonight we are eating...',
    randomizerEmpty: 'No recipes match your current filters. Switch filter or pick "All" to spin!',
    randomizerOk: 'Okay',
    randomizerOpenRecipe: 'Open recipe',
    randomizerUnlockRecipe: '👑 Unlock recipe',
    randomizerSpinAgain: 'Spin again',
    randomizerPoolHint: (n) => `Spinning from ${n} recipes matching your filters`,

    bonusTipsKicker: '10 smart outdoor cooking tricks',
    bonusTipsHeading: '💡 Camper Bonus Tips',
    bonusTipsSubtitle:
      'Simple, tried-and-tested camp food hacks for open fires, coals, gas stoves, and hiking trails — zero fuss and minimal washing up.',
    bonusTipNumber: (num, method) => `Tip ${num} · ${method}`,

    customModalNewTitle: '➕ Add your own camping recipe',
    customModalEditTitle: 'Edit your recipe',
    customModalSubtitle: 'Saved locally on your device — works with portion scaling & the shopping list.',
    customErrTitle: 'Please enter a recipe name.',
    customErrIngredients: 'Please add at least one ingredient.',
    customErrSteps: 'Please enter at least one instruction step.',
    customFieldTitle: 'Recipe name *',
    customPlaceholderTitle: 'e.g. Campfire pancakes with bacon',
    customFieldSummary: 'Short description',
    customPlaceholderSummary: 'Why is this dish a road-trip favorite?',
    customDefaultSummary: 'Personal family recipe saved in Crazy Camper: Camping Kitchen.',
    customFieldMethods: 'Cooking method (select one or more)',
    customFieldTime: 'Time (minutes)',
    customFieldServings: 'Servings (1–6)',
    customFieldIngredients: (n) => `Ingredients (for ${n} serv.) *`,
    customAddRow: 'Add row',
    customPlaceholderAmount: 'Amount',
    customPlaceholderUnit: 'Unit',
    customPlaceholderIng: 'e.g. Ground beef, Onion, Potatoes...',
    customFieldSteps: 'Instructions (one step per line) *',
    customPlaceholderSteps: 'Brown the meat in a skillet.\nAdd vegetables and liquid.\nSimmer covered until tender.',
    customFieldTip: 'Camping tip (optional)',
    customPlaceholderTip: 'e.g. Pre-mix the spices at home in a small jar.',
    customCancel: 'Cancel',
    customSaveNew: 'Save recipe',
    customSaveEdit: 'Save changes',

    installTitle: 'Install Camping Kitchen',
    installIntro:
      'Add Camping Kitchen to your home screen to open it like a native app and use it completely offline at the campsite — even without signal.',
    installNativeBtn: 'Install app now',
    installIosHeading: 'iPhone & iPad (Safari) – 2 easy steps:',
    installIosStep1Prefix: 'Tap the',
    installIosStep1Bold: 'Share button',
    installIosStep1Suffix: 'at the bottom of Safari.',
    installIosStep2Prefix: 'Scroll down and tap',
    installIosStep2Bold1: 'Add to Home Screen',
    installIosStep2Mid: 'then tap',
    installIosStep2Bold2: 'Add',
    installAndroidHeading: 'Android (Chrome) & Desktop:',
    installAndroidBody:
      'Open your browser menu (⋮ top right) and choose Install app or Add to Home screen.',

    appsTitle: '🎪 The Crazy Camper Family – Apps & Games',
    appsSubtitle: 'Smart tools and cozy games for motorhomes, campervans, caravans & tents.',
    appsYouAreHere: 'You are here',
    priceTag100Free: '100% Free',
    priceTagFreePlus: 'Free + Add-ons',

    plusPriceDisplay: '~4,99 € (49 SEK)',
    plusKickerActive: 'Plus Active',
    plusKickerFree: 'One-time purchase · No subscriptions',
    plusTitleActive: '✓ Camping Kitchen Plus is active',
    plusTitleFree: '👑 Camping Kitchen Plus – ~4,99 € (49 SEK)',
    plusActiveHeading: 'You have full access to all of Camping Kitchen!',
    plusActiveBody: 'All 44 camping recipes, the printable PDF recipe book, and custom family recipes are unlocked on this device.',
    plusPrintBookBtn: '📖 Save Recipe Book (PDF)',
    plusContextKicker: (t) => `Plus recipe · ${t}`,
    plusContextHint: 'Unlock ingredients, step-by-step guide & shopping list.',
    plusBenefitsHeading: 'What you get with Camping Kitchen Plus',
    plusBenefit1Strong: 'All 44 camping recipes unlocked forever',
    plusBenefit1Rest: '(one-time purchase – no subscriptions).',
    plusBenefit2Strong: 'Printable Recipe Book (Save as PDF)',
    plusBenefit2Rest: 'to keep offline in your campervan or caravan.',
    plusBenefit3Strong: 'Save your own family recipes',
    plusBenefit3Rest: 'directly inside the app.',
    plusBenefit4Strong: 'Bonus included:',
    plusBenefit4Before: 'You receive a personal voucher code right in your receipt after purchase giving you',
    plusBenefit4Highlight: '1 month free of Campsite Swe Pro',
    plusBenefit4After: 'at app.crazycamper.org!',
    plusBenefit4Note: '(Valid upon starting a new Campsite Swe Pro subscription)',
    plusCtaBtn: 'Unlock Camping Kitchen Plus – ~4,99 € (49 SEK)',
    plusStripeMissingNotice:
      'The checkout link to Stripe opens in a new tab.',
    plusTrustNote: 'One-time payment via Stripe · Unlocks immediately after payment',
    plusHaveVipCode: 'Have a voucher code?',
    plusVipPlaceholder: 'Enter your voucher code',
    plusVipActivateBtn: 'Activate',
    plusVipNotConfigured: 'Voucher codes are not enabled in this environment yet.',
    plusVipEmpty: 'Please enter your voucher code first.',
    plusVipInvalid: 'Invalid voucher code. Please check the spelling and try again.',
    plusReasonCustomRecipe: '➕ Saving your own family recipes directly in the app is included in Camping Kitchen Plus (~4,99 € / 49 SEK one-time).',
    plusReasonPdfBook: '📖 The printable offline Recipe Book (Save as PDF) is included in Camping Kitchen Plus (~4,99 € / 49 SEK one-time).',
    plusAllAccessText:
      'Want to unlock all apps and games in the Crazy Camper family? Get our great bundle deal with All-Access Plus and save up to 65%!',
    plusAllAccessBtn: 'See bundle price at crazycamper.org ↗',
    plusGoogleHeading: 'Already have Crazy Camper All-Access Plus or Campsite Swe Plus?',
    plusGoogleSignInBtn: 'Continue with Google',
    plusGoogleSigningIn: 'Signing in...',
    plusGoogleChecking: 'Checking Plus status...',
    plusGoogleSignedInAs: (email: string) => `Signed in as ${email}`,
    plusGoogleNoPlusFound: 'No active Plus membership was found on this account yet.',
    plusGoogleActiveViaAccount: 'Unlocked automatically via your Crazy Camper account',
    plusGoogleSignOutBtn: 'Sign out',
    plusGoogleAuthError: 'Could not sign in right now. Please try again.',
    headerSignInBtn: 'Sign in',
    authModalTitle: 'Sign in to Crazy Camper',
    authModalSubtitle: 'Sign in or create an account with Google or email to sync your Plus membership.',
    authOrDivider: 'or',
    authTabSignIn: 'Sign in',
    authTabSignUp: 'Create account',
    authEmailLabel: 'Email address',
    authEmailPlaceholder: 'name@example.com',
    authPasswordLabel: 'Password',
    authPasswordPlaceholder: 'At least 6 characters',
    authShowPassword: 'Show password',
    authHidePassword: 'Hide password',
    authForgotPassword: 'Forgot password?',
    authResetSent: (email: string) =>
      `If an account exists for ${email}, we sent a password reset link there. Check your spam folder too.`,
    authSubmitSignIn: 'Sign in',
    authSubmitSignUp: 'Create account',
    authSubmitting: 'Please wait...',
    authErrInvalidEmail: 'Please enter a valid email address.',
    authErrInvalidCredentials: 'Incorrect email address or password. Please check your details and try again.',
    authErrEmailInUse: 'An account with this email address already exists. Try signing in instead.',
    authErrWeakPassword: 'Password must be at least 6 characters long.',
    authErrTooManyRequests: 'Too many attempts in a short time. Please wait a moment and try again.',
    authErrNetwork: 'Could not reach sign-in right now. Check your internet connection.',
    authErrOperationNotAllowed: 'Email/password sign-in is not enabled in Firebase yet.',
    authErrMissingEmail: 'Please enter your email address first.',
    authErrMissingPassword: 'Please enter your password first.',

    toastStripeUnlocked: '🎉 Thank you for your purchase! Camping Kitchen Plus is now active — all 44 recipes are unlocked.',
    toastVipUnlocked: '👑 Voucher code activated! Camping Kitchen Plus is now unlocked with all 44 recipes.',
    toastFirebasePlusUnlocked: '👑 Welcome! Camping Kitchen Plus has been unlocked automatically via your Crazy Camper account.',
    toastAddedIngredients: (title, s) => `Added ingredients from "${title}" (${s} serv.)`,
    toastViewList: 'View list',
    toastSavedCustom: (title) => `Saved "${title}" to your camping recipes!`,
    toastDeletedCustom: 'Your custom recipe was deleted.',

    footerBrand: '🍳 Crazy Camper: Camping Kitchen',
    footerSub: 'Recipe collection & meal planner for motorhomes, campervans, caravans & tents — 8 free recipes + Camping Kitchen Plus.',
    footerCampsiteLink: 'Find your next pitch on Campsite Swe ↗',

    printKicker: 'Crazy Camper · Offline Recipe Book',
    printTitle: '🍳 Camping Kitchen — Complete Recipe Collection',
    printSubtitle: (rc, s, tc) =>
      `${rc} camping recipes scaled for ${s} servings + ${tc} practical bonus tips for motorhomes, campervans, caravans, tents, and hiking.`,
    printRecipeNum: (n) => `Recipe ${n}`,

    minUnit: 'min',
  },

  de: {
    appName: 'Campingküche',
    byCrazyCamper: 'von Crazy Camper',
    freeRecipesBadge: '8 Rezepte gratis',
    plusActiveBadge: '✓ Plus Aktiv',
    unlockAllButton: '👑 Alle 44 Rezepte freischalten (~4,99 €)',
    installAppButton: '📲 App installieren',
    moreAppsButton: '🎪 Crazy Camper – Mehr Apps & Spiele',
    languageLabel: 'Sprache',
    offlineBanner: 'Offline-Modus — alle Rezepte, Bonustipps und deine Einkaufsliste funktionieren ohne Netz.',

    heroMethodsLine: 'Offenes Feuer · Grill · Gaskocher · Omnia-Ofen · Trekkingkocher · Kalt',
    heroTitle: 'Leckerer kochen unterwegs, über der Glut und am Gaskocher.',
    heroSubtitle:
      'Ausgewählte Campingrezepte für Wohnmobil, Kastenwagen, Wohnwagen, Zelt und Wanderung — mit automatischer Portionsumrechnung (1–6 Port.), Einkaufsliste und praktischen Outdoor-Tipps.',
    heroRandomizerBtn: '🎲 Was essen wir heute Abend? (Zufallsrezept)',
    heroAddCustomBtn: '➕ Eigenes Campingrezept hinzufügen',
    heroImageAlt: 'Gedeckter Campingtisch vor einem Wohnmobil an einem schwedischen See in der Abendsonne',

    tabRecipes: '🍳 Rezepte',
    tabBonusTips: '💡 Camper-Bonustipps',
    pdfBookBtn: '📖 Rezeptbuch (PDF)',
    shoppingListBtn: 'Einkaufsliste',
    searchPlaceholder: 'Rezept oder Zutat suchen (z. B. Folie, Fisch, Banane, Chili, Ei)...',
    searchAriaLabel: 'Campingrezepte durchsuchen',
    clearSearchAria: 'Suche löschen',
    portionsLabel: 'Portionen:',
    portionsShort: 'Port.',
    portionSingular: 'Portion',
    portionPlural: 'Portionen',
    showingRecipesPrefix: 'Zeige',
    showingRecipesMiddle: 'Rezepte · Alle Zutaten werden automatisch umgerechnet für',
    showAllRecipes: 'Alle Rezepte anzeigen',
    showAllCount: (c) => `Alle ${c} Rezepte anzeigen`,

    filters: {
      alla: 'Alle',
      eld: '🔥 Offenes Feuer & Glut',
      grill: '🥩 Grill',
      gasol: '🍳 Gaskocher & Pfanne',
      ugn: '🥘 Ofen / Omnia',
      vandring: '🎒 Wandern & Kocher',
      ingenspis: '🥗 Ohne Kocher / Kalt',
      dessert: '🍰 Dessert & Snacks',
      favoriter: '❤️ Meine Favoriten',
    },
    categories: {
      eld: 'Offenes Feuer & Glut',
      grill: 'Grill',
      gasol: 'Gaskocher & Pfanne',
      ugn: 'Ofen / Omnia',
      vandring: 'Wandern & Kocher',
      ingenspis: 'Ohne Kocher / Kalt',
      dessert: 'Dessert & Snacks',
    },

    emptyFavTitle: 'Noch keine Favoriten gespeichert',
    emptyFavDesc: 'Tippe auf das Herz bei deinen Lieblingsgerichten, um sie unterwegs griffbereit zu haben.',
    emptyFilterTitle: 'Keine Rezepte für diesen Filter gefunden',
    emptyFilterDesc: 'Wähle einen anderen Filter, leere das Suchfeld oder füge dein eigenes Rezept hinzu.',
    addCustomBtnShort: '➕ Eigenes Rezept hinzufügen',

    ingredientsCount: (n) => `${n} Zutaten`,
    customRecipeTag: 'Eigenes Rezept',
    plusBadge: '👑 Plus',
    unlockWithPlusBtn: '👑 Mit Plus freischalten',
    addToShoppingListBtn: '🛒 Auf die Einkaufsliste',
    addedToListShort: 'Hinzugefügt',
    viewRecipeBtn: 'Rezept öffnen',
    favAddAria: (t) => `${t} als Favorit speichern`,
    favRemoveAria: (t) => `${t} aus Favoriten entfernen`,
    editBtn: 'Bearbeiten',
    deleteBtn: 'Löschen',
    confirmDeleteBtn: 'Löschen bestätigen',
    closeBtn: 'Schließen',
    portionsHeading: 'Anzahl Portionen',
    portionsSubheading: 'Zutaten werden automatisch skaliert (1–6 Port.)',
    decreasePortionsAria: 'Portionen verringern',
    increasePortionsAria: 'Portionen erhöhen',
    ingredientsHeading: 'Zutaten',
    stepsHeading: 'Zubereitung',
    campTipHeading: 'Crazy Camper Tipp',
    addedToShoppingToastBtn: 'Zur Einkaufsliste hinzugefügt!',
    addRecipeToShoppingBtn: (s) => `🛒 Zutaten auf die Einkaufsliste (${s} Port.)`,

    shoppingTitle: 'Einkaufsliste',
    shoppingEmptySubtitle: 'Bereit für den nächsten Supermarkt-Stopp',
    shoppingProgress: (l, d) => `${l} noch offen · ${d} abgehakt`,
    shoppingInputPlaceholder: 'Eigenen Artikel hinzufügen (z. B. Kaffee, Grillkohle)...',
    shoppingInputAria: 'Eigenen Artikel zur Einkaufsliste hinzufügen',
    shoppingAddBtnAria: 'Artikel hinzufügen',
    shoppingEmptyHeading: 'Deine Einkaufsliste ist leer',
    shoppingEmptyHint: 'Tippe bei einem Rezept auf "🛒 Auf die Einkaufsliste", und alle Zutaten werden hier automatisch zusammengefasst.',
    shoppingCopyBtn: '📋 Einkaufsliste kopieren',
    shoppingCopiedBtn: 'Kopiert! In Notizen oder Messenger einfügen',
    shoppingClearChecked: (n) => `Abgehakte löschen (${n})`,
    shoppingClearAll: 'Liste leeren',
    shoppingRemoveAria: (name) => `${name} entfernen`,
    shoppingOwnItemSource: 'Eigener Artikel',
    shoppingClipboardTitle: '🛒 Einkaufsliste – Crazy Camper: Campingküche',
    shoppingClipboardChecked: 'Abgehakt:',
    shoppingGroups: {
      'Grönsaker & frukt': 'Obst & Gemüse',
      'Kyl & mejeri': 'Kühlregal & Milchprodukte',
      'Kött, fisk & vego': 'Fleisch, Fisch & Veggie',
      'Bröd & övrigt': 'Brot & Sonstiges',
      'Skafferi & kryddor': 'Vorrat & Gewürze',
    },

    randomizerTitle: 'Heute Abend gibt es...',
    randomizerEmpty: 'Keine Rezepte entsprechen deinem Filter. Wähle „Alle“, um zu würfeln!',
    randomizerOk: 'Okay',
    randomizerOpenRecipe: 'Rezept öffnen',
    randomizerUnlockRecipe: '👑 Rezept freischalten',
    randomizerSpinAgain: 'Nochmal würfeln',
    randomizerPoolHint: (n) => `Wählt zufällig aus ${n} passenden Rezepten`,

    bonusTipsKicker: '10 clevere Outdoor-Tricks',
    bonusTipsHeading: '💡 Camper-Bonustipps',
    bonusTipsSubtitle:
      'Einfache, bewährte Kochtricks für Lagerfeuer, Glut, Gaskocher und Wanderungen — ohne Spezialausrüstung und mit minimalem Abwasch.',
    bonusTipNumber: (num, method) => `Tipp ${num} · ${method}`,

    customModalNewTitle: '➕ Eigenes Campingrezept hinzufügen',
    customModalEditTitle: 'Eigenes Rezept bearbeiten',
    customModalSubtitle: 'Wird lokal gespeichert und funktioniert mit Portionsrechner & Einkaufsliste.',
    customErrTitle: 'Bitte gib einen Rezeptnamen ein.',
    customErrIngredients: 'Bitte füge mindestens eine Zutat hinzu.',
    customErrSteps: 'Bitte gib mindestens einen Zubereitungsschritt ein.',
    customFieldTitle: 'Rezeptname *',
    customPlaceholderTitle: 'z. B. Omas Lagerfeuer-Pfannkuchen',
    customFieldSummary: 'Kurze Beschreibung',
    customPlaceholderSummary: 'Warum ist dieses Gericht ein Camping-Favorit?',
    customDefaultSummary: 'Eigenes Familienrezept gespeichert in Crazy Camper: Campingküche.',
    customFieldMethods: 'Zubereitungsart (eine oder mehrere wählen)',
    customFieldTime: 'Zeit (Minuten)',
    customFieldServings: 'Portionen (1–6)',
    customFieldIngredients: (n) => `Zutaten (für ${n} Port.) *`,
    customAddRow: 'Zeile hinzufügen',
    customPlaceholderAmount: 'Menge',
    customPlaceholderUnit: 'Einheit',
    customPlaceholderIng: 'z. B. Hackfleisch, Zwiebel, Kartoffeln...',
    customFieldSteps: 'Zubereitung (ein Schritt pro Zeile) *',
    customPlaceholderSteps: 'Fleisch in der Pfanne anbraten.\nGemüse und Flüssigkeit dazugeben.\nZugedeckt gar köcheln lassen.',
    customFieldTip: 'Camping-Tipp (optional)',
    customPlaceholderTip: 'z. B. Gewürze schon zu Hause in ein kleines Glas mischen.',
    customCancel: 'Abbrechen',
    customSaveNew: 'Rezept speichern',
    customSaveEdit: 'Änderungen speichern',

    installTitle: 'Campingküche installieren',
    installIntro:
      'Füge Campingküche zum Startbildschirm hinzu, um es wie eine echte App komplett offline auf dem Stellplatz zu nutzen — auch ohne Empfang.',
    installNativeBtn: 'App direkt installieren',
    installIosHeading: 'iPhone & iPad (Safari) – 2 einfache Schritte:',
    installIosStep1Prefix: 'Tippe unten in Safari auf den',
    installIosStep1Bold: 'Teilen-Button',
    installIosStep1Suffix: '.',
    installIosStep2Prefix: 'Scrolle nach unten, wähle',
    installIosStep2Bold1: 'Zum Home-Bildschirm',
    installIosStep2Mid: 'und tippe auf',
    installIosStep2Bold2: 'Hinzufügen',
    installAndroidHeading: 'Android (Chrome) & Computer:',
    installAndroidBody:
      'Öffne das Browsermenü (⋮ oben rechts) und wähle App installieren oder Zum Startbildschirm hinzufügen.',

    appsTitle: '🎪 Die Crazy Camper-Familie – Apps & Spiele',
    appsSubtitle: 'Clevere Tools und gemütliche Spiele für Wohnmobil, Kastenwagen, Wohnwagen & Zelt.',
    appsYouAreHere: 'Du bist hier',
    priceTag100Free: '100 % Kostenlos',
    priceTagFreePlus: 'Kostenlos + Extras',

    plusPriceDisplay: '~4,99 € (49 SEK)',
    plusKickerActive: 'Plus Aktiv',
    plusKickerFree: 'Einmalkauf · Kein Abo',
    plusTitleActive: '✓ Campingküche Plus ist aktiv',
    plusTitleFree: '👑 Campingküche Plus – ~4,99 € (49 SEK)',
    plusActiveHeading: 'Du hast vollen Zugriff auf die gesamte Campingküche!',
    plusActiveBody: 'Alle 44 Campingrezepte, das druckbare PDF-Rezeptbuch und eigene Familienrezepte sind auf diesem Gerät freigeschaltet.',
    plusPrintBookBtn: '📖 Rezeptbuch speichern (PDF)',
    plusContextKicker: (t) => `Plus-Rezept · ${t}`,
    plusContextHint: 'Zutaten, Schritt-für-Schritt-Anleitung & Einkaufsliste freischalten.',
    plusBenefitsHeading: 'Das erwartet dich mit Campingküche Plus',
    plusBenefit1Strong: 'Alle 44 Campingrezepte für immer freigeschaltet',
    plusBenefit1Rest: '(Einmalkauf – kein Abo).',
    plusBenefit2Strong: 'Druckfreundliches Rezeptbuch (als PDF speichern)',
    plusBenefit2Rest: 'für unterwegs im Wohnmobil oder Wohnwagen – komplett offline.',
    plusBenefit3Strong: 'Eigene Familienrezepte speichern',
    plusBenefit3Rest: 'direkt in der App.',
    plusBenefit4Strong: 'Bonus inklusive:',
    plusBenefit4Before: 'Du erhältst direkt nach dem Kauf einen persönlichen Gutscheincode auf deinem Beleg für',
    plusBenefit4Highlight: '1 Monat gratis Campsite Swe Pro',
    plusBenefit4After: 'auf app.crazycamper.org!',
    plusBenefit4Note: '(Gilt bei Abschluss eines neuen Campsite Swe Pro-Abonnements)',
    plusCtaBtn: 'Campingküche Plus freischalten – ~4,99 € (49 SEK)',
    plusStripeMissingNotice:
      'Der Zahlungslink zu Stripe öffnet sich in einem neuen Fenster.',
    plusTrustNote: 'Einmalzahlung über Stripe · Sofort nach Zahlung freigeschaltet',
    plusHaveVipCode: 'Hast du einen Gutscheincode?',
    plusVipPlaceholder: 'Gutscheincode eingeben',
    plusVipActivateBtn: 'Aktivieren',
    plusVipNotConfigured: 'Gutscheincodes sind in dieser Umgebung derzeit nicht aktiviert.',
    plusVipEmpty: 'Bitte gib zuerst deinen Gutscheincode ein.',
    plusVipInvalid: 'Ungültiger Gutscheincode. Bitte prüfe die Schreibweise.',
    plusReasonCustomRecipe: '➕ Eigene Familienrezepte direkt in der App zu speichern ist in Campingküche Plus (~4,99 € / 49 SEK einmalig) enthalten.',
    plusReasonPdfBook: '📖 Das druckbare Offline-Rezeptbuch (PDF) ist in Campingküche Plus (~4,99 € / 49 SEK einmalig) enthalten.',
    plusAllAccessText:
      'Möchtest du alle Apps und Spiele der Crazy Camper-Familie freischalten? Sichere dir unseren attraktiven Paketpreis mit All-Access Plus und spare bis zu 65 %!',
    plusAllAccessBtn: 'Paketpreis auf crazycamper.org ansehen ↗',
    plusGoogleHeading: 'Hast du bereits Crazy Camper All-Access Plus oder Campsite Swe Plus?',
    plusGoogleSignInBtn: 'Mit Google fortfahren',
    plusGoogleSigningIn: 'Anmeldung läuft...',
    plusGoogleChecking: 'Plus-Status wird geprüft...',
    plusGoogleSignedInAs: (email: string) => `Angemeldet als ${email}`,
    plusGoogleNoPlusFound: 'Für dieses Konto wurde noch keine aktive Plus-Mitgliedschaft gefunden.',
    plusGoogleActiveViaAccount: 'Automatisch über dein Crazy Camper-Konto freigeschaltet',
    plusGoogleSignOutBtn: 'Abmelden',
    plusGoogleAuthError: 'Anmeldung ist gerade fehlgeschlagen. Bitte versuche es erneut.',
    headerSignInBtn: 'Anmelden',
    authModalTitle: 'Bei Crazy Camper anmelden',
    authModalSubtitle: 'Melde dich mit Google oder E-Mail an bzw. erstelle ein Konto, um deine Plus-Mitgliedschaft zu synchronisieren.',
    authOrDivider: 'oder',
    authTabSignIn: 'Anmelden',
    authTabSignUp: 'Konto erstellen',
    authEmailLabel: 'E-Mail-Adresse',
    authEmailPlaceholder: 'name@beispiel.de',
    authPasswordLabel: 'Passwort',
    authPasswordPlaceholder: 'Mindestens 6 Zeichen',
    authShowPassword: 'Passwort anzeigen',
    authHidePassword: 'Passwort ausblenden',
    authForgotPassword: 'Passwort vergessen?',
    authResetSent: (email: string) =>
      `Falls ein Konto für ${email} existiert, haben wir einen Link zum Zurücksetzen dorthin gesendet. Bitte prüfe auch deinen Spam-Ordner.`,
    authSubmitSignIn: 'Anmelden',
    authSubmitSignUp: 'Konto erstellen',
    authSubmitting: 'Bitte warten...',
    authErrInvalidEmail: 'Bitte gib eine gültige E-Mail-Adresse ein.',
    authErrInvalidCredentials: 'Falsche E-Mail-Adresse oder falsches Passwort. Bitte prüfe deine Angaben.',
    authErrEmailInUse: 'Es existiert bereits ein Konto mit dieser E-Mail-Adresse. Bitte melde dich stattdessen an.',
    authErrWeakPassword: 'Das Passwort muss mindestens 6 Zeichen lang sein.',
    authErrTooManyRequests: 'Zu viele Versuche in kurzer Zeit. Bitte warte kurz und versuche es erneut.',
    authErrNetwork: 'Anmeldung derzeit nicht erreichbar. Prüfe deine Internetverbindung.',
    authErrOperationNotAllowed: 'E-Mail-Anmeldung ist in Firebase noch nicht aktiviert.',
    authErrMissingEmail: 'Bitte gib zuerst deine E-Mail-Adresse ein.',
    authErrMissingPassword: 'Bitte gib zuerst dein Passwort ein.',

    toastStripeUnlocked: '🎉 Vielen Dank für deinen Kauf! Campingküche Plus ist jetzt aktiv — alle 44 Rezepte sind freigeschaltet.',
    toastVipUnlocked: '👑 Gutscheincode aktiviert! Alle 44 Rezepte in Campingküche Plus sind jetzt freigeschaltet.',
    toastFirebasePlusUnlocked: '👑 Willkommen! Campingküche Plus wurde automatisch über dein Crazy Camper-Konto freigeschaltet.',
    toastAddedIngredients: (title, s) => `Zutaten von „${title}“ hinzugefügt (${s} Port.)`,
    toastViewList: 'Liste öffnen',
    toastSavedCustom: (title) => `„${title}“ in deinen Campingrezepten gespeichert!`,
    toastDeletedCustom: 'Dein eigenes Rezept wurde gelöscht.',

    footerBrand: '🍳 Crazy Camper: Campingküche',
    footerSub: 'Rezeptsammlung & Essensplaner für Wohnmobil, Kastenwagen, Wohnwagen & Zelt — 8 Gratis-Rezepte + Campingküche Plus.',
    footerCampsiteLink: 'Nächsten Stellplatz auf Campsite Swe finden ↗',

    printKicker: 'Crazy Camper · Offline-Rezeptbuch',
    printTitle: '🍳 Campingküche — Komplette Rezeptsammlung',
    printSubtitle: (rc, s, tc) =>
      `${rc} Campingrezepte umgerechnet für ${s} Portionen + ${tc} praktische Bonustipps für Wohnmobil, Kastenwagen, Wohnwagen, Zelt & Wandern.`,
    printRecipeNum: (n) => `Rezept ${n}`,

    minUnit: 'Min.',
  },

  nl: {
    appName: 'Campingkeuken',
    byCrazyCamper: 'van Crazy Camper',
    freeRecipesBadge: '8 recepten gratis',
    plusActiveBadge: '✓ Plus Actief',
    unlockAllButton: '👑 Ontgrendel alle 44 recepten (~€4,99)',
    installAppButton: '📲 App installeren',
    moreAppsButton: '🎪 Crazy Camper – Meer apps & spellen',
    languageLabel: 'Taal',
    offlineBanner: 'Offline modus — alle recepten, bonustips en je boodschappenlijst werken zonder bereik.',

    heroMethodsLine: 'Open vuur · Barbecue · Gaskookplaat · Omnia-oven · Trekkingbrander · Koud',
    heroTitle: 'Lekkerder koken onderweg, op gloeiende kolen en op de campingbrander.',
    heroSubtitle:
      'Geselecteerde campingrecepten voor camper, buscamper, caravan, tent en wandelingen — met schaalbare porties (1–6 pers.), slimme boodschappenlijst en handige buitenkooktips.',
    heroRandomizerBtn: '🎲 Wat eten we vanavond? (Verras me)',
    heroAddCustomBtn: '➕ Eigen campingrecept toevoegen',
    heroImageAlt: 'Gedekte campingtafel bij een camper aan een Zweeds meer in de avondzon',

    tabRecipes: '🍳 Recepten',
    tabBonusTips: '💡 Kampeer-bonustips',
    pdfBookBtn: '📖 Receptenboek (PDF)',
    shoppingListBtn: 'Boodschappenlijst',
    searchPlaceholder: 'Zoek recept of ingrediënt (bijv. folie, vis, banaan, chili, ei)...',
    searchAriaLabel: 'Zoek campingrecepten',
    clearSearchAria: 'Zoekopdracht wissen',
    portionsLabel: 'Porties:',
    portionsShort: 'port.',
    portionSingular: 'portie',
    portionPlural: 'porties',
    showingRecipesPrefix: 'Toont',
    showingRecipesMiddle: 'recepten · Alle ingrediënten schalen automatisch voor',
    showAllRecipes: 'Toon alle recepten',
    showAllCount: (c) => `Toon alle ${c} recepten`,

    filters: {
      alla: 'Alle',
      eld: '🔥 Open vuur & Kolen',
      grill: '🥩 Barbecue / Grill',
      gasol: '🍳 Gasstel & Koekenpan',
      ugn: '🥘 Oven / Omnia',
      vandring: '🎒 Wandelen & Brander',
      ingenspis: '🥗 Zonder fornuis / Koud',
      dessert: '🍰 Dessert & Snacks',
      favoriter: '❤️ Mijn favorieten',
    },
    categories: {
      eld: 'Open vuur & Kolen',
      grill: 'Barbecue / Grill',
      gasol: 'Gasstel & Koekenpan',
      ugn: 'Oven / Omnia',
      vandring: 'Wandelen & Brander',
      ingenspis: 'Zonder fornuis / Koud',
      dessert: 'Dessert & Snacks',
    },

    emptyFavTitle: 'Nog geen favorieten opgeslagen',
    emptyFavDesc: 'Tik op het hartje bij je favoriete gerechten om ze onderweg snel terug te vinden.',
    emptyFilterTitle: 'Geen recepten gevonden voor dit filter',
    emptyFilterDesc: 'Probeer een ander filter, wis je zoekopdracht of voeg je eigen campingrecept toe.',
    addCustomBtnShort: '➕ Eigen recept toevoegen',

    ingredientsCount: (n) => `${n} ingrediënten`,
    customRecipeTag: 'Eigen recept',
    plusBadge: '👑 Plus',
    unlockWithPlusBtn: '👑 Ontgrendel met Plus',
    addToShoppingListBtn: '🛒 Op boodschappenlijst',
    addedToListShort: 'Toegevoegd',
    viewRecipeBtn: 'Bekijk recept',
    favAddAria: (t) => `Bewaar ${t} als favoriet`,
    favRemoveAria: (t) => `Verwijder ${t} uit favorieten`,
    editBtn: 'Bewerken',
    deleteBtn: 'Verwijderen',
    confirmDeleteBtn: 'Bevestig verwijderen',
    closeBtn: 'Sluiten',
    portionsHeading: 'Aantal porties',
    portionsSubheading: 'Ingrediënten rekenen automatisch mee (1–6 port.)',
    decreasePortionsAria: 'Minder porties',
    increasePortionsAria: 'Meer porties',
    ingredientsHeading: 'Ingrediënten',
    stepsHeading: 'Bereiding',
    campTipHeading: 'Crazy Camper Tip',
    addedToShoppingToastBtn: 'Toegevoegd aan boodschappenlijst!',
    addRecipeToShoppingBtn: (s) => `🛒 Ingrediënten op boodschappenlijst (${s} port.)`,

    shoppingTitle: 'Boodschappenlijst',
    shoppingEmptySubtitle: 'Klaar voor je volgende supermarktstop',
    shoppingProgress: (l, d) => `${l} nog te kopen · ${d} afgevinkt`,
    shoppingInputPlaceholder: 'Voeg eigen artikel toe (bijv. Koffie, Houtskool)...',
    shoppingInputAria: 'Voeg eigen artikel toe aan boodschappenlijst',
    shoppingAddBtnAria: 'Artikel toevoegen',
    shoppingEmptyHeading: 'Je boodschappenlijst is leeg',
    shoppingEmptyHint: 'Tik bij een recept op "🛒 Op boodschappenlijst" en ingrediënten worden hier automatisch samengevoegd.',
    shoppingCopyBtn: '📋 Boodschappenlijst kopiëren',
    shoppingCopiedBtn: 'Gekopieerd! Plak in Notities of WhatsApp',
    shoppingClearChecked: (n) => `Wis afgevinkte (${n})`,
    shoppingClearAll: 'Lijst legen',
    shoppingRemoveAria: (name) => `Verwijder ${name}`,
    shoppingOwnItemSource: 'Eigen artikel',
    shoppingClipboardTitle: '🛒 Boodschappenlijst – Crazy Camper: Campingkeuken',
    shoppingClipboardChecked: 'Afgevinkt:',
    shoppingGroups: {
      'Grönsaker & frukt': 'Groente & fruit',
      'Kyl & mejeri': 'Koeling & zuivel',
      'Kött, fisk & vego': 'Vlees, vis & vega',
      'Bröd & övrigt': 'Brood & overig',
      'Skafferi & kryddor': 'Voorraad & kruiden',
    },

    randomizerTitle: 'Vanavond eten we...',
    randomizerEmpty: 'Geen recepten voor je huidige filter. Kies "Alle" om te draaien!',
    randomizerOk: 'Oké',
    randomizerOpenRecipe: 'Open recept',
    randomizerUnlockRecipe: '👑 Ontgrendel recept',
    randomizerSpinAgain: 'Nog eens draaien',
    randomizerPoolHint: (n) => `Kiest willekeurig uit ${n} recepten binnen je filters`,

    bonusTipsKicker: '10 slimme kampeertrucs',
    bonusTipsHeading: '💡 Kampeer-bonustips',
    bonusTipsSubtitle:
      'Simpele, beproefde kooktrucs voor open vuur, kooltjes, gasstel en wandeltochten — zonder gedoe en met minimale afwas.',
    bonusTipNumber: (num, method) => `Tip ${num} · ${method}`,

    customModalNewTitle: '➕ Eigen campingrecept toevoegen',
    customModalEditTitle: 'Eigen recept bewerken',
    customModalSubtitle: 'Lokaal opgeslagen op je apparaat — werkt met portieschaler & boodschappenlijst.',
    customErrTitle: 'Vul een naam voor het recept in.',
    customErrIngredients: 'Voeg minstens één ingrediënt toe.',
    customErrSteps: 'Vul minstens één bereidingsstap in.',
    customFieldTitle: 'Naam van het recept *',
    customPlaceholderTitle: 'bijv. Oma’s kampeerpannenkoeken',
    customFieldSummary: 'Korte beschrijving',
    customPlaceholderSummary: 'Waarom is dit gerecht favoriet op de camping?',
    customDefaultSummary: 'Eigen familierecept opgeslagen in Crazy Camper: Campingkeuken.',
    customFieldMethods: 'Bereidingsmethode (kies één of meer)',
    customFieldTime: 'Tijd (minuten)',
    customFieldServings: 'Porties (1–6)',
    customFieldIngredients: (n) => `Ingrediënten (voor ${n} port.) *`,
    customAddRow: 'Rij toevoegen',
    customPlaceholderAmount: 'Hoeveelheid',
    customPlaceholderUnit: 'Eenheid',
    customPlaceholderIng: 'bijv. Gehakt, Ui, Aardappelen...',
    customFieldSteps: 'Bereiding (één stap per regel) *',
    customPlaceholderSteps: 'Bak het vlees bruin in de pan.\nVoeg groenten en vocht toe.\nLaat afgedekt zachtjes garen.',
    customFieldTip: 'Campingtip (optioneel)',
    customPlaceholderTip: 'bijv. Meng de kruiden thuis alvast in een potje.',
    customCancel: 'Annuleren',
    customSaveNew: 'Recept opslaan',
    customSaveEdit: 'Wijzigingen opslaan',

    installTitle: 'Campingkeuken installeren',
    installIntro:
      'Zet Campingkeuken op je startscherm om het als echte app te openen en volledig offline op de camping te gebruiken — zelfs zonder bereik.',
    installNativeBtn: 'App direct installeren',
    installIosHeading: 'iPhone & iPad (Safari) – 2 simpele stappen:',
    installIosStep1Prefix: 'Tik onderaan Safari op de',
    installIosStep1Bold: 'Deel-knop',
    installIosStep1Suffix: '.',
    installIosStep2Prefix: 'Scrol omlaag, kies',
    installIosStep2Bold1: 'Zet op beginscherm',
    installIosStep2Mid: 'en tik op',
    installIosStep2Bold2: 'Voeg toe',
    installAndroidHeading: 'Android (Chrome) & computer:',
    installAndroidBody:
      'Open het browsermenu (⋮ rechtsboven) en kies App installeren of Toevoegen aan startscherm.',

    appsTitle: '🎪 De Crazy Camper-familie – Apps & Games',
    appsSubtitle: 'Handige tools en gezellige spellen voor camper, buscamper, caravan & tent.',
    appsYouAreHere: 'Je bent hier',
    priceTag100Free: '100% Gratis',
    priceTagFreePlus: 'Gratis + Extra’s',

    plusPriceDisplay: '~4,99 € (49 SEK)',
    plusKickerActive: 'Plus Actief',
    plusKickerFree: 'Eenmalige aankoop · Geen abonnement',
    plusTitleActive: '✓ Campingkeuken Plus is actief',
    plusTitleFree: '👑 Campingkeuken Plus – ~4,99 € (49 SEK)',
    plusActiveHeading: 'Je hebt volledige toegang tot de hele Campingkeuken!',
    plusActiveBody: 'Alle 44 campingrecepten, het printbare PDF-receptenboek en eigen familierecepten zijn ontgrendeld op dit apparaat.',
    plusPrintBookBtn: '📖 Receptenboek opslaan (PDF)',
    plusContextKicker: (t) => `Plus-recept · ${t}`,
    plusContextHint: 'Ontgrendel ingrediënten, stappenplan & boodschappenlijst.',
    plusBenefitsHeading: 'Dit krijg je met Campingkeuken Plus',
    plusBenefit1Strong: 'Alle 44 campingrecepten voor altijd ontgrendeld',
    plusBenefit1Rest: '(eenmalige aankoop – geen abonnement).',
    plusBenefit2Strong: 'Printvriendelijk Receptenboek (Opslaan als PDF)',
    plusBenefit2Rest: 'om offline mee te nemen in je camper of caravan.',
    plusBenefit3Strong: 'Bewaar eigen familierecepten',
    plusBenefit3Rest: 'direct in de app.',
    plusBenefit4Strong: 'Bonus inbegrepen:',
    plusBenefit4Before: 'Je ontvangt na aankoop een persoonlijke waardecode op je betaalbewijs voor',
    plusBenefit4Highlight: '1 maand gratis Campsite Swe Pro',
    plusBenefit4After: 'op app.crazycamper.org!',
    plusBenefit4Note: '(Geldig bij het starten van een nieuw Campsite Swe Pro-abonnement)',
    plusCtaBtn: 'Ontgrendel Campingkeuken Plus – ~4,99 € (49 SEK)',
    plusStripeMissingNotice:
      'De betaallink naar Stripe opent in een nieuw tabblad.',
    plusTrustNote: 'Eenmalige betaling via Stripe · Direct ontgrendeld na betaling',
    plusHaveVipCode: 'Heb je een waardecode?',
    plusVipPlaceholder: 'Vul je waardecode in',
    plusVipActivateBtn: 'Activeren',
    plusVipNotConfigured: 'Waardecodes zijn in deze omgeving nog niet ingeschakeld.',
    plusVipEmpty: 'Vul eerst je waardecode in.',
    plusVipInvalid: 'Ongeldige waardecode. Controleer de spelling en probeer opnieuw.',
    plusReasonCustomRecipe: '➕ Eigen familierecepten direct in de app opslaan zit in Campingkeuken Plus (~4,99 € / 49 SEK eenmalig).',
    plusReasonPdfBook: '📖 Het printbare offline Receptenboek (PDF) zit in Campingkeuken Plus (~4,99 € / 49 SEK eenmalig).',
    plusAllAccessText:
      'Wil je alle apps en games in de Crazy Camper-familie ontgrendelen? Profiteer van onze voordelige bundelprijs met All-Access Plus en bespaar tot 65%!',
    plusAllAccessBtn: 'Bekijk bundelprijs op crazycamper.org ↗',
    plusGoogleHeading: 'Heb je al Crazy Camper All-Access Plus of Campsite Swe Plus?',
    plusGoogleSignInBtn: 'Doorgaan met Google',
    plusGoogleSigningIn: 'Bezig met inloggen...',
    plusGoogleChecking: 'Plus-status controleren...',
    plusGoogleSignedInAs: (email: string) => `Ingelogd als ${email}`,
    plusGoogleNoPlusFound: 'Er is nog geen actief Plus-lidmaatschap gevonden op dit account.',
    plusGoogleActiveViaAccount: 'Automatisch ontgrendeld via je Crazy Camper-account',
    plusGoogleSignOutBtn: 'Uitloggen',
    plusGoogleAuthError: 'Inloggen is nu niet gelukt. Probeer het opnieuw.',
    headerSignInBtn: 'Inloggen',
    authModalTitle: 'Inloggen bij Crazy Camper',
    authModalSubtitle: 'Log in of maak een account aan met Google of e-mail om je Plus-lidmaatschap te synchroniseren.',
    authOrDivider: 'of',
    authTabSignIn: 'Inloggen',
    authTabSignUp: 'Account aanmaken',
    authEmailLabel: 'E-mailadres',
    authEmailPlaceholder: 'naam@voorbeeld.nl',
    authPasswordLabel: 'Wachtwoord',
    authPasswordPlaceholder: 'Minimaal 6 tekens',
    authShowPassword: 'Wachtwoord tonen',
    authHidePassword: 'Wachtwoord verbergen',
    authForgotPassword: 'Wachtwoord vergeten?',
    authResetSent: (email: string) =>
      `Als er een account bestaat voor ${email}, hebben we een herstellink gestuurd. Controleer ook je spammap.`,
    authSubmitSignIn: 'Inloggen',
    authSubmitSignUp: 'Account aanmaken',
    authSubmitting: 'Even geduld...',
    authErrInvalidEmail: 'Vul een geldig e-mailadres in.',
    authErrInvalidCredentials: 'Onjuist e-mailadres of wachtwoord. Controleer je gegevens en probeer opnieuw.',
    authErrEmailInUse: 'Er bestaat al een account met dit e-mailadres. Probeer in te loggen.',
    authErrWeakPassword: 'Het wachtwoord moet minimaal 6 tekens lang zijn.',
    authErrTooManyRequests: 'Te veel pogingen in korte tijd. Wacht even en probeer het opnieuw.',
    authErrNetwork: 'Kan nu geen verbinding maken met inloggen. Controleer je internetverbinding.',
    authErrOperationNotAllowed: 'Inloggen met e-mail is nog niet ingeschakeld in Firebase.',
    authErrMissingEmail: 'Vul eerst je e-mailadres in.',
    authErrMissingPassword: 'Vul eerst je wachtwoord in.',

    toastStripeUnlocked: '🎉 Bedankt voor je aankoop! Campingkeuken Plus is nu actief — alle 44 recepten zijn ontgrendeld.',
    toastVipUnlocked: '👑 Waardecode geactiveerd! Alle 44 recepten in Campingkeuken Plus zijn nu ontgrendeld.',
    toastFirebasePlusUnlocked: '👑 Welkom! Campingkeuken Plus is automatisch ontgrendeld via je Crazy Camper-account.',
    toastAddedIngredients: (title, s) => `Ingrediënten van "${title}" toegevoegd (${s} port.)`,
    toastViewList: 'Bekijk lijst',
    toastSavedCustom: (title) => `"${title}" opgeslagen bij je campingrecepten!`,
    toastDeletedCustom: 'Je eigen recept is verwijderd.',

    footerBrand: '🍳 Crazy Camper: Campingkeuken',
    footerSub: 'Receptenverzameling & maaltijdplanner voor camper, buscamper, caravan & tent — 8 gratis recepten + Campingkeuken Plus.',
    footerCampsiteLink: 'Vind je volgende camperplaats op Campsite Swe ↗',

    printKicker: 'Crazy Camper · Offline Receptenboek',
    printTitle: '🍳 Campingkeuken — Complete Receptenverzameling',
    printSubtitle: (rc, s, tc) =>
      `${rc} campingrecepten berekend voor ${s} porties + ${tc} praktische bonustips voor camper, caravan, tent en wandelingen.`,
    printRecipeNum: (n) => `Recept ${n}`,

    minUnit: 'min',
  },

  fr: {
    appName: 'Cuisine Camping',
    byCrazyCamper: 'par Crazy Camper',
    freeRecipesBadge: '8 recettes gratuites',
    plusActiveBadge: '✓ Plus Actif',
    unlockAllButton: '👑 Débloquer les 44 recettes (~4,99 €)',
    installAppButton: '📲 Installer l’app',
    moreAppsButton: '🎪 Crazy Camper – Plus d’apps & jeux',
    languageLabel: 'Langue',
    offlineBanner: 'Mode hors ligne — toutes les recettes, astuces et votre liste de courses fonctionnent sans réseau.',

    heroMethodsLine: 'Feu de camp · Barbecue · Réchaud · Four Omnia · Rando · Sans cuisson',
    heroTitle: 'De meilleurs plats sur la route, sur les braises et au réchaud.',
    heroSubtitle:
      'Recettes choisies pour camping-car, van, caravane, tente et randonnée — avec portions ajustables (1–6 pers.), liste de courses intelligente et astuces de plein air.',
    heroRandomizerBtn: '🎲 Qu’est-ce qu’on mange ce soir ? (Au hasard)',
    heroAddCustomBtn: '➕ Ajouter ma propre recette',
    heroImageAlt: 'Table de camping dressée devant un van au bord d’un lac suédois au coucher du soleil',

    tabRecipes: '🍳 Recettes',
    tabBonusTips: '💡 Astuces du Campeur',
    pdfBookBtn: '📖 Livre de recettes (PDF)',
    shoppingListBtn: 'Liste de courses',
    searchPlaceholder: 'Chercher une recette ou un ingrédient (ex. papillote, poisson, banane, chili)...',
    searchAriaLabel: 'Rechercher des recettes de camping',
    clearSearchAria: 'Effacer la recherche',
    portionsLabel: 'Portions :',
    portionsShort: 'pers.',
    portionSingular: 'portion',
    portionPlural: 'portions',
    showingRecipesPrefix: 'Affichage de',
    showingRecipesMiddle: 'recettes · Quantités ajustées automatiquement pour',
    showAllRecipes: 'Voir toutes les recettes',
    showAllCount: (c) => `Voir les ${c} recettes`,

    filters: {
      alla: 'Toutes',
      eld: '🔥 Feu de camp & Braises',
      grill: '🥩 Barbecue / Grill',
      gasol: '🍳 Réchaud & Poêle',
      ugn: '🥘 Four / Omnia',
      vandring: '🎒 Rando & Réchaud',
      ingenspis: '🥗 Sans cuisson / Froid',
      dessert: '🍰 Desserts & Snacks',
      favoriter: '❤️ Mes favoris',
    },
    categories: {
      eld: 'Feu de camp & Braises',
      grill: 'Barbecue / Grill',
      gasol: 'Réchaud & Poêle',
      ugn: 'Four / Omnia',
      vandring: 'Rando & Réchaud',
      ingenspis: 'Sans cuisson / Froid',
      dessert: 'Desserts & Snacks',
    },

    emptyFavTitle: 'Aucun favori enregistré pour l’instant',
    emptyFavDesc: 'Appuyez sur le cœur de vos plats préférés pour les retrouver vite en voyage.',
    emptyFilterTitle: 'Aucune recette ne correspond à ce filtre',
    emptyFilterDesc: 'Essayez un autre filtre, effacez la recherche ou ajoutez votre propre recette.',
    addCustomBtnShort: '➕ Ajouter une recette',

    ingredientsCount: (n) => `${n} ingrédients`,
    customRecipeTag: 'Ma recette',
    plusBadge: '👑 Plus',
    unlockWithPlusBtn: '👑 Débloquer avec Plus',
    addToShoppingListBtn: '🛒 Ajouter à la liste',
    addedToListShort: 'Ajouté',
    viewRecipeBtn: 'Voir la recette',
    favAddAria: (t) => `Enregistrer ${t} en favori`,
    favRemoveAria: (t) => `Retirer ${t} des favoris`,
    editBtn: 'Modifier',
    deleteBtn: 'Supprimer',
    confirmDeleteBtn: 'Confirmer',
    closeBtn: 'Fermer',
    portionsHeading: 'Nombre de portions',
    portionsSubheading: 'Les quantités s’adaptent automatiquement (1–6 pers.)',
    decreasePortionsAria: 'Réduire les portions',
    increasePortionsAria: 'Augmenter les portions',
    ingredientsHeading: 'Ingrédients',
    stepsHeading: 'Préparation',
    campTipHeading: 'Astuce Crazy Camper',
    addedToShoppingToastBtn: 'Ajouté à la liste de courses !',
    addRecipeToShoppingBtn: (s) => `🛒 Ajouter à la liste de courses (${s} pers.)`,

    shoppingTitle: 'Liste de courses',
    shoppingEmptySubtitle: 'Prête pour votre prochain arrêt au supermarché',
    shoppingProgress: (l, d) => `${l} restant(s) · ${d} coché(s)`,
    shoppingInputPlaceholder: 'Ajouter un article (ex. Café, Charbon)...',
    shoppingInputAria: 'Ajouter un article à la liste',
    shoppingAddBtnAria: 'Ajouter',
    shoppingEmptyHeading: 'Votre liste de courses est vide',
    shoppingEmptyHint: 'Touchez « 🛒 Ajouter à la liste » sur une recette pour regrouper les ingrédients ici.',
    shoppingCopyBtn: '📋 Copier la liste',
    shoppingCopiedBtn: 'Copié ! Collez dans Notes ou SMS',
    shoppingClearChecked: (n) => `Effacer cochés (${n})`,
    shoppingClearAll: 'Tout vider',
    shoppingRemoveAria: (name) => `Retirer ${name}`,
    shoppingOwnItemSource: 'Article libre',
    shoppingClipboardTitle: '🛒 Liste de courses – Crazy Camper : Cuisine Camping',
    shoppingClipboardChecked: 'Déjà pris :',
    shoppingGroups: {
      'Grönsaker & frukt': 'Fruits & légumes',
      'Kyl & mejeri': 'Frais & produits laitiers',
      'Kött, fisk & vego': 'Viande, poisson & végé',
      'Bröd & övrigt': 'Pain & divers',
      'Skafferi & kryddor': 'Épicerie & épices',
    },

    randomizerTitle: 'Ce soir, on mange...',
    randomizerEmpty: 'Aucune recette ne correspond à vos filtres. Choisissez « Toutes » pour lancer !',
    randomizerOk: 'D’accord',
    randomizerOpenRecipe: 'Ouvrir la recette',
    randomizerUnlockRecipe: '👑 Débloquer la recette',
    randomizerSpinAgain: 'Relancer',
    randomizerPoolHint: (n) => `Tirage parmi ${n} recettes selon vos filtres`,

    bonusTipsKicker: '10 astuces malines en plein air',
    bonusTipsHeading: '💡 Astuces du Campeur',
    bonusTipsSubtitle:
      'Des idées simples et éprouvées pour cuisiner sur les braises, au réchaud ou en randonnée — sans matériel compliqué et avec un minimum de vaisselle.',
    bonusTipNumber: (num, method) => `Astuce ${num} · ${method}`,

    customModalNewTitle: '➕ Ajouter ma propre recette de camping',
    customModalEditTitle: 'Modifier ma recette',
    customModalSubtitle: 'Enregistrée localement — compatible avec les portions & la liste de courses.',
    customErrTitle: 'Veuillez indiquer un nom de recette.',
    customErrIngredients: 'Ajoutez au moins un ingrédient.',
    customErrSteps: 'Ajoutez au moins une étape de préparation.',
    customFieldTitle: 'Nom de la recette *',
    customPlaceholderTitle: 'ex. Crêpes au lard sur le feu',
    customFieldSummary: 'Courte description',
    customPlaceholderSummary: 'Pourquoi ce plat est-il un incontournable en camping ?',
    customDefaultSummary: 'Recette familiale enregistrée dans Crazy Camper : Cuisine Camping.',
    customFieldMethods: 'Méthode de cuisson (un ou plusieurs choix)',
    customFieldTime: 'Temps (minutes)',
    customFieldServings: 'Portions (1–6)',
    customFieldIngredients: (n) => `Ingrédients (pour ${n} pers.) *`,
    customAddRow: 'Ajouter une ligne',
    customPlaceholderAmount: 'Qté',
    customPlaceholderUnit: 'Unité',
    customPlaceholderIng: 'ex. Bœuf haché, Oignon, Pommes de terre...',
    customFieldSteps: 'Préparation (une étape par ligne) *',
    customPlaceholderSteps: 'Faire dorer la viande.\nAjouter les légumes et le liquide.\nLaisser mijoter à couvert.',
    customFieldTip: 'Astuce camping (facultatif)',
    customPlaceholderTip: 'ex. Mélangez les épices dans un petit bocal avant le départ.',
    customCancel: 'Annuler',
    customSaveNew: 'Enregistrer',
    customSaveEdit: 'Enregistrer les modifications',

    installTitle: 'Installer Cuisine Camping',
    installIntro:
      'Ajoutez Cuisine Camping sur votre écran d’accueil pour l’utiliser comme une vraie application, 100 % hors ligne sur l’aire de camping.',
    installNativeBtn: 'Installer l’application',
    installIosHeading: 'iPhone & iPad (Safari) – 2 étapes simples :',
    installIosStep1Prefix: 'Appuyez sur le',
    installIosStep1Bold: 'bouton Partager',
    installIosStep1Suffix: 'en bas de Safari.',
    installIosStep2Prefix: 'Faites défiler, choisissez',
    installIosStep2Bold1: 'Sur l’écran d’accueil',
    installIosStep2Mid: 'puis appuyez sur',
    installIosStep2Bold2: 'Ajouter',
    installAndroidHeading: 'Android (Chrome) & ordinateur :',
    installAndroidBody:
      'Ouvrez le menu du navigateur (⋮ en haut à droite) et choisissez Installer l’application ou Ajouter à l’écran d’accueil.',

    appsTitle: '🎪 La famille Crazy Camper – Apps & Jeux',
    appsSubtitle: 'Outils malins et jeux chaleureux pour camping-car, van, caravane & tente.',
    appsYouAreHere: 'Vous êtes ici',
    priceTag100Free: '100 % Gratuit',
    priceTagFreePlus: 'Gratuit + Options',

    plusPriceDisplay: '~4,99 € (49 SEK)',
    plusKickerActive: 'Plus Actif',
    plusKickerFree: 'Achat unique · Sans abonnement',
    plusTitleActive: '✓ Cuisine Camping Plus est actif',
    plusTitleFree: '👑 Cuisine Camping Plus – ~4,99 € (49 SEK)',
    plusActiveHeading: 'Vous avez un accès complet à toute l’application !',
    plusActiveBody: 'Les 44 recettes de camping, le livre PDF imprimable et vos propres recettes familiales sont débloqués sur cet appareil.',
    plusPrintBookBtn: '📖 Enregistrer le livre (PDF)',
    plusContextKicker: (t) => `Recette Plus · ${t}`,
    plusContextHint: 'Débloquez les ingrédients, les étapes et la liste de courses.',
    plusBenefitsHeading: 'Inclus avec Cuisine Camping Plus',
    plusBenefit1Strong: 'Les 44 recettes de camping débloquées à vie',
    plusBenefit1Rest: '(achat unique – sans abonnement).',
    plusBenefit2Strong: 'Livre de recettes imprimable (Enregistrer en PDF)',
    plusBenefit2Rest: 'à emporter hors ligne dans votre camping-car ou caravane.',
    plusBenefit3Strong: 'Enregistrez vos propres recettes familiales',
    plusBenefit3Rest: 'directement dans l’application.',
    plusBenefit4Strong: 'Bonus offert :',
    plusBenefit4Before: 'Vous recevez un code cadeau personnel directement sur votre reçu après l’achat pour',
    plusBenefit4Highlight: '1 mois gratuit de Campsite Swe Pro',
    plusBenefit4After: 'sur app.crazycamper.org !',
    plusBenefit4Note: '(Valable pour toute nouvelle souscription à un abonnement Campsite Swe Pro)',
    plusCtaBtn: 'Débloquer Cuisine Camping Plus – ~4,99 € (49 SEK)',
    plusStripeMissingNotice:
      'Le lien de paiement Stripe s’ouvre dans un nouvel onglet.',
    plusTrustNote: 'Paiement unique via Stripe · Déblocage immédiat après paiement',
    plusHaveVipCode: 'Vous avez un code cadeau ?',
    plusVipPlaceholder: 'Saisissez votre code',
    plusVipActivateBtn: 'Activer',
    plusVipNotConfigured: 'Les codes cadeaux ne sont pas encore activés dans cet environnement.',
    plusVipEmpty: 'Veuillez d’abord saisir votre code.',
    plusVipInvalid: 'Code invalide. Vérifiez l’orthographe et réessayez.',
    plusReasonCustomRecipe: '➕ L’enregistrement de vos propres recettes familiales est inclus dans Cuisine Camping Plus (~4,99 € / 49 SEK achat unique).',
    plusReasonPdfBook: '📖 Le livre de recettes imprimable (PDF) est inclus dans Cuisine Camping Plus (~4,99 € / 49 SEK achat unique).',
    plusAllAccessText:
      'Vous souhaitez débloquer toutes les apps et tous les jeux de la famille Crazy Camper ? Profitez de notre tarif groupé avantageux avec All-Access Plus et économisez jusqu’à 65 % !',
    plusAllAccessBtn: 'Voir le tarif groupé sur crazycamper.org ↗',
    plusGoogleHeading: 'Vous avez déjà Crazy Camper All-Access Plus ou Campsite Swe Plus ?',
    plusGoogleSignInBtn: 'Continuer avec Google',
    plusGoogleSigningIn: 'Connexion...',
    plusGoogleChecking: 'Vérification du statut Plus...',
    plusGoogleSignedInAs: (email: string) => `Connecté en tant que ${email}`,
    plusGoogleNoPlusFound: 'Aucun abonnement Plus actif n’a encore été trouvé sur ce compte.',
    plusGoogleActiveViaAccount: 'Débloqué automatiquement via votre compte Crazy Camper',
    plusGoogleSignOutBtn: 'Se déconnecter',
    plusGoogleAuthError: 'Impossible de se connecter pour le moment. Veuillez réessayer.',
    headerSignInBtn: 'Se connecter',
    authModalTitle: 'Se connecter à Crazy Camper',
    authModalSubtitle: 'Connectez-vous ou créez un compte avec Google ou par e-mail pour synchroniser votre abonnement Plus.',
    authOrDivider: 'ou',
    authTabSignIn: 'Se connecter',
    authTabSignUp: 'Créer un compte',
    authEmailLabel: 'Adresse e-mail',
    authEmailPlaceholder: 'nom@exemple.fr',
    authPasswordLabel: 'Mot de passe',
    authPasswordPlaceholder: 'Au moins 6 caractères',
    authShowPassword: 'Afficher le mot de passe',
    authHidePassword: 'Masquer le mot de passe',
    authForgotPassword: 'Mot de passe oublié ?',
    authResetSent: (email: string) =>
      `Si un compte existe pour ${email}, un lien de réinitialisation vient d’y être envoyé. Pensez à vérifier vos spams.`,
    authSubmitSignIn: 'Se connecter',
    authSubmitSignUp: 'Créer un compte',
    authSubmitting: 'Veuillez patienter...',
    authErrInvalidEmail: 'Veuillez saisir une adresse e-mail valide.',
    authErrInvalidCredentials: 'Adresse e-mail ou mot de passe incorrect. Vérifiez vos informations.',
    authErrEmailInUse: 'Un compte existe déjà avec cette adresse e-mail. Essayez plutôt de vous connecter.',
    authErrWeakPassword: 'Le mot de passe doit contenir au moins 6 caractères.',
    authErrTooManyRequests: 'Trop de tentatives en peu de temps. Veuillez patienter un instant.',
    authErrNetwork: 'Connexion impossible pour le moment. Vérifiez votre connexion Internet.',
    authErrOperationNotAllowed: 'La connexion par e-mail n’est pas encore activée dans Firebase.',
    authErrMissingEmail: 'Veuillez d’abord saisir votre adresse e-mail.',
    authErrMissingPassword: 'Veuillez d’abord saisir votre mot de passe.',

    toastStripeUnlocked: '🎉 Merci pour votre achat ! Cuisine Camping Plus est actif — les 44 recettes sont débloquées.',
    toastVipUnlocked: '👑 Code activé ! Les 44 recettes de Cuisine Camping Plus sont maintenant débloquées.',
    toastFirebasePlusUnlocked: '👑 Bienvenue ! Cuisine Camping Plus a été débloqué automatiquement via votre compte Crazy Camper.',
    toastAddedIngredients: (title, s) => `Ingrédients de « ${title} » ajoutés (${s} pers.)`,
    toastViewList: 'Voir la liste',
    toastSavedCustom: (title) => `« ${title} » enregistré dans vos recettes !`,
    toastDeletedCustom: 'Votre recette personnelle a été supprimée.',

    footerBrand: '🍳 Crazy Camper : Cuisine Camping',
    footerSub: 'Recettes & planificateur de repas pour camping-car, van, caravane & tente — 8 recettes gratuites + Plus.',
    footerCampsiteLink: 'Trouver votre prochaine aire sur Campsite Swe ↗',

    printKicker: 'Crazy Camper · Livre de recettes hors ligne',
    printTitle: '🍳 Cuisine Camping — Collection complète',
    printSubtitle: (rc, s, tc) =>
      `${rc} recettes de camping adaptées pour ${s} portions + ${tc} astuces pratiques pour camping-car, van, caravane, tente et rando.`,
    printRecipeNum: (n) => `Recette ${n}`,

    minUnit: 'min',
  },

  it: {
    appName: 'Cucina da Campeggio',
    byCrazyCamper: 'di Crazy Camper',
    freeRecipesBadge: '8 ricette gratis',
    plusActiveBadge: '✓ Plus Attivo',
    unlockAllButton: '👑 Sblocca tutte le 44 ricette (~4,99 €)',
    installAppButton: '📲 Installa l’app',
    moreAppsButton: '🎪 Crazy Camper – Altre app e giochi',
    languageLabel: 'Lingua',
    offlineBanner: 'Modalità offline — tutte le ricette, i consigli e la lista della spesa funzionano senza campo.',

    heroMethodsLine: 'Fuoco vivo · Griglia · Fornello a gas · Forno Omnia · Trekking · Piatti freddi',
    heroTitle: 'Cucina più buona in viaggio, sulle braci e sul fornello da campo.',
    heroSubtitle:
      'Ricette selezionate per camper, van, roulotte, tenda e trekking — con dosi scalabili (1–6 porz.), lista della spesa intelligente e consigli pratici per la vita all’aria aperta.',
    heroRandomizerBtn: '🎲 Cosa cuciniamo stasera? (A sorpresa)',
    heroAddCustomBtn: '➕ Aggiungi una tua ricetta',
    heroImageAlt: 'Tavolo da campeggio apparecchiato accanto a un camper vicino a un lago svedese al tramonto',

    tabRecipes: '🍳 Ricette',
    tabBonusTips: '💡 Consigli del Camperista',
    pdfBookBtn: '📖 Ricettario (PDF)',
    shoppingListBtn: 'Lista spesa',
    searchPlaceholder: 'Cerca ricetta o ingrediente (es. cartoccio, pesce, banane, chili, uova)...',
    searchAriaLabel: 'Cerca ricette da campeggio',
    clearSearchAria: 'Cancella ricerca',
    portionsLabel: 'Porzioni:',
    portionsShort: 'porz.',
    portionSingular: 'porzione',
    portionPlural: 'porzioni',
    showingRecipesPrefix: 'Mostrando',
    showingRecipesMiddle: 'ricette · Gli ingredienti si adattano automaticamente per',
    showAllRecipes: 'Mostra tutte le ricette',
    showAllCount: (c) => `Mostra tutte le ${c} ricette`,

    filters: {
      alla: 'Tutte',
      eld: '🔥 Fuoco vivo & Braci',
      grill: '🥩 Griglia / BBQ',
      gasol: '🍳 Fornello & Padella',
      ugn: '🥘 Forno / Omnia',
      vandring: '🎒 Trekking & Fornelletto',
      ingenspis: '🥗 Senza fornello / Freddo',
      dessert: '🍰 Dolci & Snack',
      favoriter: '❤️ I miei preferiti',
    },
    categories: {
      eld: 'Fuoco vivo & Braci',
      grill: 'Griglia / BBQ',
      gasol: 'Fornello & Padella',
      ugn: 'Forno / Omnia',
      vandring: 'Trekking & Fornelletto',
      ingenspis: 'Senza fornello / Freddo',
      dessert: 'Dolci & Snack',
    },

    emptyFavTitle: 'Nessun preferito salvato ancora',
    emptyFavDesc: 'Tocca il cuore sui tuoi piatti preferiti per ritrovarli al volo in viaggio.',
    emptyFilterTitle: 'Nessuna ricetta trovata per questo filtro',
    emptyFilterDesc: 'Prova un altro filtro, svuota la ricerca o aggiungi una tua ricetta da campeggio.',
    addCustomBtnShort: '➕ Aggiungi la tua ricetta',

    ingredientsCount: (n) => `${n} ingredienti`,
    customRecipeTag: 'Mia ricetta',
    plusBadge: '👑 Plus',
    unlockWithPlusBtn: '👑 Sblocca con Plus',
    addToShoppingListBtn: '🛒 Aggiungi alla lista',
    addedToListShort: 'Aggiunto',
    viewRecipeBtn: 'Apri ricetta',
    favAddAria: (t) => `Salva ${t} nei preferiti`,
    favRemoveAria: (t) => `Rimuovi ${t} dai preferiti`,
    editBtn: 'Modifica',
    deleteBtn: 'Elimina',
    confirmDeleteBtn: 'Conferma',
    closeBtn: 'Chiudi',
    portionsHeading: 'Numero di porzioni',
    portionsSubheading: 'Gli ingredienti si aggiornano automaticamente (1–6 porz.)',
    decreasePortionsAria: 'Riduci porzioni',
    increasePortionsAria: 'Aumenta porzioni',
    ingredientsHeading: 'Ingredienti',
    stepsHeading: 'Preparazione',
    campTipHeading: 'Consiglio Crazy Camper',
    addedToShoppingToastBtn: 'Aggiunto alla lista della spesa!',
    addRecipeToShoppingBtn: (s) => `🛒 Aggiungi ingredienti alla lista (${s} porz.)`,

    shoppingTitle: 'Lista della spesa',
    shoppingEmptySubtitle: 'Pronta per la prossima sosta al supermercato',
    shoppingProgress: (l, d) => `${l} da comprare · ${d} spuntati`,
    shoppingInputPlaceholder: 'Aggiungi articolo (es. Caffè, Carbonella)...',
    shoppingInputAria: 'Aggiungi articolo alla lista',
    shoppingAddBtnAria: 'Aggiungi',
    shoppingEmptyHeading: 'La lista della spesa è vuota',
    shoppingEmptyHint: 'Tocca "🛒 Aggiungi alla lista" su qualsiasi ricetta per unire qui gli ingredienti.',
    shoppingCopyBtn: '📋 Copia lista della spesa',
    shoppingCopiedBtn: 'Copiata! Incolla in Note o WhatsApp',
    shoppingClearChecked: (n) => `Rimuovi spuntati (${n})`,
    shoppingClearAll: 'Svuota lista',
    shoppingRemoveAria: (name) => `Rimuovi ${name}`,
    shoppingOwnItemSource: 'Articolo libero',
    shoppingClipboardTitle: '🛒 Lista della spesa – Crazy Camper: Cucina da Campeggio',
    shoppingClipboardChecked: 'Presi:',
    shoppingGroups: {
      'Grönsaker & frukt': 'Frutta e verdura',
      'Kyl & mejeri': 'Fresco e latticini',
      'Kött, fisk & vego': 'Carne, pesce e veg',
      'Bröd & övrigt': 'Pane e altro',
      'Skafferi & kryddor': 'Dispensa e spezie',
    },

    randomizerTitle: 'Stasera mangiamo...',
    randomizerEmpty: 'Nessuna ricetta corrisponde ai filtri. Scegli "Tutte" per estrarre a sorte!',
    randomizerOk: 'Ok',
    randomizerOpenRecipe: 'Apri ricetta',
    randomizerUnlockRecipe: '👑 Sblocca ricetta',
    randomizerSpinAgain: 'Riprova',
    randomizerPoolHint: (n) => `Sorteggio tra ${n} ricette in base ai filtri`,

    bonusTipsKicker: '10 trucchi furbi per la vita outdoor',
    bonusTipsHeading: '💡 Consigli del Camperista',
    bonusTipsSubtitle:
      'Trucchi semplici e collaudati per cucinare sulle braci, sul fornello o in escursione — senza attrezzatura complicata e con pochissimi piatti da lavare.',
    bonusTipNumber: (num, method) => `Consiglio ${num} · ${method}`,

    customModalNewTitle: '➕ Aggiungi la tua ricetta da campeggio',
    customModalEditTitle: 'Modifica la tua ricetta',
    customModalSubtitle: 'Salvata sul dispositivo — funziona con dosi scalabili e lista della spesa.',
    customErrTitle: 'Inserisci un nome per la ricetta.',
    customErrIngredients: 'Aggiungi almeno un ingrediente.',
    customErrSteps: 'Inserisci almeno un passaggio di preparazione.',
    customFieldTitle: 'Nome della ricetta *',
    customPlaceholderTitle: 'es. Pasta al tonno della nonna in camper',
    customFieldSummary: 'Breve descrizione',
    customPlaceholderSummary: 'Perché questo piatto è un preferito in campeggio?',
    customDefaultSummary: 'Ricetta di famiglia salvata in Crazy Camper: Cucina da Campeggio.',
    customFieldMethods: 'Metodo di cottura (scegli uno o più)',
    customFieldTime: 'Tempo (minuti)',
    customFieldServings: 'Porzioni (1–6)',
    customFieldIngredients: (n) => `Ingredienti (per ${n} porz.) *`,
    customAddRow: 'Aggiungi riga',
    customPlaceholderAmount: 'Qtà',
    customPlaceholderUnit: 'Unità',
    customPlaceholderIng: 'es. Carne macinata, Cipolla, Patate...',
    customFieldSteps: 'Preparazione (un passaggio per riga) *',
    customPlaceholderSteps: 'Rosola la carne in padella.\nAggiungi verdure e liquido.\nCuoci coperto finché è tenero.',
    customFieldTip: 'Consiglio campeggio (opzionale)',
    customPlaceholderTip: 'es. Prepara il mix di spezie a casa in un barattolino.',
    customCancel: 'Annulla',
    customSaveNew: 'Salva ricetta',
    customSaveEdit: 'Salva modifiche',

    installTitle: 'Installa Cucina da Campeggio',
    installIntro:
      'Aggiungi Cucina da Campeggio alla schermata Home per aprirla come una vera app e usarla completamente offline in campeggio — anche senza segnale.',
    installNativeBtn: 'Installa app ora',
    installIosHeading: 'iPhone & iPad (Safari) – 2 semplici passaggi:',
    installIosStep1Prefix: 'Tocca il',
    installIosStep1Bold: 'pulsante Condividi',
    installIosStep1Suffix: 'in basso in Safari.',
    installIosStep2Prefix: 'Scorri in basso, scegli',
    installIosStep2Bold1: 'Aggiungi alla schermata Home',
    installIosStep2Mid: 'e tocca',
    installIosStep2Bold2: 'Aggiungi',
    installAndroidHeading: 'Android (Chrome) & computer:',
    installAndroidBody:
      'Apri il menu del browser (⋮ in alto a destra) e seleziona Installa app o Aggiungi a schermata Home.',

    appsTitle: '🎪 La famiglia Crazy Camper – App & Giochi',
    appsSubtitle: 'Strumenti furbi e giochi rilassanti per camper, van, roulotte e tenda.',
    appsYouAreHere: 'Sei qui',
    priceTag100Free: '100% Gratis',
    priceTagFreePlus: 'Gratis + Extra',

    plusPriceDisplay: '~4,99 € (49 SEK)',
    plusKickerActive: 'Plus Attivo',
    plusKickerFree: 'Acquisto unico · Nessun abbonamento',
    plusTitleActive: '✓ Cucina da Campeggio Plus è attivo',
    plusTitleFree: '👑 Cucina da Campeggio Plus – ~4,99 € (49 SEK)',
    plusActiveHeading: 'Hai accesso completo a tutta Cucina da Campeggio!',
    plusActiveBody: 'Tutte le 44 ricette da campeggio, il ricettario PDF stampabile e le tue ricette di famiglia sono sbloccati su questo dispositivo.',
    plusPrintBookBtn: '📖 Salva Ricettario (PDF)',
    plusContextKicker: (t) => `Ricetta Plus · ${t}`,
    plusContextHint: 'Sblocca ingredienti, preparazione passo passo e lista della spesa.',
    plusBenefitsHeading: 'Cosa ottieni con Cucina da Campeggio Plus',
    plusBenefit1Strong: 'Tutte le 44 ricette da campeggio sbloccate per sempre',
    plusBenefit1Rest: '(acquisto unico – nessun abbonamento).',
    plusBenefit2Strong: 'Ricettario stampabile (Salva come PDF)',
    plusBenefit2Rest: 'da portare offline in camper o roulotte.',
    plusBenefit3Strong: 'Salva le tue ricette di famiglia',
    plusBenefit3Rest: 'direttamente nell’app.',
    plusBenefit4Strong: 'Bonus incluso:',
    plusBenefit4Before: 'Ricevi un codice personale direttamente nella ricevuta dopo l’acquisto che offre',
    plusBenefit4Highlight: '1 mese gratis di Campsite Swe Pro',
    plusBenefit4After: 'su app.crazycamper.org!',
    plusBenefit4Note: '(Valido all’attivazione di un nuovo abbonamento Campsite Swe Pro)',
    plusCtaBtn: 'Sblocca Cucina da Campeggio Plus – ~4,99 € (49 SEK)',
    plusStripeMissingNotice:
      'Il link di pagamento di Stripe si apre in una nuova finestra.',
    plusTrustNote: 'Pagamento unico tramite Stripe · Sblocco immediato dopo il pagamento',
    plusHaveVipCode: 'Hai un codice promozionale?',
    plusVipPlaceholder: 'Inserisci il tuo codice',
    plusVipActivateBtn: 'Attiva',
    plusVipNotConfigured: 'I codici non sono ancora attivi in questo ambiente.',
    plusVipEmpty: 'Inserisci prima il tuo codice.',
    plusVipInvalid: 'Codice non valido. Controlla e riprova.',
    plusReasonCustomRecipe: '➕ Salvare le tue ricette di famiglia nell’app è incluso in Cucina da Campeggio Plus (~4,99 € / 49 SEK una tantum).',
    plusReasonPdfBook: '📖 Il Ricettario stampabile offline (PDF) è incluso in Cucina da Campeggio Plus (~4,99 € / 49 SEK una tantum).',
    plusAllAccessText:
      'Vuoi sbloccare tutte le app e i giochi della famiglia Crazy Camper? Approfitta del nostro vantaggioso prezzo pacchetto con All-Access Plus e risparmia fino al 65%!',
    plusAllAccessBtn: 'Vedi il prezzo pacchetto su crazycamper.org ↗',
    plusGoogleHeading: 'Hai già Crazy Camper All-Access Plus o Campsite Swe Plus?',
    plusGoogleSignInBtn: 'Continua con Google',
    plusGoogleSigningIn: 'Accesso in corso...',
    plusGoogleChecking: 'Verifica stato Plus...',
    plusGoogleSignedInAs: (email: string) => `Accesso effettuato come ${email}`,
    plusGoogleNoPlusFound: 'Nessun abbonamento Plus attivo trovato su questo account.',
    plusGoogleActiveViaAccount: 'Sbloccato automaticamente tramite il tuo account Crazy Camper',
    plusGoogleSignOutBtn: 'Esci',
    plusGoogleAuthError: 'Impossibile accedere al momento. Riprova.',
    headerSignInBtn: 'Accedi',
    authModalTitle: 'Accedi a Crazy Camper',
    authModalSubtitle: 'Accedi o crea un account con Google o e-mail per sincronizzare il tuo abbonamento Plus.',
    authOrDivider: 'oppure',
    authTabSignIn: 'Accedi',
    authTabSignUp: 'Crea account',
    authEmailLabel: 'Indirizzo e-mail',
    authEmailPlaceholder: 'nome@esempio.it',
    authPasswordLabel: 'Password',
    authPasswordPlaceholder: 'Almeno 6 caratteri',
    authShowPassword: 'Mostra password',
    authHidePassword: 'Nascondi password',
    authForgotPassword: 'Password dimenticata?',
    authResetSent: (email: string) =>
      `Se esiste un account per ${email}, abbiamo inviato un link di reimpostazione. Controlla anche la posta indesiderata.`,
    authSubmitSignIn: 'Accedi',
    authSubmitSignUp: 'Crea account',
    authSubmitting: 'Attendi...',
    authErrInvalidEmail: 'Inserisci un indirizzo e-mail valido.',
    authErrInvalidCredentials: 'E-mail o password non corretti. Controlla i dati e riprova.',
    authErrEmailInUse: 'Esiste già un account con questa e-mail. Prova ad accedere.',
    authErrWeakPassword: 'La password deve contenere almeno 6 caratteri.',
    authErrTooManyRequests: 'Troppi tentativi in poco tempo. Attendi qualche istante e riprova.',
    authErrNetwork: 'Impossibile raggiungere il servizio di accesso. Controlla la connessione.',
    authErrOperationNotAllowed: 'L’accesso con e-mail non è ancora abilitato in Firebase.',
    authErrMissingEmail: 'Inserisci prima il tuo indirizzo e-mail.',
    authErrMissingPassword: 'Inserisci prima la tua password.',

    toastStripeUnlocked: '🎉 Grazie per l’acquisto! Cucina da Campeggio Plus è attivo — tutte le 44 ricette sono sbloccate.',
    toastVipUnlocked: '👑 Codice attivato! Tutte le 44 ricette di Cucina da Campeggio Plus sono sbloccate.',
    toastFirebasePlusUnlocked: '👑 Benvenuto! Cucina da Campeggio Plus è stato sbloccato automaticamente tramite il tuo account Crazy Camper.',
    toastAddedIngredients: (title, s) => `Ingredienti di "${title}" aggiunti (${s} porz.)`,
    toastViewList: 'Vedi lista',
    toastSavedCustom: (title) => `"${title}" salvata nelle tue ricette!`,
    toastDeletedCustom: 'La tua ricetta è stata eliminata.',

    footerBrand: '🍳 Crazy Camper: Cucina da Campeggio',
    footerSub: 'Ricettario e pianificatore pasti per camper, van, roulotte e tenda — 8 ricette gratis + Plus.',
    footerCampsiteLink: 'Trova la tua prossima area sosta su Campsite Swe ↗',

    printKicker: 'Crazy Camper · Ricettario Offline',
    printTitle: '🍳 Cucina da Campeggio — Raccolta Completa',
    printSubtitle: (rc, s, tc) =>
      `${rc} ricette da campeggio adattate per ${s} porzioni + ${tc} consigli pratici per camper, van, roulotte, tenda e trekking.`,
    printRecipeNum: (n) => `Ricetta ${n}`,

    minUnit: 'min',
  },

  es: {
    appName: 'Cocina Camper',
    byCrazyCamper: 'de Crazy Camper',
    freeRecipesBadge: '8 recetas gratis',
    plusActiveBadge: '✓ Plus Activo',
    unlockAllButton: '👑 Desbloquear las 44 recetas (~4,99 €)',
    installAppButton: '📲 Instalar app',
    moreAppsButton: '🎪 Crazy Camper – Más apps y juegos',
    languageLabel: 'Idioma',
    offlineBanner: 'Modo sin conexión — todas las recetas, consejos y tu lista de la compra funcionan sin cobertura.',

    heroMethodsLine: 'Fuego abierto · Parrilla · Cocina de gas · Horno Omnia · Hornillo · Sin fuego',
    heroTitle: 'Comida más rica en ruta, sobre brasas y en hornillo de camping.',
    heroSubtitle:
      'Recetas seleccionadas para autocaravana, furgo camper, caravana, tienda y senderismo — con raciones ajustables (1–6 pers.), lista de la compra inteligente y trucos de acampada.',
    heroRandomizerBtn: '🎲 ¿Qué cenamos hoy? (Al azar)',
    heroAddCustomBtn: '➕ Añadir mi propia receta',
    heroImageAlt: 'Mesa de camping servida junto a una furgoneta camper frente a un lago sueco al atardecer',

    tabRecipes: '🍳 Recetas',
    tabBonusTips: '💡 Trucos del Campista',
    pdfBookBtn: '📖 Recetario (PDF)',
    shoppingListBtn: 'Lista de compra',
    searchPlaceholder: 'Buscar receta o ingrediente (ej. papel aluminio, pescado, plátano, chili)...',
    searchAriaLabel: 'Buscar recetas de camping',
    clearSearchAria: 'Borrar búsqueda',
    portionsLabel: 'Raciones:',
    portionsShort: 'rac.',
    portionSingular: 'ración',
    portionPlural: 'raciones',
    showingRecipesPrefix: 'Mostrando',
    showingRecipesMiddle: 'recetas · Ingredientes ajustados automáticamente para',
    showAllRecipes: 'Ver todas las recetas',
    showAllCount: (c) => `Ver las ${c} recetas`,

    filters: {
      alla: 'Todas',
      eld: '🔥 Fuego abierto & Brasas',
      grill: '🥩 Parrilla / Barbacoa',
      gasol: '🍳 Cocina de gas & Sartén',
      ugn: '🥘 Horno / Omnia',
      vandring: '🎒 Senderismo & Hornillo',
      ingenspis: '🥗 Sin fuego / Frío',
      dessert: '🍰 Postres & Snacks',
      favoriter: '❤️ Mis favoritos',
    },
    categories: {
      eld: 'Fuego abierto & Brasas',
      grill: 'Parrilla / Barbacoa',
      gasol: 'Cocina de gas & Sartén',
      ugn: 'Horno / Omnia',
      vandring: 'Senderismo & Hornillo',
      ingenspis: 'Sin fuego / Frío',
      dessert: 'Postres & Snacks',
    },

    emptyFavTitle: 'Aún no tienes favoritos guardados',
    emptyFavDesc: 'Pulsa el corazón en tus platos preferidos para tenerlos siempre a mano en ruta.',
    emptyFilterTitle: 'Ninguna receta coincide con tu filtro',
    emptyFilterDesc: 'Prueba otro filtro, limpia la búsqueda o añade tu propia receta de camping.',
    addCustomBtnShort: '➕ Añadir mi receta',

    ingredientsCount: (n) => `${n} ingredientes`,
    customRecipeTag: 'Mi receta',
    plusBadge: '👑 Plus',
    unlockWithPlusBtn: '👑 Desbloquear con Plus',
    addToShoppingListBtn: '🛒 Añadir a la lista',
    addedToListShort: 'Añadido',
    viewRecipeBtn: 'Ver receta',
    favAddAria: (t) => `Guardar ${t} en favoritos`,
    favRemoveAria: (t) => `Quitar ${t} de favoritos`,
    editBtn: 'Editar',
    deleteBtn: 'Eliminar',
    confirmDeleteBtn: 'Confirmar',
    closeBtn: 'Cerrar',
    portionsHeading: 'Número de raciones',
    portionsSubheading: 'Los ingredientes se recalculan automáticamente (1–6 rac.)',
    decreasePortionsAria: 'Reducir raciones',
    increasePortionsAria: 'Aumentar raciones',
    ingredientsHeading: 'Ingredientes',
    stepsHeading: 'Preparación',
    campTipHeading: 'Truco Crazy Camper',
    addedToShoppingToastBtn: '¡Añadido a la lista de la compra!',
    addRecipeToShoppingBtn: (s) => `🛒 Añadir ingredientes a la lista (${s} rac.)`,

    shoppingTitle: 'Lista de la compra',
    shoppingEmptySubtitle: 'Lista para tu próxima parada en el supermercado',
    shoppingProgress: (l, d) => `${l} por comprar · ${d} marcados`,
    shoppingInputPlaceholder: 'Añadir artículo (ej. Café, Carbón)...',
    shoppingInputAria: 'Añadir artículo a la lista',
    shoppingAddBtnAria: 'Añadir',
    shoppingEmptyHeading: 'Tu lista de la compra está vacía',
    shoppingEmptyHint: 'Pulsa «🛒 Añadir a la lista» en cualquier receta y los ingredientes se agruparán aquí automáticamente.',
    shoppingCopyBtn: '📋 Copiar lista de compra',
    shoppingCopiedBtn: '¡Copiada! Pégala en Notas o WhatsApp',
    shoppingClearChecked: (n) => `Borrar marcados (${n})`,
    shoppingClearAll: 'Vaciar lista',
    shoppingRemoveAria: (name) => `Quitar ${name}`,
    shoppingOwnItemSource: 'Artículo propio',
    shoppingClipboardTitle: '🛒 Lista de la compra – Crazy Camper: Cocina Camper',
    shoppingClipboardChecked: 'Marcados:',
    shoppingGroups: {
      'Grönsaker & frukt': 'Frutas y verduras',
      'Kyl & mejeri': 'Refrigerados y lácteos',
      'Kött, fisk & vego': 'Carne, pescado y veg',
      'Bröd & övrigt': 'Pan y varios',
      'Skafferi & kryddor': 'Despensa y especias',
    },

    randomizerTitle: 'Esta noche cenamos...',
    randomizerEmpty: 'No hay recetas con estos filtros. Elige «Todas» para probar suerte.',
    randomizerOk: 'Vale',
    randomizerOpenRecipe: 'Abrir receta',
    randomizerUnlockRecipe: '👑 Desbloquear receta',
    randomizerSpinAgain: 'Girar otra vez',
    randomizerPoolHint: (n) => `Eligiendo al azar entre ${n} recetas filtradas`,

    bonusTipsKicker: '10 trucos geniales al aire libre',
    bonusTipsHeading: '💡 Trucos del Campista',
    bonusTipsSubtitle:
      'Trucos sencillos y probados para cocinar sobre brasas, fuego, cocina de gas o en ruta de senderismo — sin complicaciones y con pocos cacharros.',
    bonusTipNumber: (num, method) => `Truco ${num} · ${method}`,

    customModalNewTitle: '➕ Añadir tu propia receta camper',
    customModalEditTitle: 'Editar tu receta',
    customModalSubtitle: 'Se guarda en tu dispositivo y funciona con las raciones y la lista de compra.',
    customErrTitle: 'Escribe un nombre para la receta.',
    customErrIngredients: 'Añade al menos un ingrediente.',
    customErrSteps: 'Escribe al menos un paso de preparación.',
    customFieldTitle: 'Nombre de la receta *',
    customPlaceholderTitle: 'ej. Tortilla camper de la abuela',
    customFieldSummary: 'Breve descripción',
    customPlaceholderSummary: '¿Por qué es un plato estrella en tus viajes?',
    customDefaultSummary: 'Receta familiar guardada en Crazy Camper: Cocina Camper.',
    customFieldMethods: 'Método de cocina (elige uno o varios)',
    customFieldTime: 'Tiempo (minutos)',
    customFieldServings: 'Raciones (1–6)',
    customFieldIngredients: (n) => `Ingredientes (para ${n} rac.) *`,
    customAddRow: 'Añadir fila',
    customPlaceholderAmount: 'Cant.',
    customPlaceholderUnit: 'Unidad',
    customPlaceholderIng: 'ej. Carne picada, Cebolla, Patatas...',
    customFieldSteps: 'Preparación (un paso por línea) *',
    customPlaceholderSteps: 'Dora la carne en la sartén.\nAñade las verduras y el líquido.\nCuece tapado hasta que esté tierno.',
    customFieldTip: 'Truco camper (opcional)',
    customPlaceholderTip: 'ej. Mezcla las especias en un tarrito antes de salir de casa.',
    customCancel: 'Cancelar',
    customSaveNew: 'Guardar receta',
    customSaveEdit: 'Guardar cambios',

    installTitle: 'Instalar Cocina Camper',
    installIntro:
      'Añade Cocina Camper a tu pantalla de inicio para abrirla como una app real y usarla 100 % sin conexión en el área o camping — incluso sin señal.',
    installNativeBtn: 'Instalar app ahora',
    installIosHeading: 'iPhone y iPad (Safari) – 2 pasos sencillos:',
    installIosStep1Prefix: 'Pulsa el',
    installIosStep1Bold: 'botón Compartir',
    installIosStep1Suffix: 'abajo en Safari.',
    installIosStep2Prefix: 'Desliza hacia abajo, elige',
    installIosStep2Bold1: 'Añadir a pantalla de inicio',
    installIosStep2Mid: 'y pulsa',
    installIosStep2Bold2: 'Añadir',
    installAndroidHeading: 'Android (Chrome) y ordenador:',
    installAndroidBody:
      'Abre el menú del navegador (⋮ arriba a la derecha) y elige Instalar aplicación o Añadir a la pantalla de inicio.',

    appsTitle: '🎪 La familia Crazy Camper – Apps y Juegos',
    appsSubtitle: 'Herramientas prácticas y juegos acogedores para autocaravana, camper, caravana y tienda.',
    appsYouAreHere: 'Estás aquí',
    priceTag100Free: '100 % Gratis',
    priceTagFreePlus: 'Gratis + Extras',

    plusPriceDisplay: '~4,99 € (49 SEK)',
    plusKickerActive: 'Plus Activo',
    plusKickerFree: 'Pago único · Sin suscripciones',
    plusTitleActive: '✓ Cocina Camper Plus está activo',
    plusTitleFree: '👑 Cocina Camper Plus – ~4,99 € (49 SEK)',
    plusActiveHeading: '¡Tienes acceso completo a toda Cocina Camper!',
    plusActiveBody: 'Las 44 recetas de camping, el recetario imprimible en PDF y tus recetas familiares están desbloqueados en este dispositivo.',
    plusPrintBookBtn: '📖 Guardar Recetario (PDF)',
    plusContextKicker: (t) => `Receta Plus · ${t}`,
    plusContextHint: 'Desbloquea ingredientes, pasos detallados y lista de compra.',
    plusBenefitsHeading: 'Qué incluye Cocina Camper Plus',
    plusBenefit1Strong: 'Las 44 recetas de camping desbloqueadas para siempre',
    plusBenefit1Rest: '(pago único – sin suscripciones).',
    plusBenefit2Strong: 'Recetario imprimible (Guardar como PDF)',
    plusBenefit2Rest: 'para llevarlo sin conexión en tu autocaravana o caravana.',
    plusBenefit3Strong: 'Guarda tus propias recetas familiares',
    plusBenefit3Rest: 'directamente en la app.',
    plusBenefit4Strong: 'Regalo incluido:',
    plusBenefit4Before: 'Recibirás un código personal directamente en tu recibo tras la compra con',
    plusBenefit4Highlight: '1 mes gratis de Campsite Swe Pro',
    plusBenefit4After: 'en app.crazycamper.org!',
    plusBenefit4Note: '(Válido al iniciar una nueva suscripción a Campsite Swe Pro)',
    plusCtaBtn: 'Desbloquear Cocina Camper Plus – ~4,99 € (49 SEK)',
    plusStripeMissingNotice:
      'El enlace de pago de Stripe se abre en una nueva pestaña.',
    plusTrustNote: 'Pago único con Stripe · Se desbloquea al instante tras pagar',
    plusHaveVipCode: '¿Tienes un código promocional?',
    plusVipPlaceholder: 'Introduce tu código',
    plusVipActivateBtn: 'Activar',
    plusVipNotConfigured: 'Los códigos no están activados en este entorno todavía.',
    plusVipEmpty: 'Introduce primero tu código.',
    plusVipInvalid: 'Código no válido. Revisa cómo está escrito e inténtalo de nuevo.',
    plusReasonCustomRecipe: '➕ Guardar tus propias recetas familiares en la app está incluido en Cocina Camper Plus (~4,99 € / 49 SEK pago único).',
    plusReasonPdfBook: '📖 El Recetario imprimible sin conexión (PDF) está incluido en Cocina Camper Plus (~4,99 € / 49 SEK pago único).',
    plusAllAccessText:
      '¿Quieres desbloquear todas las apps y juegos de la familia Crazy Camper? ¡Aprovecha nuestro ventajoso precio de paquete con All-Access Plus y ahorra hasta un 65 %!',
    plusAllAccessBtn: 'Ver precio del paquete en crazycamper.org ↗',
    plusGoogleHeading: '¿Ya tienes Crazy Camper All-Access Plus o Campsite Swe Plus?',
    plusGoogleSignInBtn: 'Continuar con Google',
    plusGoogleSigningIn: 'Iniciando sesión...',
    plusGoogleChecking: 'Comprobando estado Plus...',
    plusGoogleSignedInAs: (email: string) => `Sesión iniciada como ${email}`,
    plusGoogleNoPlusFound: 'Todavía no se encontró una suscripción Plus activa en esta cuenta.',
    plusGoogleActiveViaAccount: 'Desbloqueado automáticamente con tu cuenta de Crazy Camper',
    plusGoogleSignOutBtn: 'Cerrar sesión',
    plusGoogleAuthError: 'No se pudo iniciar sesión ahora mismo. Inténtalo de nuevo.',
    headerSignInBtn: 'Iniciar sesión',
    authModalTitle: 'Iniciar sesión en Crazy Camper',
    authModalSubtitle: 'Inicia sesión o crea una cuenta con Google o correo electrónico para sincronizar tu suscripción Plus.',
    authOrDivider: 'o',
    authTabSignIn: 'Iniciar sesión',
    authTabSignUp: 'Crear cuenta',
    authEmailLabel: 'Correo electrónico',
    authEmailPlaceholder: 'nombre@ejemplo.es',
    authPasswordLabel: 'Contraseña',
    authPasswordPlaceholder: 'Mínimo 6 caracteres',
    authShowPassword: 'Mostrar contraseña',
    authHidePassword: 'Ocultar contraseña',
    authForgotPassword: '¿Has olvidado tu contraseña?',
    authResetSent: (email: string) =>
      `Si existe una cuenta para ${email}, hemos enviado un enlace para restablecer la contraseña. Revisa también la carpeta de spam.`,
    authSubmitSignIn: 'Iniciar sesión',
    authSubmitSignUp: 'Crear cuenta',
    authSubmitting: 'Espera...',
    authErrInvalidEmail: 'Introduce un correo electrónico válido.',
    authErrInvalidCredentials: 'Correo electrónico o contraseña incorrectos. Revisa tus datos e inténtalo de nuevo.',
    authErrEmailInUse: 'Ya existe una cuenta con este correo electrónico. Prueba a iniciar sesión.',
    authErrWeakPassword: 'La contraseña debe tener al menos 6 caracteres.',
    authErrTooManyRequests: 'Demasiados intentos seguidos. Espera un momento e inténtalo de nuevo.',
    authErrNetwork: 'No se pudo conectar ahora mismo. Comprueba tu conexión a Internet.',
    authErrOperationNotAllowed: 'El inicio de sesión con correo aún no está activado en Firebase.',
    authErrMissingEmail: 'Introduce primero tu correo electrónico.',
    authErrMissingPassword: 'Introduce primero tu contraseña.',

    toastStripeUnlocked: '🎉 ¡Gracias por tu compra! Cocina Camper Plus está activo — las 44 recetas están desbloqueadas.',
    toastVipUnlocked: '👑 ¡Código activado! Las 44 recetas de Cocina Camper Plus ya están desbloqueadas.',
    toastFirebasePlusUnlocked: '👑 ¡Bienvenido! Cocina Camper Plus se ha desbloqueado automáticamente con tu cuenta de Crazy Camper.',
    toastAddedIngredients: (title, s) => `Ingredientes de «${title}» añadidos (${s} rac.)`,
    toastViewList: 'Ver lista',
    toastSavedCustom: (title) => `¡«${title}» guardada en tus recetas camper!`,
    toastDeletedCustom: 'Tu receta personal ha sido eliminada.',

    footerBrand: '🍳 Crazy Camper: Cocina Camper',
    footerSub: 'Recetario y planificador de comidas para autocaravana, furgo, caravana y tienda — 8 recetas gratis + Plus.',
    footerCampsiteLink: 'Encuentra tu próxima área en Campsite Swe ↗',

    printKicker: 'Crazy Camper · Recetario Sin Conexión',
    printTitle: '🍳 Cocina Camper — Colección Completa',
    printSubtitle: (rc, s, tc) =>
      `${rc} recetas de camping ajustadas para ${s} raciones + ${tc} trucos prácticos para autocaravana, camper, caravana, tienda y senderismo.`,
    printRecipeNum: (n) => `Receta ${n}`,

    minUnit: 'min',
  },
};
