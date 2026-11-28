<template>
  <div class="fixed inset-0 z-50 bg-stone-950 text-stone-100 flex flex-col font-sans select-none overflow-y-auto animate-fade-in">
    <!-- Top Admin Header -->
    <header class="sticky top-0 z-40 bg-stone-900/95 backdrop-blur-xl border-b border-white/10 px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3 shadow-xl">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-600 flex items-center justify-center text-stone-950 font-black text-base shadow-md">
          DA
        </div>
        <div>
          <div class="flex items-center gap-2">
            <h1 class="font-serif font-bold text-base sm:text-lg text-white">
              zakatel • Backoffice
            </h1>
            <span class="px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-[10px] text-emerald-400 font-bold uppercase">
              Admin Connecté
            </span>
          </div>
          <p class="text-xs text-stone-400">Gestion des plats, tarifs & personnalisations en temps réel</p>
        </div>
      </div>

      <!-- Header Action Buttons -->
      <div class="flex items-center gap-2">
        <button
          @click="emit('backToMenu')"
          class="px-3.5 py-2 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-300 hover:bg-amber-500/25 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
        >
          <span>👁️ Voir Menu Client</span>
        </button>

        <button
          @click="handleLogout"
          class="px-3 py-2 rounded-xl bg-stone-800 hover:bg-red-500/20 hover:text-red-300 border border-white/5 text-stone-400 text-xs font-semibold transition-all flex items-center gap-1 cursor-pointer"
          title="Se déconnecter"
        >
          <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          <span class="hidden sm:inline">Déconnexion</span>
        </button>
      </div>
    </header>

    <!-- Main Admin Container -->
    <main class="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 space-y-6 pb-24">
      <!-- Flash Success Message Toast -->
      <Transition name="fade">
        <div 
          v-if="flashMessage" 
          class="p-3.5 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-semibold flex items-center justify-between shadow-lg"
        >
          <div class="flex items-center gap-2">
            <span>✨</span>
            <span>{{ flashMessage }}</span>
          </div>
          <button @click="flashMessage = ''" class="text-emerald-400 hover:text-white">✕</button>
        </div>
      </Transition>

      <!-- 1. Stats Metrics Row -->
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        <div class="p-4 rounded-3xl bg-stone-900/90 border border-white/10 shadow-lg">
          <div class="text-xs text-stone-400 font-medium">Total des Plats</div>
          <div class="text-2xl sm:text-3xl font-extrabold text-amber-400 mt-1">{{ products.length }}</div>
          <div class="text-[10px] text-stone-500 mt-0.5">Sur l'ensemble de la carte</div>
        </div>

        <div class="p-4 rounded-3xl bg-stone-900/90 border border-white/10 shadow-lg">
          <div class="text-xs text-stone-400 font-medium">Coup de Cœur ⭐</div>
          <div class="text-2xl sm:text-3xl font-extrabold text-orange-400 mt-1">{{ popularCount }}</div>
          <div class="text-[10px] text-stone-500 mt-0.5">Plats marqués populaires</div>
        </div>

        <div class="p-4 rounded-3xl bg-stone-900/90 border border-white/10 shadow-lg">
          <div class="text-xs text-stone-400 font-medium">Scans 3D Réels 📦</div>
          <div class="text-2xl sm:text-3xl font-extrabold text-cyan-400 mt-1">{{ real3DCount }}</div>
          <div class="text-[10px] text-stone-500 mt-0.5">Modèles .GLB importés</div>
        </div>

        <div class="p-4 rounded-3xl bg-stone-900/90 border border-white/10 shadow-lg">
          <div class="text-xs text-stone-400 font-medium">En Rupture ❌</div>
          <div class="text-2xl sm:text-3xl font-extrabold text-red-400 mt-1">{{ outOfStockCount }}</div>
          <div class="text-[10px] text-stone-500 mt-0.5">Momentanément indisponibles</div>
        </div>
      </div>

      <!-- 2. Controls & Actions Bar -->
      <div class="p-4 rounded-3xl bg-stone-900/90 border border-white/10 shadow-lg space-y-4">
        <div class="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <!-- Search Input -->
          <div class="relative flex-1">
            <input 
              v-model="adminSearchQuery"
              type="text"
              placeholder="Rechercher par nom, ingrédient ou prix..."
              class="w-full pl-9 pr-4 py-2.5 rounded-2xl bg-stone-950/80 border border-white/10 text-xs text-stone-100 placeholder:text-stone-500 focus:outline-none focus:border-amber-500 transition-colors"
            />
            <svg class="w-4 h-4 text-stone-500 absolute left-3 top-1/2 -translate-y-1/2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <circle cx="11" cy="11" r="8" stroke-width="2"/>
              <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35" stroke-width="2"/>
            </svg>
          </div>

          <!-- Action Buttons -->
          <div class="flex items-center gap-2 shrink-0">
            <!-- Reset to Defaults Button -->
            <button
              @click="handleResetMenu"
              class="px-3.5 py-2.5 rounded-2xl bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs font-semibold transition-all border border-white/5 cursor-pointer flex items-center gap-1.5"
              title="Réinitialiser tous les plats aux données de départ"
            >
              <span>🔄 Réinitialiser</span>
            </button>

            <!-- 3D Model (.GLB/.USDZ) Importer Button -->
            <button
              @click="openScanner(null)"
              class="px-3.5 py-2.5 rounded-2xl bg-emerald-600/90 hover:bg-emerald-500 text-white text-xs font-bold shadow-lg shadow-emerald-950/30 active:scale-95 transition-all cursor-pointer flex items-center gap-1.5 border border-emerald-400/30"
              title="Importer un vrai scan 3D (.glb / .usdz) depuis Polycam, KIRI Engine ou Scaniverse"
            >
              <span>📦 Importer 3D (.GLB)</span>
            </button>

            <!-- Add Dish Button -->
            <button
              @click="openAddModal"
              class="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-600 text-stone-950 text-xs font-bold shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 active:scale-95 transition-all cursor-pointer flex items-center gap-1.5"
            >
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              <span>+ Nouveau Plat</span>
            </button>
          </div>
        </div>

        <!-- Filter by Country Pills -->
        <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-1">
          <button
            @click="selectedCountryFilter = 'all'"
            class="px-3 py-1.5 rounded-xl text-xs font-semibold shrink-0 cursor-pointer border transition-all"
            :class="selectedCountryFilter === 'all' ? 'bg-amber-500 text-stone-950 font-bold border-amber-400' : 'bg-stone-950/60 text-stone-400 border-white/5 hover:text-white'"
          >
            Tous les pays ({{ products.length }})
          </button>

          <button
            v-for="country in countries"
            :key="country.id"
            @click="selectedCountryFilter = country.id"
            class="px-3 py-1.5 rounded-xl text-xs font-semibold shrink-0 cursor-pointer border transition-all flex items-center gap-1.5"
            :class="selectedCountryFilter === country.id ? 'bg-amber-500 text-stone-950 font-bold border-amber-400' : 'bg-stone-950/60 text-stone-400 border-white/5 hover:text-white'"
          >
            <span>{{ country.flag }}</span>
            <span>{{ country.name }}</span>
          </button>
        </div>
      </div>

      <!-- 3. Dishes List / Table -->
      <div class="p-4 rounded-3xl bg-stone-900/90 border border-white/10 shadow-lg overflow-hidden">
        <div class="flex items-center justify-between mb-4 px-1">
          <h3 class="text-sm font-bold text-stone-200">
            Liste des Plats ({{ filteredProducts.length }})
          </h3>
          <span class="text-xs text-stone-500">Cliquez sur Modifier pour éditer n'importe quel élément</span>
        </div>

        <!-- Empty Results -->
        <div v-if="filteredProducts.length === 0" class="py-16 text-center text-stone-500 space-y-2">
          <span class="text-4xl">🔍</span>
          <p class="text-sm">Aucun plat ne correspond aux critères de recherche</p>
        </div>

        <!-- Dishes Table / Cards for Mobile & Desktop -->
        <div v-else class="space-y-3">
          <div 
            v-for="product in filteredProducts" 
            :key="product.id"
            class="p-3.5 rounded-2xl bg-stone-950/70 border border-white/5 hover:border-amber-500/30 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 group"
          >
            <!-- Left Info & Photo -->
            <div class="flex items-center gap-3.5 min-w-0 flex-1">
              <!-- Photo Thumbnail -->
              <div class="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-stone-900 border border-white/10 overflow-hidden shrink-0 relative">
                <img 
                  v-if="product.image" 
                  :src="product.image" 
                  :alt="product.name" 
                  class="w-full h-full object-cover group-hover:scale-105 transition-transform"
                />
                <div v-else class="w-full h-full flex items-center justify-center text-lg">🍽️</div>
                <div 
                  v-if="product.isAvailable === false"
                  class="absolute inset-0 bg-red-950/80 flex items-center justify-center text-[9px] font-bold text-red-300 uppercase tracking-tighter"
                >
                  Rupture
                </div>
              </div>

              <!-- Product Details -->
              <div class="min-w-0 flex-1">
                <div class="flex items-center gap-2 flex-wrap">
                  <h4 class="font-bold text-sm text-stone-100 truncate group-hover:text-amber-300 transition-colors">
                    {{ product.name }}
                  </h4>
                  <!-- Category tag -->
                  <span class="px-2 py-0.5 rounded-lg bg-stone-800 text-[10px] text-stone-400 font-medium">
                    {{ getCategoryLabel(product.categoryId) }}
                  </span>
                  <!-- Custom Badge -->
                  <span 
                    v-if="product.badge" 
                    class="px-2 py-0.5 rounded-lg bg-amber-500/20 border border-amber-500/40 text-[10px] font-bold text-amber-300"
                  >
                    {{ product.badge }}
                  </span>
                  <!-- Veggie badge -->
                  <span 
                    v-if="product.isVegetarian" 
                    class="px-1.5 py-0.5 rounded-lg bg-emerald-500/20 text-emerald-400 text-[10px] font-bold"
                  >
                    🌱 Veggie
                  </span>
                  <!-- Real 3D Model (.GLB) Badge -->
                  <span 
                    v-if="product.model3dUrl" 
                    class="px-2 py-0.5 rounded-lg bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[10px] font-bold"
                  >
                    ✨ 3D Réel ({{ Math.round((product.scannedDiameterMeters || 0.28) * 100) }} cm)
                  </span>
                </div>

                <!-- Ingredients Preview -->
                <p class="text-[11px] text-stone-400 truncate mt-1">
                  {{ product.ingredients && product.ingredients.length > 0 ? product.ingredients.join(', ') : (product.description || 'Pas d\'ingrédients saisis') }}
                </p>
              </div>
            </div>

            <!-- Right Controls: Price, Stock Toggle, Edit, Delete -->
            <div class="flex items-center justify-between sm:justify-end gap-3 w-full sm:w-auto shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-white/5">
              <!-- Price Badge -->
              <div class="px-3 py-1 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 font-extrabold text-sm min-w-16 text-center">
                {{ product.price }} <span class="text-[10px] text-stone-400 font-normal">DH</span>
              </div>

              <!-- Stock Availability Toggle Switch -->
              <button
                @click="handleToggleAvailability(product.id)"
                class="px-2.5 py-1 rounded-xl text-[11px] font-semibold border transition-all cursor-pointer"
                :class="product.isAvailable !== false ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300' : 'bg-red-500/15 border-red-500/40 text-red-300'"
                :title="product.isAvailable !== false ? 'Cliquer pour marquer en rupture' : 'Cliquer pour marquer disponible'"
              >
                {{ product.isAvailable !== false ? 'En Stock' : 'Rupture' }}
              </button>

              <!-- 3D Model Import Button for this Dish -->
              <button
                @click="openScanner(product)"
                class="px-2.5 py-1.5 rounded-xl border text-xs font-bold transition-all flex items-center gap-1 cursor-pointer"
                :class="
                  product.model3dUrl
                    ? 'bg-emerald-500/15 hover:bg-emerald-500/25 border-emerald-400/40 text-emerald-300'
                    : 'bg-cyan-500/15 hover:bg-cyan-500/25 border-cyan-400/30 text-cyan-300'
                "
                title="Importer ou modifier le modèle 3D (.glb / .usdz) de ce plat"
              >
                <span>{{ product.model3dUrl ? '✨ 3D .GLB' : '📦 + 3D' }}</span>
              </button>

              <!-- Edit Action -->
              <button
                @click="openEditModal(product)"
                class="p-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white transition-colors cursor-pointer"
                title="Modifier ce plat"
              >
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </button>

              <!-- Delete Action -->
              <button
                @click="openDeleteDialog(product)"
                class="p-2 rounded-xl bg-stone-800 hover:bg-red-500/20 text-stone-400 hover:text-red-400 transition-colors cursor-pointer"
                title="Supprimer ce plat"
              >
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>

    <!-- Modals -->
    <ProductFormModal 
      :is-open="isFormModalOpen"
      :product-to-edit="currentProductToEdit"
      @close="isFormModalOpen = false"
      @save="handleSaveProduct"
    />

    <DeleteConfirmModal 
      :is-open="isDeleteModalOpen"
      :product="productToDelete"
      @close="isDeleteModalOpen = false"
      @confirm="handleConfirmDelete"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useAuth } from '@/composables/useAuth'
