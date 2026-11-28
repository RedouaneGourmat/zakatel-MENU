import { ref, computed } from 'vue'
import { countries } from '@/data/countries'
import { categories } from '@/data/categories'
import { products as defaultProducts } from '@/data/products'
import type { CategoryId, CountryId, Product, CategoryTheme } from '@/types/menu'

const PRODUCTS_STORAGE_KEY = 'da_menu_custom_products_v2'

function loadInitialProducts(): Product[] {
  if (typeof window !== 'undefined') {
    try {
      const stored = localStorage.getItem(PRODUCTS_STORAGE_KEY)
      if (stored) {
        const parsed = JSON.parse(stored)
        if (Array.isArray(parsed) && parsed.length > 0) {
          // Check if it corresponds to current menu
          const hasNew = parsed.some(p => p.id === 'pizza-margarita' || p.id === 'tajine-vh-300g')
          if (hasNew) {
            const defaultById = new Map(defaultProducts.map(p => [p.id, p]))
            return parsed.map((item: Product) => {
              const def = defaultById.get(item.id)
              const isUserUploaded = Boolean(item.model3dUrl?.startsWith('idb://'))
              // Keep user-uploaded IndexedDB models; otherwise always stay in sync with latest verified real 3D scans
              if (!isUserUploaded && def) {
                return {
                  ...item,
                  has3DModel: def.has3DModel,
                  model3dUrl: def.model3dUrl,
                  modelUsdzUrl: def.modelUsdzUrl,
                  modelFileName: def.modelFileName,
                  modelUsdzFileName: def.modelUsdzFileName,
                  modelSource: def.modelSource,
                  scannedDiameterMeters: def.scannedDiameterMeters || item.scannedDiameterMeters
                }
              }
              return item
            })
          }
        }
      }
    } catch (e) {
      console.warn('Failed to parse stored products, using defaults:', e)
    }
  }
  return [...defaultProducts]
}

const products = ref<Product[]>(loadInitialProducts())

// Navigation state
const selectedCategoryId = ref<CategoryId | null>(null)
const selectedSection = ref<'all' | 'restaurant' | 'cafeteria'>('all')
const currentCountryId = ref<CountryId>('maroc')
const selectedSubCategoryId = ref<string>('all')
const searchQuery = ref('')
const activeFilter = ref<'all' | 'popular' | 'vegetarian'>('all')
const selectedProduct = ref<Product | null>(null)
const isDetailModalOpen = ref(false)
const isCartOpen = ref(false)
const isInfoModalOpen = ref(false)
const hasEnteredMenu = ref(false)
const isRecommendationOpen = ref(false)
const lastAddedProduct = ref<Product | null>(null)

function saveProducts() {
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products.value))
    } catch (e) {
      console.error('Failed to save products to localStorage:', e)
    }
  }
}

