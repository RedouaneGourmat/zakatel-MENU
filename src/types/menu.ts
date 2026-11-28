export type CategoryId = 
  | 'pizza'
  | 'burgers'
  | 'hamburger'
  | 'tacos'
  | 'paninis'
  | 'pates'
  | 'tajines'
  | 'grillades'
  | 'plats'
  | 'entrees-froides'
  | 'entrees-chaudes'
  | 'crepes'
  | 'gaufres'
  | 'glaces'
  | 'desserts'
  | 'jus'
  | 'cocktails'
  | 'boissons-chaudes'
  | 'soda-canette'
  | 'eau-minerale'
  | 'menu-enfants'
  | 'supplements'
  | string

export type CountryId =
  | 'maroc'
  | 'italie'
  | 'france'
  | 'usa'
  | 'mexique'
  | 'belgique'
  | 'canada'
  | 'oasis'
  | string

export interface Product {
  id: string
  name: string
  categoryId: CategoryId
  price: number
  currency: 'DH'
  image?: string // Real appetizing high-res photo
  description?: string
  ingredients?: string[]
  badge?: string // e.g. "Populaire", "Chef Special", "1 pers", "2 pers", "6 pers"
  subGroup?: string // e.g. "Petits", "Grands", "Smoothies", etc.
  section?: 'cafeteria' | 'restaurant'
  isVegetarian?: boolean
  isPopular?: boolean
  isSpicy?: boolean
  prepTimeMinutes?: number
  calories?: number
  isAvailable?: boolean // In stock / out of stock toggle
  modelVariant?: string // for 3D procedural variations
  has3DModel?: boolean
  model3dUrl?: string // Real 3D scan (.glb/.gltf) URL or idb:// key
  modelUsdzUrl?: string // Optional native Apple ARKit (.usdz) URL or idb:// key
  modelFileName?: string // Original uploaded .glb filename for admin display
  modelUsdzFileName?: string // Original uploaded .usdz filename for admin display
  modelSource?: 'scan-3d' | 'fallback'
  scannedDiameterMeters?: number
  scannedAnglesCount?: number
  imagePlaceholderColor?: string
}

export interface CategoryTheme {
  id: CategoryId
  name: string
  shortTitle: string
  iconEmoji: string
  section: 'cafeteria' | 'restaurant'
  description?: string
  tagline?: string
  origin?: string
  vibeTitle?: string
  heroImage: string
  accentColor?: string
  secondaryColor?: string
  ambientColor?: string
  note?: string
  subGroups?: string[]
  itemCount?: number
  startingPrice?: number
  particlesType?: 'embers' | 'fresh-leaves' | 'golden-dust' | 'bubbles' | 'smoke' | 'sparkles' | string
  backgroundGradient?: {
    start: string
    end: string
  }
}

export interface CountryWorld {
  id: CountryId
  name: string
  flag: string
  title: string
  subtitle: string
  tagline: string
  accentColor: string
  secondaryColor: string
  ambientColor: string
  bgColorStart: string
  bgColorEnd: string
  cardBg: string
  borderColor: string
  textColor: string
  archStyle: 'moroccan' | 'roman' | 'paris' | 'diner' | 'fiesta' | 'waffle' | 'oasis'
  heroImage: string
  frameImage?: string
  badgeText: string
  description: string
  categories: CategoryId[]
}

export interface CartItem {
  product: Product
  quantity: number
  notes?: string
}

export interface RestaurantInfo {
  name: string
  tagline: string
  phones: string[]
  instagram: string
  complexName: string
  currency: 'DH'
  openingHours: string
  address: string
}
