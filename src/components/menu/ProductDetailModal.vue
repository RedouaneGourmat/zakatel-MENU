<template>
  <div 
    v-if="isDetailModalOpen && selectedProduct"
    class="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 animate-fade-in select-none"
    @click.self="closeProductDetail"
  >
    <div 
      class="bg-white border border-stone-200/90 rounded-3xl max-w-lg w-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl animate-scale-up"
    >
      <!-- Real 4K High-Res Banner with Image 2 Style Wave Transition -->
      <div 
        class="relative w-full h-60 sm:h-72 shrink-0 overflow-hidden flex items-center justify-center"
        :class="isIsolatedDish(selectedProduct.image) ? 'bg-gradient-to-br from-stone-100 via-[#FAF8F5] to-stone-200 p-4' : 'bg-stone-900'"
      >
        <img 
          :src="selectedProduct.image || currentCategory.heroImage" 
          :alt="selectedProduct.name"
          class="w-full h-full transform transition-transform duration-700"
          :class="isIsolatedDish(selectedProduct.image) ? 'object-contain mix-blend-multiply drop-shadow-2xl scale-95' : 'object-cover'"
        />

        <!-- Big Clear Close Button -->
        <button 
          @click="closeProductDetail"
          class="absolute top-3.5 right-3.5 px-3.5 py-1.5 rounded-full bg-stone-950/80 hover:bg-black text-white hover:text-amber-300 backdrop-blur-md shadow-2xl hover:scale-105 active:scale-95 transition-all cursor-pointer z-20 flex items-center gap-1.5 border border-white/20 font-black text-xs"
          title="Fermer la fenêtre"
        >
          <svg class="w-4 h-4 text-white stroke-[2.5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
          <span>{{ t('close') }}</span>
        </button>

        <!-- Category Tag on Top Left -->
        <div class="absolute top-3.5 left-3.5 flex items-center gap-1.5 text-xs text-stone-900 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full font-bold shadow-md">
          <span>{{ currentCategory.iconEmoji }}</span>
          <span>{{ getCategoryName(currentCategory.id, currentCategory.name) }}</span>
        </div>

        <!-- Graceful Wave Divider Between Photo & Content (Image 2 Right Screen Style) -->
        <div class="absolute bottom-0 left-0 right-0 leading-none pointer-events-none">
          <svg class="w-full h-6 sm:h-8 block" viewBox="0 0 1200 60" preserveAspectRatio="none">
            <path 
              d="M 0 30 
                 C 200 60, 400 0, 600 30 
                 C 800 60, 1000 0, 1200 30 
                 L 1200 60 
                 L 0 60 
                 Z" 
              fill="#ffffff"
            />
          </svg>
        </div>
      </div>

      <!-- Scrollable Content -->
      <div class="px-5 sm:px-6 py-3 overflow-y-auto space-y-4">
        <!-- Title, Origin & Stepper (Image 2 Style) -->
        <div class="flex items-start justify-between gap-3">
          <div class="space-y-1 flex-1">
            <h2 class="text-2xl sm:text-3xl font-serif font-black text-stone-950 tracking-tight leading-tight">
              {{ selectedProduct.name }}
            </h2>
            <p class="text-xs font-semibold text-stone-500">
              Espace Zakatel • {{ currentCategory.tagline || t('restaurant') }}
            </p>
          </div>

          <!-- Quantity Stepper Pill (Image 2 Style) -->
          <div class="flex items-center gap-2.5 bg-stone-100 border border-stone-200/80 px-3 py-1.5 rounded-full shrink-0 shadow-2xs">
            <button 
              @click="quantity > 1 ? quantity-- : null"
              class="w-6 h-6 rounded-full bg-white text-stone-900 flex items-center justify-center font-black text-sm cursor-pointer shadow-xs active:scale-90"
            >
              -
            </button>
            <span class="font-black text-sm text-stone-950 min-w-4 text-center">{{ quantity.toString().padStart(2, '0') }}</span>
            <button 
              @click="quantity++"
              class="w-6 h-6 rounded-full bg-white text-stone-900 flex items-center justify-center font-black text-sm cursor-pointer shadow-xs active:scale-90"
            >
              +
            </button>
          </div>
        </div>

        <!-- Dish Highlights with Scallop Thumbnail & Description (Image 2 Style) -->
        <div class="flex items-start gap-3.5 bg-stone-50/80 p-3.5 rounded-2xl border border-stone-200/60">
          <!-- Small Scallop Dish Frame -->
          <div class="w-16 h-16 sm:w-20 sm:h-20 shrink-0 drop-shadow-sm">
            <div 
              class="w-full h-full bg-amber-500/10 p-0.5"
              style="clip-path: url(#scallop-badge);"
            >
              <img 
                :src="selectedProduct.image || currentCategory.heroImage" 
                :alt="selectedProduct.name"
                class="w-full h-full object-cover"
              />
            </div>
          </div>

          <div class="space-y-1.5 flex-1 min-w-0">
            <!-- Badges -->
            <div class="flex flex-wrap gap-1.5">
              <span 
                v-if="selectedProduct.badge"
                class="px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-rose-50 border border-rose-200 text-rose-900"
              >
                {{ selectedProduct.badge }}
              </span>
              <span 
                v-if="selectedProduct.isVegetarian"
                class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 border border-emerald-300 text-emerald-800"
              >
                🌱 {{ t('veggie') }}
              </span>
              <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-stone-200/70 text-stone-700">
                ⭐ 100% Frais
              </span>
            </div>

            <!-- Description -->
            <p class="text-xs sm:text-sm text-stone-600 leading-relaxed font-medium">
              {{ selectedProduct.description }}
            </p>
          </div>
        </div>

        <!-- 3D Table AR Camera Trigger Button -->
        <button
          @click="openArViewer(selectedProduct)"
          class="w-full py-2.5 px-4 rounded-2xl text-white font-black text-xs sm:text-sm shadow-md active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer border border-white/20"
          :class="
            selectedProduct.model3dUrl
              ? 'bg-gradient-to-r from-emerald-500 via-teal-600 to-emerald-600 hover:from-emerald-600 hover:to-teal-700'
              : 'bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-600 hover:to-orange-600'
          "
        >
          <span class="text-base">{{ selectedProduct.model3dUrl ? '✨' : '👁️' }}</span>
          <span>
            {{
              selectedProduct.model3dUrl
                ? 'Voir ce plat en Vrai 3D sur ma table (AR)'
                : 'Poser ce plat sur ma table en 3D (Caméra AR)'
            }}
          </span>
          <span class="text-[10px] bg-black/25 px-2 py-0.5 rounded-full font-mono uppercase tracking-wider">
            {{ selectedProduct.model3dUrl ? '3D Réel' : 'Live AR' }}
          </span>
        </button>

        <!-- Ingredients List -->
        <div v-if="selectedProduct.ingredients && selectedProduct.ingredients.length > 0" class="space-y-1.5">
          <label class="text-[11px] font-black text-stone-500 uppercase tracking-wider">{{ t('recipeIngredients') }}</label>
          <div class="flex flex-wrap gap-1.5">
            <span 
              v-for="(ing, idx) in selectedProduct.ingredients" 
              :key="idx"
              class="px-2.5 py-1 rounded-xl bg-stone-100 text-xs font-semibold text-stone-800 border border-stone-200/80"
            >
              {{ ing }}
            </span>
          </div>
        </div>

        <!-- Special Request / Note Input -->
        <div class="space-y-1.5">
          <label class="text-xs font-bold text-stone-700">{{ t('specialInstructions') }}</label>
          <input 
            v-model="itemNotes"
            type="text"
            :placeholder="t('specialInstructionsPlaceholder')"
            class="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 focus:border-rose-600 focus:ring-2 focus:ring-rose-600/15 text-xs text-stone-900 placeholder:text-stone-400 focus:outline-none"
          />
        </div>
      </div>

      <!-- Modern Bottom Sticky Action Bar (Image 2 Right Screen Style: Price Pill + Black Add Button) -->
      <div class="p-3 sm:p-4 bg-emerald-600 border-t border-emerald-500 flex items-center justify-between gap-3 text-white">
        <!-- Floating Price Pill -->
        <div class="px-4 py-2.5 rounded-full bg-white text-stone-950 font-black text-sm sm:text-base shadow-sm flex items-center gap-1 shrink-0">
          <span>{{ selectedProduct.price * quantity }}</span>
          <span class="text-xs font-black text-emerald-700">DH</span>
        </div>

        <!-- Black Pill Add to Cart CTA -->
        <button
          @click="handleAddToCart($event)"
          class="flex-1 py-3 px-5 rounded-full bg-stone-950 hover:bg-black text-white font-black text-xs sm:text-sm shadow-md active:scale-95 transition-transform flex items-center justify-center gap-2 cursor-pointer border border-white/10"
        >
          <span>{{ t('addToOrder') }}</span>
          <span>→</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import confetti from 'canvas-confetti'
