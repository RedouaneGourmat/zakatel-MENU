<template>
  <div 
    class="group relative flex items-center justify-between gap-3 sm:gap-5 py-4 sm:py-5 px-2.5 sm:px-4 rounded-3xl hover:bg-white/50 active:bg-white/70 transition-all duration-300 cursor-pointer border-b border-stone-200/50 last:border-b-0"
    @click="openProductDetail(product)"
  >
    <!-- Left: 100% GOURMET ROUND PLATE ("Tbsil Mdwer" - Enlarged, Floating, Ceramic Porcelain Depth) -->
    <div class="relative w-28 h-28 sm:w-36 sm:h-36 shrink-0 transition-transform duration-500 group-hover:scale-105">
      <!-- 1. Realistic Floating Plate Shadow (Depth on page background) -->
      <div class="absolute inset-0 rounded-full bg-stone-950/20 blur-md translate-y-2.5 scale-95 pointer-events-none"></div>

      <!-- 2. Ceramic Porcelain Plate Outer Rim -->
      <div class="relative w-full h-full rounded-full p-2 sm:p-2.5 bg-gradient-to-br from-white via-[#FDFBF7] to-[#E9E4DC] shadow-xl border border-stone-200/90 ring-4 ring-white/90 overflow-hidden flex items-center justify-center">
        <!-- Inner Plate Groove (Tbsil Hollow Bowl) -->
        <div class="w-full h-full rounded-full overflow-hidden bg-white flex items-center justify-center relative p-1 shadow-inner border border-stone-200/60">
          <img 
            :src="product.image || currentCategory.heroImage" 
            :alt="product.name"
            class="w-full h-full transform group-hover:scale-110 transition-transform duration-700 ease-out"
            :class="isIsolatedDish(product.image) ? 'object-contain mix-blend-multiply scale-90' : 'object-cover'"
            loading="lazy"
            decoding="async"
          />

          <!-- Inner Plate Glaze Reflection -->
          <div class="absolute inset-0 rounded-full bg-gradient-to-tr from-transparent via-white/25 to-transparent pointer-events-none"></div>
        </div>
      </div>

      <!-- 3. Floating Quick-Add Cart Badge (Matching Images 8 & 9 - Top Right of Plate!) -->
      <button
        @click.stop="handleQuickAdd($event)"
        class="absolute -top-1 -right-1 sm:top-0 sm:right-0 w-8 h-8 sm:w-9 sm:h-9 rounded-2xl bg-gradient-to-br from-amber-500 via-orange-500 to-amber-600 text-white shadow-lg shadow-orange-950/25 flex items-center justify-center border-2 border-white text-xs sm:text-sm font-bold active:scale-90 transition-transform cursor-pointer z-10"
        title="Ajouter au panier"
      >
        <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/>
        </svg>
      </button>
    </div>

    <!-- Center: Dish Details beside plate ("7daha smiya") -->
    <div class="flex-1 min-w-0 pr-1 space-y-1">
      <!-- Badge & AR Button -->
      <div class="flex flex-wrap items-center gap-1.5 pt-0.5">
        <span v-if="product.badge || product.isPopular" class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-50 text-rose-800 text-[10px] font-black border border-rose-200/80 shadow-2xs">
          <span>✨</span>
          <span>{{ product.badge || 'Populaire' }}</span>
        </span>

        <!-- AR 3D Table Button -->
        <button
          @click.stop="openArViewer(product)"
          class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-black shadow-2xs active:scale-95 transition-all cursor-pointer border"
          :class="
            product.model3dUrl
              ? 'bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-900 border-emerald-400/50'
              : 'bg-amber-500/15 hover:bg-amber-500/25 text-amber-900 border-amber-400/40'
          "
          title="Voir ce plat posé sur votre table en Réalité Augmentée 3D"
        >
          <span>{{ product.model3dUrl ? '✨ 3D Réel (AR)' : '👁️ 3D Table (AR)' }}</span>
        </button>
      </div>

      <!-- Dish Name -->
      <h3 class="font-serif font-black text-base sm:text-lg md:text-xl text-stone-900 group-hover:text-rose-700 transition-colors leading-tight line-clamp-1">
        {{ product.name }}
      </h3>

      <!-- Description / Ingredients -->
      <p v-if="product.description" class="text-xs sm:text-sm text-stone-500 font-medium line-clamp-2 leading-relaxed">
        {{ product.description }}
      </p>

      <!-- Price -->
      <div class="pt-0.5 flex items-baseline gap-1">
        <span class="font-sans font-black text-stone-950 text-base sm:text-xl">{{ product.price }}</span>
        <span class="text-xs font-black text-rose-700">DH</span>
      </div>
    </div>

    <!-- Right: Sleek Add Pill Button ("ajouter") -->
    <button
      @click.stop="handleQuickAdd($event)"
      class="relative group/addBtn shrink-0 py-2 sm:py-2.5 px-3.5 sm:px-5 rounded-full bg-gradient-to-r from-red-600 via-rose-700 to-red-800 hover:from-red-700 hover:to-rose-800 text-white font-black text-xs sm:text-sm shadow-md shadow-rose-950/20 active:scale-90 transition-all duration-200 flex items-center gap-1.5 cursor-pointer select-none"
      title="Ajouter au panier"
    >
      <span class="text-sm sm:text-base font-black leading-none">+</span>
      <span class="uppercase tracking-wider font-sans text-[11px] sm:text-xs">{{ t('add') }}</span>
    </button>
  </div>
</template>

<script setup lang="ts">
import type { Product } from '@/types/menu'
import { useMenu } from '@/composables/useMenu'
import { useCart } from '@/composables/useCart'
import { useSound } from '@/composables/useSound'
import { useFlyToCart } from '@/composables/useFlyToCart'
import { useLanguage } from '@/composables/useLanguage'
import { useAR } from '@/composables/useAR'

const props = defineProps<{
  product: Product
}>()

const { openProductDetail, currentCategory, triggerRecommendation } = useMenu()
const { addToCart } = useCart()
const { playAddToCart } = useSound()
const { animateFlyToCart } = useFlyToCart()
const { t } = useLanguage()
const { openArViewer } = useAR()

function isIsolatedDish(url?: string): boolean {
  if (!url) return false
  return url.startsWith('/images/dishes/') || url.includes('PNG') || url.includes('.png')
}

function handleQuickAdd(event: MouseEvent) {
  playAddToCart()
  addToCart(props.product, 1)

  // Fly to Cart Animation
  animateFlyToCart(event, props.product.image || currentCategory.value.heroImage, () => {
    triggerRecommendation(props.product)
  })
}
</script>