export function useMenu() {
  // Current active category (or fallback to first if none selected)
  const currentCategory = computed<CategoryTheme>(() => {
    if (selectedProduct.value) {
      const found = categories.find(c => c.id === selectedProduct.value?.categoryId)
      if (found) return found
    }
    if (selectedCategoryId.value) {
      const found = categories.find(c => c.id === selectedCategoryId.value)
      if (found) return found
    }
    return categories[0]
  })

  const currentCategoryId = computed(() => selectedCategoryId.value || categories[0].id)

  // Backward compatibility country helper
  const currentCountry = computed(() => {
    return {
      id: 'zakatel',
      name: 'Espace Zakatel',
      flag: '🍽️',
      title: 'Espace Zakatel',
      subtitle: 'Cafétéria & Restaurant',
      tagline: 'Le plaisir de vous servir',
      accentColor: '#f59e0b',
      secondaryColor: '#ea580c',
      ambientColor: '#78350f',
      bgColorStart: '#18120c',
      bgColorEnd: '#0a0805',
      cardBg: '#1c1917',
      borderColor: '#f59e0b',
      textColor: '#ffffff',
      archStyle: 'moroccan' as const,
      heroImage: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80',
      badgeText: 'Bienvenue',
      description: 'Cafétéria & Restaurant • Le plaisir de vous servir',
      categories: categories.map(c => c.id)
    }
  })

  const countryCategories = computed(() => categories)
  const countryProducts = computed(() => products.value)

  // Filtered categories for Cards View (Screen 1)
  const displayedCategories = computed(() => {
    let list = categories.map(cat => {
      const count = products.value.filter(p => p.categoryId === cat.id).length
      return {
        ...cat,
        itemCount: count
      }
    })

    if (selectedSection.value === 'restaurant') {
      list = list.filter(c => c.section === 'restaurant')
    } else if (selectedSection.value === 'cafeteria') {
      list = list.filter(c => c.section === 'cafeteria')
    }

    return list
  })

  // Drill-down selection
  function openCategory(id: CategoryId) {
    selectedCategoryId.value = id
    selectedSubCategoryId.value = 'all'
    searchQuery.value = ''
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function clearCategory() {
    selectedCategoryId.value = null
    searchQuery.value = ''
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function selectCategory(id: CategoryId, _scroll?: boolean) {
    openCategory(id)
  }

  function selectCountry(_id: CountryId) {
    // No-op for country removal, kept for API compatibility
  }

  function selectSubCategory(subGroupId: string) {
    selectedSubCategoryId.value = subGroupId
  }

  // Filtered products for display (Drill-down screen or Search)
  const displayedProducts = computed(() => {
    // If searching across menu
    if (searchQuery.value.trim()) {
      const q = searchQuery.value.toLowerCase().trim()
      return products.value.filter(p => 
        p.name.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q) ||
        p.ingredients?.some(i => i.toLowerCase().includes(q)) ||
        p.categoryId.toLowerCase().includes(q) ||
        p.subGroup?.toLowerCase().includes(q)
      )
    }

    // If a category is selected, show only products belonging to it
    if (selectedCategoryId.value) {
      let list = products.value.filter(p => p.categoryId === selectedCategoryId.value)

      // Subgroup filter if selected
      if (selectedSubCategoryId.value !== 'all') {
        list = list.filter(p => p.subGroup === selectedSubCategoryId.value)
      }

      // Quick filter (popular / vegetarian)
      if (activeFilter.value === 'popular') {
        list = list.filter(p => p.isPopular)
      } else if (activeFilter.value === 'vegetarian') {
        list = list.filter(p => p.isVegetarian)
      }

      return list
    }

    return []
  })

  // Grouped products inside the current category (e.g. for Tajines: Petits, Grands)
  const groupedProducts = computed(() => {
    if (!selectedCategoryId.value || searchQuery.value.trim()) return null
    const list = displayedProducts.value
    const hasSubgroups = list.some(p => !!p.subGroup)
    if (!hasSubgroups) return null

    const groups: Record<string, Product[]> = {}
    list.forEach(p => {
      const groupKey = p.subGroup || 'Autres'
      if (!groups[groupKey]) groups[groupKey] = []
      groups[groupKey].push(p)
    })
    return groups
  })

  function openProductDetail(product: Product) {
    selectedProduct.value = product
    isDetailModalOpen.value = true
  }

  function closeProductDetail() {
    isDetailModalOpen.value = false
    setTimeout(() => {
      if (!isDetailModalOpen.value) {
        selectedProduct.value = null
      }
    }, 300)
  }

  function enterMenu() {
    hasEnteredMenu.value = true
  }

  function returnToHero() {
    hasEnteredMenu.value = false
    selectedCategoryId.value = null
  }

  // ==========================================
  // RECOMMENDATION POPUP SYSTEM
  // ==========================================
  function triggerRecommendation(product: Product) {
    lastAddedProduct.value = product
    isRecommendationOpen.value = true
  }

  function closeRecommendation() {
    isRecommendationOpen.value = false
  }

  const recommendations = computed<Product[]>(() => {
    if (!lastAddedProduct.value) {
      return products.value.filter(p => ['soda-canette-33', 'jus-orange', 'dessert-tiramisu'].includes(p.id))
    }
    const cat = lastAddedProduct.value.categoryId
    const drinkAndDessertCats = ['jus', 'cocktails', 'boissons-chaudes', 'soda-canette', 'eau-minerale']
    const sweetCats = ['crepes', 'gaufres', 'glaces', 'desserts']

    if (drinkAndDessertCats.includes(cat)) {
      return products.value.filter(p => ['crepe-nutella', 'gaufre-nutella', 'dessert-tiramisu'].includes(p.id))
    } else if (sweetCats.includes(cat)) {
      return products.value.filter(p => ['bc-cafe-creme', 'bc-the-nadore', 'jus-orange'].includes(p.id))
    } else {
      // Food (Pizza, Burgers, Tacos, Tajines, Grillades, Plats, Pâtes...)
      return products.value.filter(p => ['soda-canette-33', 'jus-orange', 'dessert-tiramisu'].includes(p.id))
    }
  })

  // Admin CRUD
  function addProduct(item: Omit<Product, 'id'> & { id?: string }): Product {
    const newProduct: Product = {
      ...item,
      id: item.id || `dish-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      currency: 'DH',
      isAvailable: item.isAvailable !== false
    }
    products.value.unshift(newProduct)
    saveProducts()
    return newProduct
  }

  function updateProduct(id: string, updates: Partial<Product>): boolean {
    const idx = products.value.findIndex(p => p.id === id)
    if (idx !== -1) {
      products.value[idx] = { ...products.value[idx], ...updates }
      saveProducts()
      return true
    }
    return false
  }

  function deleteProduct(id: string): boolean {
    const initialLen = products.value.length
    products.value = products.value.filter(p => p.id !== id)
    if (products.value.length !== initialLen) {
      saveProducts()
      return true
    }
    return false
  }

  function toggleProductAvailability(id: string): boolean {
    const p = products.value.find(item => item.id === id)
    if (p) {
      p.isAvailable = p.isAvailable === false ? true : false
      saveProducts()
      return true
    }
    return false
  }

  function resetToDefaultProducts() {
    products.value = [...defaultProducts]
    if (typeof window !== 'undefined') {
      localStorage.removeItem(PRODUCTS_STORAGE_KEY)
    }
  }

  return {
    countries,
    categories,
    products,
    currentCountryId,
    currentCountry,
    currentCategory,
    currentCategoryId,
    countryCategories,
    countryProducts,
    displayedCategories,
    displayedProducts,
    groupedProducts,
    selectedCategoryId,
    selectedSection,
    selectedSubCategoryId,
    searchQuery,
    activeFilter,
    selectedProduct,
    isDetailModalOpen,
    isCartOpen,
    isInfoModalOpen,
    hasEnteredMenu,
    openCategory,
    clearCategory,
    selectCategory,
    selectCountry,
    selectSubCategory,
    openProductDetail,
    closeProductDetail,
    enterMenu,
    returnToHero,
    // Recommendations
    isRecommendationOpen,
    lastAddedProduct,
    recommendations,
    triggerRecommendation,
    closeRecommendation,
    // Admin CRUD
    addProduct,
    updateProduct,
    deleteProduct,
    toggleProductAvailability,
    resetToDefaultProducts
  }
}
