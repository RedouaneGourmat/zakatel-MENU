import { ref, computed } from 'vue'

export type Language = 'fr' | 'ar' | 'en'

const LANG_STORAGE_KEY = 'espace_zakatel_lang'

function getInitialLang(): Language {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem(LANG_STORAGE_KEY)
    if (stored === 'fr' || stored === 'ar' || stored === 'en') {
      return stored
    }
  }
  return 'fr'
}

const currentLang = ref<Language>(getInitialLang())
// Controls whether the language selection step is currently active
const isLanguageStepOpen = ref(typeof window !== 'undefined' ? !localStorage.getItem(LANG_STORAGE_KEY) : true)

export const translations = {
  fr: {
    welcome: 'Bienvenue chez Espace Zakatel',
    subtitle: 'Cafétéria & Restaurant • Le plaisir de vous servir',
    selectLanguage: 'Choisissez Votre Langue',
    selectLanguageDesc: 'Sélectionnez votre langue pour continuer vers le menu',
    categoriesTitle: 'Nos Catégories',
    categoriesSubtitle: 'Touchez une spécialité pour voir les plats',
    stepLang: '1. Langue',
    stepCat: '2. Catégories',
    stepItems: '3. Plats',
    all: 'Tout',
    restaurant: 'Restaurant',
    cafeteria: 'Cafétéria',
    backToCategories: '← Catégories',
    backToAllCategories: '← Toutes les catégories',
    cart: 'Panier',
    close: 'Fermer ',
    closeWithoutAdd: '✕ Fermer sans ajouter',
    add: 'Ajouter',
    addToOrder: 'Ajouter à la commande',
    choices: 'choix',
    choicesAvailable: 'choix disponibles',
    viewMenu: 'Voir le menu',
    from: 'Dès',
    tapForDetails: 'Touchez pour voir les détails',
    recipeIngredients: 'Ingrédients & Recette',
    specialInstructions: 'Instructions spéciales (optionnel)',
    specialInstructionsPlaceholder: 'Ex: Sans oignon, bien cuit...',
    searchPlaceholder: 'Rechercher un plat, pizza, tajine, boisson...',
    searchResults: 'Résultats pour',
    noResults: 'Aucun plat ne correspond à votre recherche',
    viewAllMenu: 'Voir tout le menu',
    popular: 'Populaires',
    veggie: 'Végétarien',
    allDishes: 'Tous les plats',
    cartTitle: 'Récapitulatif de Commande',
    articlesSelected: 'article(s) sélectionné(s)',
    emptyCartTitle: 'Votre panier est vide',
    emptyCartDesc: 'Ajoutez des plats ou boissons pour préparer votre commande.',
    tableNumber: 'Numéro de Table / Emplacement',
    tablePlaceholder: 'Ex: Table 12, Terrasse, Salon...',
    notes: 'Remarques globales',
    notesPlaceholder: 'Ex: Tout servir ensemble, pain chaud...',
    totalToPay: 'Total à Régler',
    sendWhatsApp: 'Transmettre la Commande',
    clearCart: 'Vider le panier',
    yourOrder: 'Commande',
    recommendationTitle: "Envie d'une boisson ou d'un dessert ?",
    recommendationSub: 'Parfait pour accompagner votre choix !',
    suggestionBadge: 'Suggestion Spéciale',
    continueMenu: 'Non merci, continuer',
    viewCart: 'Voir mon panier',
    phoneReservation: 'Réservations & Commandes',
    addressHours: 'Adresse & Horaires',
    call: 'Appeler →',
    follow: 'Suivre →',
    everyFriday: 'Chaque Vendredi',
    parfumsTitle: 'Parfums Disponibles au Choix :',
    kidsFormulaTitle: 'Formule Complète Enfant à 69 DH',
    kidsFormulaDesc: 'Plat + Frites + Boisson + Glace ou Crème Caramel'
  },
  ar: {
    welcome: 'مرحباً بكم في فضاء زكاتل',
    subtitle: 'مقهى ومطعم • يسعدنا دائماً خدمتكم',
    selectLanguage: 'اختر لغتك المفضلة',
    selectLanguageDesc: 'يرجى تحديد لغة القائمة للمتابعة',
    categoriesTitle: 'أصناف المأكولات والمشروبات',
    categoriesSubtitle: 'اضغط على الصنف لعرض جميع الأطباق والأسعار',
    stepLang: '1. اللغة',
    stepCat: '2. الأصناف',
    stepItems: '3. الأطباق',
    all: 'الكل',
    restaurant: 'المطعم',
    cafeteria: 'المقهى',
    backToCategories: '← الأصناف',
    backToAllCategories: '← جميع الأصناف',
    cart: 'السلة',
    close: 'إغلاق ✕',
    closeWithoutAdd: '✕ إغلاق بدون إضافة',
    add: 'إضافة',
    addToOrder: 'إضافة إلى الطلب',
    choices: 'أطباق',
    choicesAvailable: 'اختيارات متوفرة',
    viewMenu: 'عرض القائمة',
    from: 'ابتداءً من',
    tapForDetails: 'اضغط لرؤية تفاصيل الطبق',
    recipeIngredients: 'المكونات وطريقة التحضير',
    specialInstructions: 'ملاحظات خاصة (اختياري)',
    specialInstructionsPlaceholder: 'مثال: بدون بصل، طهي جيد...',
    searchPlaceholder: 'ابحث عن بيتزا، طاجين، برغر، عصير...',
    searchResults: 'نتائج البحث عن',
    noResults: 'لا يوجد أي طبق يطابق بحثك',
    viewAllMenu: 'عرض كل القائمة',
    popular: 'الأكثر طلباً',
    veggie: 'نباتي',
    allDishes: 'كل الأطباق',
    cartTitle: 'تفاصيل الطلبية',
    articlesSelected: 'عنصر في السلة',
    emptyCartTitle: 'سلة الطلبات فارغة',
    emptyCartDesc: 'أضف أطباقاً أو مشروبات لبدء طلبك.',
    tableNumber: 'رقم الطاولة أو المكان',
    tablePlaceholder: 'مثال: طاولة 12، الشرفة، الصالون...',
    notes: 'ملاحظات عامة',
    notesPlaceholder: 'مثال: تقديم كل الطلبات معاً...',
    totalToPay: 'المجموع للأداء',
    sendWhatsApp: 'إرسال الطلب عبر واتساب',
    clearCart: 'تفريغ السلة',
    yourOrder: 'طلبيتك',
    recommendationTitle: 'هل ترغب في مشروب أو تحلية؟',
    recommendationSub: 'مشروب بارد أو تحلية لذيذة مع طبقك!',
    suggestionBadge: 'اقتراح مُميز',
    continueMenu: 'لا شكراً، متابعة التصفح',
    viewCart: 'عرض السلة',
    phoneReservation: 'الحجز والطلبات',
    addressHours: 'العنوان ومواقيت العمل',
    call: 'اتصال ←',
    follow: 'متابعة ←',
    everyFriday: 'كل يوم جمعة',
    parfumsTitle: 'النكهات المتوفرة للاختيار :',
    kidsFormulaTitle: 'وجبة كاملة للأطفال بـ 69 درهم',
    kidsFormulaDesc: 'طبق رئيسي + بطاطس مقلية + عصير + مثلجات أو كريم كراميل'
  },
  en: {
    welcome: 'Welcome to Espace Zakatel',
    subtitle: 'Cafeteria & Restaurant • Our pleasure to serve you',
    selectLanguage: 'Choose Your Language',
    selectLanguageDesc: 'Please select your preferred language to proceed',
    categoriesTitle: 'Our Menu Categories',
    categoriesSubtitle: 'Tap a category to explore dishes & prices',
    stepLang: '1. Language',
    stepCat: '2. Categories',
    stepItems: '3. Dishes',
    all: 'All',
    restaurant: 'Restaurant',
    cafeteria: 'Cafeteria',
    backToCategories: '← Categories',
    backToAllCategories: '← All Categories',
    cart: 'Cart',
    close: 'Close ✕',
    closeWithoutAdd: '✕ Close without adding',
    add: 'Add',
    addToOrder: 'Add to Order',
    choices: 'items',
    choicesAvailable: 'choices available',
    viewMenu: 'View Menu',
    from: 'From',
    tapForDetails: 'Tap to view details',
    recipeIngredients: 'Ingredients & Details',
    specialInstructions: 'Special instructions (optional)',
    specialInstructionsPlaceholder: 'E.g., No onions, extra crispy...',
    searchPlaceholder: 'Search dishes, pizza, tajine, drinks...',
    searchResults: 'Results for',
    noResults: 'No dishes match your search',
    viewAllMenu: 'View all menu',
    popular: 'Popular',
    veggie: 'Vegetarian',
    allDishes: 'All dishes',
    cartTitle: 'Order Summary',
    articlesSelected: 'item(s) selected',
    emptyCartTitle: 'Your cart is empty',
    emptyCartDesc: 'Add some delicious dishes or drinks to start your order.',
    tableNumber: 'Table Number / Location',
    tablePlaceholder: 'E.g., Table 12, Terrace, Lounge...',
    notes: 'Order Notes',
    notesPlaceholder: 'E.g., Serve all together, extra napkins...',
    totalToPay: 'Total to Pay',
    sendWhatsApp: 'Send Order via WhatsApp',
    clearCart: 'Clear cart',
    yourOrder: 'Your Order',
    recommendationTitle: 'Would you like a drink or dessert?',
    recommendationSub: 'Perfect complement for your dish!',
    suggestionBadge: 'Special Suggestion',
    continueMenu: 'No thanks, continue',
    viewCart: 'View Cart',
    phoneReservation: 'Reservations & Orders',
    addressHours: 'Address & Opening Hours',
    call: 'Call →',
    follow: 'Follow →',
    everyFriday: 'Every Friday',
    parfumsTitle: 'Available Flavors to Choose From:',
    kidsFormulaTitle: 'Complete Kids Meal at 69 DH',
    kidsFormulaDesc: 'Main dish + French fries + Juice + Ice cream scoop or Caramel cream'
  }
}