import { useMenu } from '@/composables/useMenu'
import { useCart } from '@/composables/useCart'
import { useSound } from '@/composables/useSound'
import { useFlyToCart } from '@/composables/useFlyToCart'
import { useLanguage } from '@/composables/useLanguage'
import { useAR } from '@/composables/useAR'

const { selectedProduct, isDetailModalOpen, closeProductDetail, currentCategory, triggerRecommendation } = useMenu()
const { addToCart } = useCart()
const { playAddToCart } = useSound()
const { animateFlyToCart } = useFlyToCart()
const { t, getCategoryName } = useLanguage()
const { openArViewer } = useAR()

function isIsolatedDish(url?: string): boolean {
  if (!url) return false
  return url.startsWith('/images/dishes/') || url.includes('PNG') || url.includes('.png')
}

const quantity = ref(1)
const itemNotes = ref('')

watch(selectedProduct, () => {
  quantity.value = 1
  itemNotes.value = ''
})

function handleAddToCart(event: MouseEvent) {
  if (!selectedProduct.value) return
  playAddToCart()
  addToCart(selectedProduct.value, quantity.value, itemNotes.value)

  confetti({
    particleCount: 35,
    spread: 60,
    origin: { y: 0.8 },
    colors: ['#b91c1c', '#e11d48', '#10b981']
  })

  const added = selectedProduct.value
  animateFlyToCart(event, added.image || currentCategory.value.heroImage)
  closeProductDetail()

  // Trigger recommendation popup after fly animation
  setTimeout(() => {
    triggerRecommendation(added)
  }, 400)
}
</script>

<style scoped>
@keyframes scaleUp {
  from {
    transform: scale(0.95);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}

.animate-scale-up {
  animation: scaleUp 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}
</style>
