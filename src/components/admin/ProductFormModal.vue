<template>
  <div 
    v-if="isOpen"
    class="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md overflow-y-auto animate-fade-in"
    @click.self="emit('close')"
  >
    <div class="w-full max-w-xl bg-stone-900 border border-amber-500/30 rounded-3xl shadow-2xl flex flex-col max-h-[92vh] overflow-hidden my-auto animate-slide-up">
      <!-- Modal Header -->
      <div class="px-5 py-4 border-b border-white/10 flex items-center justify-between bg-stone-950/60">
        <div class="flex items-center gap-2.5">
          <span class="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-sm">
            {{ isEditing ? '✏️' : '➕' }}
          </span>
          <div>
            <h3 class="text-base font-bold text-stone-100">
              {{ isEditing ? 'Modifier le Plat' : 'Ajouter un Nouveau Plat' }}
            </h3>
            <p class="text-xs text-stone-400">
              {{ isEditing ? form.name : 'Création d’une nouvelle spécialité' }}
            </p>
          </div>
        </div>

        <button 
          @click="emit('close')"
          class="p-2 rounded-full bg-stone-800 text-stone-400 hover:text-white cursor-pointer"
        >
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <!-- Modal Body (Scrollable) -->
      <div class="p-5 overflow-y-auto space-y-4 flex-1">
        <!-- Live Photo Preview & Image URL -->
        <div>
          <label class="block text-xs font-semibold text-stone-300 mb-1.5">Photo du plat</label>
          <div class="flex flex-col sm:flex-row gap-3 items-start">
            <!-- Preview Box -->
            <div class="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-stone-950 border border-white/10 overflow-hidden shrink-0 relative group">
              <img 
                v-if="form.image"
                :src="form.image" 
                :alt="form.name || 'Aperçu'"
                class="w-full h-full object-cover"
                @error="imageLoadError = true"
                @load="imageLoadError = false"
              />
              <div v-else class="w-full h-full flex flex-col items-center justify-center text-stone-600 text-xs text-center p-2">
                <span>📷</span>
                <span>Pas d'image</span>
              </div>
            </div>

            <div class="flex-1 w-full space-y-2">
              <input 
                v-model="form.image"
                type="url"
                placeholder="https://images.unsplash.com/..."
                class="w-full px-3.5 py-2 rounded-xl bg-stone-950/80 border border-white/10 text-xs text-stone-200 placeholder:text-stone-600 focus:outline-none focus:border-amber-500"
              />
              <!-- Presets Pills for fast testing -->
              <div class="flex flex-wrap gap-1 items-center">
                <span class="text-[10px] text-stone-400">Exemples rapides :</span>
                <button
                  type="button"
                  v-for="(preset, idx) in sampleImages"
                  :key="idx"
                  @click="form.image = preset.url"
                  class="px-2 py-0.5 rounded-lg bg-stone-800 text-[10px] text-amber-300 hover:bg-stone-700 cursor-pointer"
                >
                  {{ preset.label }}
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Name & Category (2 cols) -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-semibold text-stone-300 mb-1.5">Nom du plat *</label>
            <input 
              v-model="form.name"
              type="text"
              required
              placeholder="Ex: Tajine Kefta aux Œufs"
              class="w-full px-3.5 py-2.5 rounded-xl bg-stone-950/80 border border-white/10 text-xs text-stone-200 placeholder:text-stone-600 focus:outline-none focus:border-amber-500 font-medium"
            />
          </div>

          <div>
            <label class="block text-xs font-semibold text-stone-300 mb-1.5">Catégorie / Pays *</label>
            <select
              v-model="form.categoryId"
              class="w-full px-3.5 py-2.5 rounded-xl bg-stone-950/80 border border-white/10 text-xs text-stone-200 focus:outline-none focus:border-amber-500"
            >
              <option v-for="cat in categories" :key="cat.id" :value="cat.id">
                {{ cat.iconEmoji }} {{ cat.name }} ({{ cat.section === 'restaurant' ? 'Restaurant' : 'Cafétéria' }})
              </option>
            </select>
          </div>
        </div>

        <!-- Price (DH) & Estimated Prep Time -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label class="block text-xs font-semibold text-stone-300 mb-1.5">Prix (en DH) *</label>
            <div class="relative">
              <input 
                v-model.number="form.price"
                type="number"
                min="0"
                step="0.5"
                required
                class="w-full px-3.5 py-2 rounded-xl bg-stone-950/80 border border-white/10 text-xs text-amber-300 font-extrabold focus:outline-none focus:border-amber-500"
              />
              <span class="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-stone-400">DH</span>
            </div>
          </div>

          <div>
            <label class="block text-xs font-semibold text-stone-300 mb-1.5">Temps de prépa (min)</label>
            <input 
              v-model.number="form.prepTimeMinutes"
              type="number"
              min="1"
              placeholder="Ex: 15"
              class="w-full px-3.5 py-2 rounded-xl bg-stone-950/80 border border-white/10 text-xs text-stone-200 focus:outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label class="block text-xs font-semibold text-stone-300 mb-1.5">Calories (kcal)</label>
            <input 
              v-model.number="form.calories"
              type="number"
              min="0"
              placeholder="Ex: 450"
              class="w-full px-3.5 py-2 rounded-xl bg-stone-950/80 border border-white/10 text-xs text-stone-200 focus:outline-none focus:border-amber-500"
            />
          </div>
        </div>

        <!-- Description -->
        <div>
          <label class="block text-xs font-semibold text-stone-300 mb-1.5">Description</label>
          <textarea 
            v-model="form.description"
            rows="2"
            placeholder="Description gourmande du plat, saveurs, mode de cuisson..."
            class="w-full px-3.5 py-2 rounded-xl bg-stone-950/80 border border-white/10 text-xs text-stone-200 placeholder:text-stone-600 focus:outline-none focus:border-amber-500 resize-none"
          ></textarea>
        </div>

        <!-- Interactive Ingredients Tag Manager -->
        <div>
          <label class="block text-xs font-semibold text-stone-300 mb-1.5">
            Ingrédients & Garnitures
          </label>
          <div class="flex gap-2 mb-2">
            <input 
              v-model="newIngredientInput"
              type="text"
              placeholder="Ajouter un ingrédient (ex: Sauce tomate, Kefta, Mozzarella...)"
              @keydown.enter.prevent="addIngredientTag"
              class="flex-1 px-3.5 py-2 rounded-xl bg-stone-950/80 border border-white/10 text-xs text-stone-200 placeholder:text-stone-600 focus:outline-none focus:border-amber-500"
            />
            <button
              type="button"
              @click="addIngredientTag"
              class="px-4 py-2 rounded-xl bg-stone-800 text-stone-200 hover:bg-stone-700 text-xs font-bold cursor-pointer"
            >
              + Ajouter
            </button>
          </div>
          <!-- Tags list -->
          <div class="flex flex-wrap gap-1.5 min-h-[32px] p-2 rounded-xl bg-stone-950/40 border border-white/5">
            <span 
              v-for="(ing, idx) in form.ingredients" 
              :key="idx"
              class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-stone-800 text-stone-200 text-xs border border-white/5"
            >
              <span>{{ ing }}</span>
              <button 
                type="button" 
                @click="removeIngredientTag(idx)"
                class="w-3.5 h-3.5 rounded-full hover:bg-red-500/30 text-stone-400 hover:text-red-300 flex items-center justify-center text-[10px] cursor-pointer"
              >
                ✕
              </button>
            </span>
            <span v-if="!form.ingredients || form.ingredients.length === 0" class="text-[11px] text-stone-500 italic">
              Aucun ingrédient spécifié pour l'instant.
            </span>
          </div>
        </div>

        <!-- Badges & Tags Manager -->
        <div>
          <label class="block text-xs font-semibold text-stone-300 mb-1.5">
            Badge / Étiquette (ex: Populaire, Spécial Chef...)
          </label>
          <div class="flex flex-col sm:flex-row gap-2">
            <input 
              v-model="form.badge"
              type="text"
              placeholder="Saisir un badge personnalisé"
              class="flex-1 px-3.5 py-2 rounded-xl bg-stone-950/80 border border-white/10 text-xs text-amber-300 placeholder:text-stone-600 focus:outline-none focus:border-amber-500"
            />
            <!-- Presets buttons -->
            <div class="flex flex-wrap gap-1">
              <button
                type="button"
                v-for="b in badgePresets"
                :key="b"
                @click="form.badge = form.badge === b ? '' : b"
                class="px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all cursor-pointer border"
                :class="form.badge === b ? 'bg-amber-500 text-stone-950 border-amber-400 font-bold' : 'bg-stone-800 text-stone-300 border-white/5 hover:text-white'"
              >
                {{ b }}
              </button>
            </div>
          </div>
        </div>

        <!-- Real 3D Model (.GLB / .USDZ) Links -->
        <div class="p-3.5 rounded-2xl bg-stone-950/70 border border-emerald-500/25 space-y-2.5">
          <div class="flex items-center justify-between">
            <label class="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
              <span>📦</span>
              <span>Modèle 3D Scanné (.GLB / .USDZ)</span>
            </label>
            <span class="text-[10px] text-stone-400">Optionnel (Polycam / KIRI / Scaniverse)</span>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div>
              <label class="block text-[10px] font-semibold text-stone-400 mb-1">URL Modèle .GLB (Web & Android)</label>
              <input
                v-model="form.model3dUrl"
                type="text"
                placeholder="/models/tajine.glb ou https://..."
                class="w-full px-3 py-2 rounded-xl bg-stone-900 border border-white/10 text-xs text-stone-200 placeholder:text-stone-600 focus:outline-none focus:border-emerald-400 font-mono"
              />
            </div>

            <div>
              <label class="block text-[10px] font-semibold text-stone-400 mb-1">URL Modèle .USDZ (iPhone ARKit)</label>
              <input
                v-model="form.modelUsdzUrl"
                type="text"
                placeholder="/models/tajine.usdz (optionnel)"
                class="w-full px-3 py-2 rounded-xl bg-stone-900 border border-white/10 text-xs text-stone-200 placeholder:text-stone-600 focus:outline-none focus:border-amber-400 font-mono"
              />
            </div>
          </div>

          <div class="flex items-center gap-3">
            <label class="text-[11px] text-stone-400 font-semibold shrink-0">Diamètre réel sur table (cm) :</label>
            <input
              v-model.number="diameterCm"
              type="number"
              min="12"
              max="50"
              step="1"
              class="w-20 px-2.5 py-1.5 rounded-xl bg-stone-900 border border-white/10 text-xs text-cyan-300 font-bold focus:outline-none focus:border-cyan-400"
            />
            <span class="text-[10px] text-stone-500">Utilisez « 📦 + 3D » dans la liste pour importer un fichier directement.</span>
          </div>
        </div>

        <!-- Quick Toggles: Popular, Veggie, Stock Availability -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2 border-t border-white/5">
          <!-- In Stock Toggle -->
          <label class="flex items-center gap-2 p-2.5 rounded-xl bg-stone-950/60 border border-white/5 cursor-pointer">
            <input 
              v-model="form.isAvailable" 
              type="checkbox"
              class="rounded text-amber-500 focus:ring-0 cursor-pointer"
            />
            <span class="text-xs text-stone-200 font-medium">
              {{ form.isAvailable !== false ? '✅ En Stock' : '❌ Rupture' }}
            </span>
          </label>

          <!-- Popular Toggle -->
          <label class="flex items-center gap-2 p-2.5 rounded-xl bg-stone-950/60 border border-white/5 cursor-pointer">
            <input 
              v-model="form.isPopular" 
              type="checkbox"
              class="rounded text-amber-500 focus:ring-0 cursor-pointer"
            />
            <span class="text-xs text-stone-200 font-medium">⭐ Coup de cœur</span>
          </label>

          <!-- Vegetarian Toggle -->
          <label class="flex items-center gap-2 p-2.5 rounded-xl bg-stone-950/60 border border-white/5 cursor-pointer">
            <input 
              v-model="form.isVegetarian" 
              type="checkbox"
              class="rounded text-emerald-500 focus:ring-0 cursor-pointer"
            />
            <span class="text-xs text-stone-200 font-medium">🌱 Végétarien</span>
          </label>
        </div>
      </div>

      <!-- Modal Footer Action -->
      <div class="px-5 py-4 border-t border-white/10 bg-stone-950/80 flex items-center justify-end gap-3">
        <button
          type="button"
          @click="emit('close')"
          class="px-4 py-2.5 rounded-xl bg-stone-800 text-stone-300 hover:text-white text-xs font-semibold cursor-pointer"
        >
          Annuler
        </button>
        <button
          type="button"
          @click="handleSave"
          class="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-stone-950 font-bold text-xs shadow-lg shadow-amber-500/30 hover:shadow-amber-500/50 active:scale-95 transition-all cursor-pointer flex items-center gap-2"
        >
          <span>{{ isEditing ? 'Enregistrer les Modifications' : 'Créer le Plat' }}</span>
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import type { Product, CategoryId } from '@/types/menu'
import { categories } from '@/data/categories'