// Translations for category names in AR and EN
export const categoryNames: Record<string, { ar: string, en: string, fr: string }> = {
  pizza: { fr: 'Nos Pizzas', ar: 'بيتزا إيطالية', en: 'Our Pizzas' },
  tajines: { fr: 'Les Tajines', ar: 'طواجن مغربية', en: 'Moroccan Tajines' },
  grillades: { fr: 'Nos Grillades', ar: 'مشويات على الفحم', en: 'Grilled Meats' },
  plats: { fr: 'Les Plats', ar: 'أطباق الشيف', en: 'Chef Dishes' },
  pates: { fr: 'Pâtes & Lasagnes', ar: 'معكرونة ولزانيا', en: 'Pasta & Lasagna' },
  'entrees-froides': { fr: 'Entrées Froides & Salades', ar: 'مقبلات باردة وسلطات', en: 'Cold Appetizers & Salads' },
  'entrees-chaudes': { fr: 'Entrées Chaudes', ar: 'مقبلات ساخنة وشوربة', en: 'Hot Appetizers' },
  supplements: { fr: 'Suppléments', ar: 'إضافات ومقبلات', en: 'Sides & Extras' },
  burgers: { fr: 'Nos Burgers', ar: 'برغر أمريكي', en: 'Our Burgers' },
  tacos: { fr: 'Nos Tacos', ar: 'تاكوس فرنسي', en: 'Our Tacos' },
  paninis: { fr: 'Nos Paninis', ar: 'بانيني مقرمش', en: 'Our Paninis' },
  crepes: { fr: 'Nos Crêpes', ar: 'كريب حلو ومالح', en: 'Our Crepes' },
  gaufres: { fr: 'Nos Gaufres', ar: 'وافل بلجيكي', en: 'Our Waffles' },
  glaces: { fr: 'Nos Glaces Artisanales', ar: 'مثلجات طبيعية', en: 'Artisan Ice Cream' },
  desserts: { fr: 'Nos Desserts', ar: 'حلويات وتحليات', en: 'Our Desserts' },
  jus: { fr: 'Jus de Fruits Frais', ar: 'عصائر طبيعية طازجة', en: 'Fresh Fruit Juices' },
  cocktails: { fr: 'Cocktails & Smoothies', ar: 'كوكتيل وسموذي', en: 'Cocktails & Smoothies' },
  'boissons-chaudes': { fr: 'Boissons Chaudes', ar: 'مشروبات ساخنة وشاي', en: 'Hot Drinks & Tea' },
  'soda-canette': { fr: 'Sodas & Énergisantes', ar: 'مشروبات غازية وطاقة', en: 'Sodas & Energy Drinks' },
  'eau-minerale': { fr: 'Eaux Minérales', ar: 'مياه معدنية', en: 'Mineral Water' },
  'menu-enfants': { fr: 'Menu Enfants', ar: 'وجبات الأطفال', en: 'Kids Menu' }
}

export function useLanguage() {
  const isRTL = computed(() => currentLang.value === 'ar')

  function setLanguage(lang: Language) {
    currentLang.value = lang
    if (typeof window !== 'undefined') {
      localStorage.setItem(LANG_STORAGE_KEY, lang)
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
      document.documentElement.lang = lang
    }
    // Close the language selection screen and move to step 2 (categories)
    isLanguageStepOpen.value = false
  }

  function openLanguageSelector() {
    isLanguageStepOpen.value = true
  }

  function t(key: keyof typeof translations.fr): string {
    return translations[currentLang.value]?.[key] || translations.fr[key] || ''
  }

  function getCategoryName(catId: string, fallback: string): string {
    const entry = categoryNames[catId]
    if (!entry) return fallback
    return entry[currentLang.value] || fallback
  }

  return {
    currentLang,
    isRTL,
    isLanguageStepOpen,
    setLanguage,
    openLanguageSelector,
    t,
    getCategoryName
  }
}