import { useMenu } from '@/composables/useMenu'
import { useAR } from '@/composables/useAR'
import type { Product, CategoryId } from '@/types/menu'
import ProductFormModal from './ProductFormModal.vue'
import DeleteConfirmModal from './DeleteConfirmModal.vue'

const emit = defineEmits<{
  (e: 'backToMenu'): void
  (e: 'close'): void
}>()

const { logout } = useAuth()
const { openScanner } = useAR()
const { 
  products, 
  countries, 
  categories, 
  addProduct, 
  updateProduct, 
  deleteProduct, 
  toggleProductAvailability,
  resetToDefaultProducts 
} = useMenu()

const adminSearchQuery = ref('')
const selectedCountryFilter = ref<string>('all')
const flashMessage = ref('')

// Modals State
const isFormModalOpen = ref(false)
const currentProductToEdit = ref<Product | null>(null)

const isDeleteModalOpen = ref(false)
const productToDelete = ref<Product | null>(null)

// Stats Computed
const popularCount = computed(() => products.value.filter(p => p.isPopular).length)
const real3DCount = computed(() => products.value.filter(p => Boolean(p.model3dUrl)).length)
const outOfStockCount = computed(() => products.value.filter(p => p.isAvailable === false).length)

// Filtered List for Table
const filteredProducts = computed(() => {
  let list = products.value

  // Filter by country
  if (selectedCountryFilter.value !== 'all') {
    const country = countries.find(c => c.id === selectedCountryFilter.value)
    if (country) {
      list = list.filter(p => country.categories.includes(p.categoryId))
    }
  }

  // Filter by search query
  if (adminSearchQuery.value.trim()) {
    const q = adminSearchQuery.value.toLowerCase().trim()
    list = list.filter(p => 
      p.name.toLowerCase().includes(q) ||
      p.description?.toLowerCase().includes(q) ||
      p.ingredients?.some(i => i.toLowerCase().includes(q)) ||
      p.price.toString().includes(q)
    )
  }

  return list
})