const props = defineProps<{
  isOpen: boolean
  productToEdit?: Product | null
}>()

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'save', productData: Partial<Product>): void
}>()

const isEditing = computed(() => !!props.productToEdit)
const imageLoadError = ref(false)
const newIngredientInput = ref('')
const diameterCm = ref(28)

const badgePresets = ['Populaire', 'Chef Special', 'Nouveau', 'Fait Maison', 'Best-seller']

const sampleImages = [
  { label: '🍕 Pizza', url: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80' },
  { label: '🍔 Burger', url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80' },
  { label: '🥘 Tajine', url: 'https://images.unsplash.com/photo-1541518763669-27fef04b14ea?auto=format&fit=crop&w=800&q=80' },
  { label: '🥞 Crêpe', url: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=800&q=80' },
  { label: '🍹 Mojito', url: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80' }
]

const form = ref<Partial<Product>>({
  name: '',
  categoryId: 'specials' as CategoryId,
  price: 50,
  image: '',
  description: '',
  ingredients: [],
  badge: '',
  isVegetarian: false,
  isPopular: false,
  isAvailable: true,
  prepTimeMinutes: 15,
  calories: 400
})

watch(() => props.productToEdit, (prod) => {
  if (prod) {
    form.value = {
      ...prod,
      ingredients: prod.ingredients ? [...prod.ingredients] : [],
      isAvailable: prod.isAvailable !== false
    }
    diameterCm.value = Math.round((prod.scannedDiameterMeters || 0.28) * 100)
  } else {
    form.value = {
      name: '',
      categoryId: 'specials' as CategoryId,
      price: 50,
      image: '',
      description: '',
      ingredients: [],
      badge: '',
      isVegetarian: false,
      isPopular: false,
      isAvailable: true,
      prepTimeMinutes: 15,
      calories: 400,
      model3dUrl: '',
      modelUsdzUrl: '',
      scannedDiameterMeters: 0.28
    }
    diameterCm.value = 28
  }
  newIngredientInput.value = ''
}, { immediate: true })

function addIngredientTag() {
  const ing = newIngredientInput.value.trim()
  if (!ing) return
  if (!form.value.ingredients) {
    form.value.ingredients = []
  }
  if (!form.value.ingredients.includes(ing)) {
    form.value.ingredients.push(ing)
  }
  newIngredientInput.value = ''
}

function removeIngredientTag(idx: number) {
  if (form.value.ingredients) {
    form.value.ingredients.splice(idx, 1)
  }
}

function handleSave() {
  if (!form.value.name?.trim()) {
    alert('Veuillez renseigner le nom du plat.')
    return
  }
  if (form.value.price === undefined || form.value.price < 0) {
    alert('Veuillez renseigner un prix valide en DH.')
    return
  }
  const cleanGlb = form.value.model3dUrl?.trim() || undefined
  const cleanUsdz = form.value.modelUsdzUrl?.trim() || undefined
  const safeDiameterMeters = Math.max(0.12, Math.min(0.5, (diameterCm.value || 28) / 100))

  emit('save', {
    ...form.value,
    model3dUrl: cleanGlb,
    modelUsdzUrl: cleanUsdz,
    has3DModel: Boolean(cleanGlb),
    modelSource: cleanGlb ? 'scan-3d' : 'fallback',
    scannedDiameterMeters: safeDiameterMeters
  })
}
</script>