function getCategoryLabel(catId: CategoryId): string {
  const cat = categories.find(c => c.id === catId)
  return cat ? `${cat.iconEmoji} ${cat.name}` : catId
}

function handleLogout() {
  logout()
  emit('backToMenu')
}

function openAddModal() {
  currentProductToEdit.value = null
  isFormModalOpen.value = true
}

function openEditModal(product: Product) {
  currentProductToEdit.value = product
  isFormModalOpen.value = true
}

function handleSaveProduct(productData: Partial<Product>) {
  if (currentProductToEdit.value) {
    // Update existing
    updateProduct(currentProductToEdit.value.id, productData)
    showToast(`Le plat « ${productData.name} » a été mis à jour avec succès.`)
  } else {
    // Create new
    addProduct(productData as Omit<Product, 'id'>)
    showToast(`Nouveau plat « ${productData.name} » ajouté au menu !`)
  }
  isFormModalOpen.value = false
}

function openDeleteDialog(product: Product) {
  productToDelete.value = product
  isDeleteModalOpen.value = true
}

function handleConfirmDelete() {
  if (productToDelete.value) {
    const name = productToDelete.value.name
    deleteProduct(productToDelete.value.id)
    showToast(`Le plat « ${name} » a été retiré du menu.`)
    isDeleteModalOpen.value = false
    productToDelete.value = null
  }
}

function handleToggleAvailability(productId: string) {
  toggleProductAvailability(productId)
  showToast('Disponibilité du plat mise à jour.')
}

function handleResetMenu() {
  if (confirm('Êtes-vous certain de vouloir restaurer les plats d’origine du menu ? Toutes les modifications manuelles seront réinitialisées.')) {
    resetToDefaultProducts()
    showToast('Le menu a été réinitialisé à sa version d’origine.')
  }
}

function showToast(msg: string) {
  flashMessage.value = msg
  setTimeout(() => {
    if (flashMessage.value === msg) {
      flashMessage.value = ''
    }
  }, 4000)
}
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: all 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
