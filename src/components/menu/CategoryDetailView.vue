<template>
  <div class="space-y-5 pb-32 select-none">
    <!-- SVG ClipPath Definitions (if needed) -->
    <svg width="0" height="0" class="absolute pointer-events-none" aria-hidden="true">
      <defs>
        <clipPath id="detail-shape-cloud" clipPathUnits="objectBoundingBox">
          <path d="M 0.5 0.05 C 0.65 0.02, 0.78 0.1, 0.88 0.22 C 0.98 0.35, 0.98 0.55, 0.92 0.7 C 0.86 0.85, 0.72 0.96, 0.55 0.98 C 0.38 1.0, 0.2 0.94, 0.1 0.8 C 0.0 0.66, 0.0 0.45, 0.08 0.3 C 0.16 0.15, 0.32 0.08, 0.5 0.05 Z" />
        </clipPath>
      </defs>
    </svg>

    <!-- 1. TOP STICKY BAR: ORDER CAPSULE BAR (Swapped from Bottom to Top - Exactly Image 2!) -->
    <div class="sticky top-14 z-30 -mx-2 px-2 py-2.5 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-stone-200/80">
      <div class="max-w-md sm:max-w-lg mx-auto p-1.5 sm:p-2 rounded-full bg-stone-950/95 backdrop-blur-xl border border-white/20 shadow-xl flex items-center justify-between gap-2.5">
        <!-- Left: White Price Pill (Total: XX DH) -->
        <div class="px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full bg-white text-stone-950 font-black text-xs sm:text-sm flex items-center gap-1.5 shadow-md shrink-0">
          <span class="text-[11px] text-stone-500 font-sans font-bold">Total:</span>
          <span class="font-sans font-black text-stone-950 text-sm sm:text-base">{{ totalAmount }}</span>
          <span class="text-[11px] font-black text-rose-700">DH</span>
        </div>

        <!-- Center: Quick Return Icon Button (←) -->
        <button
          @click="handleBack"
          class="p-2 sm:p-2.5 rounded-full bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white transition-colors cursor-pointer shrink-0 active:scale-95"
          title="Retour aux catégories"
        >
          <svg class="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </button>

        <!-- Right: Red Capsule Button ((1) Commande →) -->
        <button
          @click="isCartOpen = true"
          class="flex-1 py-2 sm:py-2.5 px-3 sm:px-4 rounded-full bg-gradient-to-r from-red-600 via-rose-700 to-red-800 hover:from-red-700 hover:to-rose-800 text-white font-black text-xs sm:text-sm shadow-md active:scale-95 transition-all flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap min-w-0"
        >
          <span class="w-5 h-5 rounded-full bg-white text-rose-800 text-[11px] flex items-center justify-center font-black shrink-0">
            {{ totalCount }}
          </span>
          <span class="whitespace-nowrap">{{ t('yourOrder') }}</span>
          <span class="shrink-0">→</span>
        </button>
      </div>
    </div>

    <!-- 2. HUGE 4K HERO IMAGE WITH INTEGRATED TITLE & DOUBLE WAVE DIVIDER -->
    <div class="relative w-full rounded-3xl overflow-hidden shadow-xl bg-stone-900 group">
      <!-- 4K Hero Food Image -->
      <div class="relative w-full h-64 sm:h-80 md:h-96 overflow-hidden">
        <img 
          :src="currentCategory.heroImage" 
          :alt="currentCategory.name"
          class="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
          loading="eager"
          decoding="async"
          fetchpriority="high"
        />

        <!-- Top Gradient Overlay -->
        <div class="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-stone-950/70 via-stone-950/20 to-transparent pointer-events-none"></div>

        <!-- Category Title Overlay on Hero -->
        <div class="absolute top-4 left-4 right-4 z-10 flex items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <span class="px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-stone-950 font-black text-xs sm:text-sm shadow-lg flex items-center gap-1.5 font-serif">
              <span>{{ currentCategory.iconEmoji }}</span>
              <span class="uppercase tracking-wider">{{ getCategoryName(currentCategory.id, currentCategory.shortTitle || currentCategory.name) }}</span>
            </span>
          </div>

          <span class="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-amber-300 font-black text-xs shadow-lg flex items-center gap-1 border border-white/10">
            <span>⭐</span>
            <span class="text-white">4.9</span>
          </span>
        </div>

        <!-- Bottom Hero Gradient for Title Legibility -->
        <div class="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-stone-950/80 via-stone-950/30 to-transparent pointer-events-none"></div>

        <!-- Big Category Name at Bottom of Image -->
        <div class="absolute bottom-8 left-5 right-5 z-10 text-white">
          <h1 class="font-serif font-black text-2xl sm:text-4xl drop-shadow-md tracking-tight leading-tight">
            {{ getCategoryName(currentCategory.id, currentCategory.name) }}
          </h1>
          <p class="text-xs sm:text-sm text-white/90 font-medium drop-shadow-xs line-clamp-1 mt-0.5">
            {{ currentCategory.tagline || 'Espace Zakatel • Préparé à la minute avec amour' }}
          </p>
        </div>

        <!-- DOUBLE WAVE DIVIDER AT BOTTOM OF HERO -->
        <div class="absolute -bottom-1 left-0 right-0 w-full overflow-hidden leading-none pointer-events-none z-10">
          <svg 
            viewBox="0 0 1200 120" 
            preserveAspectRatio="none" 
            class="relative block w-full h-10 sm:h-14"
          >
            <!-- 1. Signature Pink Accent Wave Stroke -->
            <path 
              d="M0,45 C300,105 600,0 900,60 C1050,90 1150,75 1200,60" 
              fill="none" 
              stroke="#f43f5e" 
              stroke-width="5" 
              stroke-linecap="round"
              class="drop-shadow-xs"
            />
            <!-- 2. Smooth White Wave Mask -->
            <path 
              d="M0,50 C300,110 600,5 900,65 C1050,95 1150,80 1200,65 L1200,120 L0,120 Z" 
              fill="#ffffff" 
            />
          </svg>
        </div>
      </div>
    </div>

    <!-- NOTE: The white info card under the hero image has been REMOVED as requested ("w hadi gl3ha li t7t tswira") -->

    <!-- SPECIAL JUICE / DRINK ANIMATION: "3assir ka ytkhwa f chi kas" (For Jus, Cocktails & Sodas) -->
    <div 
      v-if="currentCategory.id === 'jus' || currentCategory.id === 'cocktails' || currentCategory.id === 'soda-canette'"
      class="relative overflow-hidden rounded-3xl p-5 sm:p-6 text-white shadow-xl shadow-orange-950/15"
      :class="currentCategory.id === 'jus' 
        ? 'bg-gradient-to-br from-amber-400 via-orange-500 to-rose-600' 
        : currentCategory.id === 'cocktails' 
          ? 'bg-gradient-to-br from-cyan-400 via-teal-500 to-blue-600' 
          : 'bg-gradient-to-br from-red-500 via-rose-600 to-red-700'"
    >
      <div class="absolute -top-12 -right-12 w-48 h-48 bg-white/20 rounded-full blur-2xl pointer-events-none"></div>
      <div class="absolute -bottom-8 -left-8 w-40 h-40 bg-black/15 rounded-full blur-xl pointer-events-none"></div>

      <div class="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-5">
        <div class="space-y-2 text-center sm:text-left flex-1">
          <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 text-stone-950 font-black text-[10px] sm:text-xs uppercase tracking-wider shadow-sm">
            <span>✨</span>
            <span>{{ currentCategory.id === 'jus' ? '100% Pressé à la minute' : currentCategory.id === 'cocktails' ? 'Frappé & Rafraîchissant' : 'Ice Cold & Pétillant' }}</span>
          </div>

          <h2 class="font-serif font-black text-2xl sm:text-3xl text-white tracking-tight leading-tight">
            {{ getCategoryName(currentCategory.id, currentCategory.name) }}
          </h2>

          <p class="text-xs sm:text-sm text-white/90 font-medium max-w-sm">
            {{ currentCategory.description || 'Des ingrédients gorgés de soleil, préparés sous vos yeux avec fraîcheur.' }}
          </p>
        </div>

        <!-- Pouring Juice Animation -->
        <div class="relative w-36 h-44 sm:w-40 sm:h-48 shrink-0 flex items-center justify-center">
          <svg class="w-full h-full drop-shadow-2xl overflow-visible" viewBox="0 0 160 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="detailJuiceGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#fbbf24" />
                <stop offset="50%" stop-color="#f97316" />
                <stop offset="100%" stop-color="#e11d48" />
              </linearGradient>

              <linearGradient id="detailStreamGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#fef08a" stop-opacity="0.9" />
                <stop offset="50%" stop-color="#f97316" stop-opacity="0.95" />
                <stop offset="100%" stop-color="#e11d48" />
              </linearGradient>

              <clipPath id="detailGlassInner">
                <path d="M 45 45 L 53 170 C 54 178, 64 182, 80 182 C 96 182, 106 178, 107 170 L 115 45 Z" />
              </clipPath>
            </defs>

            <path 
              d="M 80 0 Q 78 30 79 90" 
              stroke="url(#detailStreamGrad)" 
              stroke-width="7" 
              stroke-linecap="round" 
              class="animate-stream-flow"
            />
            <path 
              d="M 79 0 Q 77 30 78 90" 
              stroke="#ffffff" 
              stroke-width="2" 
              stroke-linecap="round" 
              opacity="0.75"
              class="animate-pulse"
            />

            <circle cx="72" cy="88" r="3" fill="#fbbf24" class="animate-ping" opacity="0.7" />
            <circle cx="88" cy="86" r="2.5" fill="#f97316" class="animate-ping" opacity="0.8" style="animation-delay: 0.2s;" />
            <circle cx="77" cy="82" r="2" fill="#fff" class="animate-ping" opacity="0.9" style="animation-delay: 0.4s;" />

            <g clip-path="url(#detailGlassInner)">
              <rect x="30" y="85" width="100" height="110" fill="url(#detailJuiceGrad)" class="animate-juice-level" />
              <path 
                d="M 40 85 Q 60 78 80 85 T 120 85 L 120 100 L 40 100 Z" 
                fill="#fef08a" 
                opacity="0.7"
                class="animate-wave-surface"
              />
              <rect x="58" y="105" width="16" height="16" rx="4" fill="#ffffff" opacity="0.35" transform="rotate(15 66 113)" />
              <rect x="82" y="130" width="18" height="18" rx="4" fill="#ffffff" opacity="0.3" transform="rotate(-12 91 139)" />
              <circle cx="65" cy="150" r="3" fill="#ffffff" opacity="0.6" class="animate-bubble-1" />
              <circle cx="78" cy="165" r="2.5" fill="#ffffff" opacity="0.5" class="animate-bubble-2" />
              <circle cx="92" cy="145" r="3.5" fill="#ffffff" opacity="0.6" class="animate-bubble-3" />
            </g>

            <path 
              d="M 45 45 L 53 170 C 54 180, 64 185, 80 185 C 96 185, 106 180, 107 170 L 115 45" 
              stroke="#ffffff" 
              stroke-width="3" 
              stroke-linecap="round" 
              stroke-linejoin="round"
              fill="rgba(255,255,255,0.08)"
            />
            <ellipse cx="80" cy="45" rx="35" ry="7" stroke="#ffffff" stroke-width="3" fill="rgba(255,255,255,0.15)" />
            <ellipse cx="80" cy="180" rx="27" ry="5" fill="#ffffff" opacity="0.35" />

            <g transform="translate(105, 30)">
              <path d="M 0 0 A 22 22 0 0 1 38 15 Z" fill="#fbbf24" stroke="#d97706" stroke-width="2" />
              <path d="M 3 3 A 19 19 0 0 1 35 15 Z" fill="#f97316" />
              <path d="M 5 5 A 16 16 0 0 1 32 15 Z" fill="#ea580c" />
              <circle cx="18" cy="11" r="2" fill="#fff" opacity="0.8" />
            </g>

            <line x1="68" y1="20" x2="88" y2="155" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round" />
            <line x1="68" y1="20" x2="88" y2="155" stroke="#e11d48" stroke-width="4.5" stroke-linecap="round" stroke-dasharray="8 8" />
          </svg>
        </div>
      </div>
    </div>

    <!-- Special Parfums Box for Glaces (as in PDF) -->
    <div 
      v-if="currentCategory.id === 'glaces'"
      class="p-4 rounded-2xl bg-pink-50 border border-pink-200 text-pink-950 space-y-1 shadow-2xs"
    >
      <div class="flex items-center gap-2 text-pink-700 font-bold text-xs uppercase tracking-wider">
        <span>🍨</span>
        <span>{{ t('parfumsTitle') }}</span>
      </div>
      <p class="text-xs text-pink-900/80 leading-relaxed font-medium">
        Vanille • Chocolat • Citron • Fraise • Café • Yaourt • Mangue • Pistache • Nougat Praliné • Babel • Oreo • Caramel • Kiwi • Framboise • Chewing-gum.
      </p>
    </div>

    <!-- Special Info for Menu Enfants (as in PDF) -->
    <div 
      v-if="currentCategory.id === 'menu-enfants'"
      class="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-950 flex items-center justify-between shadow-2xs"
    >
      <div>
        <p class="text-xs font-bold text-rose-800 uppercase">{{ t('kidsFormulaTitle') }}</p>
        <p class="text-[11px] text-stone-600 mt-0.5 font-medium">{{ t('kidsFormulaDesc') }}</p>
      </div>
      <span class="text-2xl font-black text-rose-600">69 DH</span>
    </div>

    <!-- Sub-group Tabs if available (e.g., Petits vs Grands for Tajines) -->
    <div 
      v-if="currentCategory.subGroups && currentCategory.subGroups.length > 0"
      class="flex items-center gap-2 p-1.5 bg-stone-100 rounded-2xl border border-stone-200"
    >
      <button
        @click="selectedSubCategoryId = 'all'"
        class="flex-1 py-2 px-3 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer"
        :class="selectedSubCategoryId === 'all'
          ? 'bg-rose-700 text-white shadow-xs'
          : 'text-stone-600 hover:text-stone-900'"
      >
        {{ t('all') }}
      </button>

      <button
        v-for="sub in currentCategory.subGroups"
        :key="sub"
        @click="selectedSubCategoryId = sub"
        class="flex-1 py-2 px-3 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer"
        :class="selectedSubCategoryId === sub
          ? 'bg-rose-700 text-white shadow-xs'
          : 'text-stone-600 hover:text-stone-900'"
      >
        {{ sub }}
      </button>
    </div>

    <!-- 3. ARTICLES / PRODUCTS SECTION: Clean & Directly below Hero -->
    <div class="space-y-4 pt-1">
      <div class="flex items-center justify-between px-1">
        <h2 class="font-serif font-black text-xl sm:text-2xl text-stone-900 tracking-tight">
          Nos Délices & Spécialités
        </h2>
        <span class="text-xs text-stone-500 font-semibold">
          {{ displayedProducts.length }} {{ t('choices') }}
        </span>
      </div>

      <!-- Subdivision Layout if Grouped (like - Petits - and - Grands - in Tajines) -->
      <div v-if="groupedProducts && selectedSubCategoryId === 'all'" class="space-y-6">
        <div v-for="(items, groupName) in groupedProducts" :key="groupName" class="space-y-3">
          <!-- Division Banner from Menu Image -->
          <div class="flex items-center gap-3">
            <div class="h-[1px] flex-1 bg-rose-200"></div>
            <span class="text-xs sm:text-sm font-serif font-black uppercase tracking-widest text-rose-900 px-3 py-0.5 rounded-full bg-rose-50 border border-rose-200 shadow-2xs">
              - {{ groupName }} -
            </span>
            <div class="h-[1px] flex-1 bg-rose-200"></div>
          </div>

          <!-- Sleek Borderless Products List (Background shows through, no heavy cards) -->
          <div class="flex flex-col">
            <ProductCard
              v-for="product in items"
              :key="product.id"
              :product="product"
            />
          </div>
        </div>
      </div>

      <!-- Sleek Borderless Products List (Background shows through, no heavy cards) -->
      <div v-else class="flex flex-col">
        <ProductCard
          v-for="product in displayedProducts"
          :key="product.id"
          :product="product"
        />
      </div>
    </div>

    <!-- 4. BOTTOM FIXED/STICKY BAR: CATEGORY SWITCHER & RETURN (Swapped from Top to Bottom - Exactly Image 1!) -->
    <div class="fixed bottom-3 left-2 right-2 sm:left-4 sm:right-4 z-40 max-w-md sm:max-w-lg mx-auto">
      <div class="p-2 sm:p-2.5 rounded-3xl bg-white/95 backdrop-blur-xl border border-stone-200/90 shadow-2xl space-y-1.5">
        <!-- Horizontal Scrollable Category Pills -->
        <div class="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5 px-0.5">
          <!-- Return to Categories Pill Button -->
          <button
            @click="handleBack"
            class="shrink-0 py-2 px-3 sm:px-3.5 rounded-full bg-stone-900 hover:bg-stone-800 text-white font-black text-xs shadow-xs flex items-center gap-1.5 cursor-pointer active:scale-95 transition-all"
            title="Retour aux catégories"
          >
            <svg class="w-3.5 h-3.5 stroke-[3] text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            <span class="text-[11px] uppercase tracking-wider font-sans">{{ t('backToCategories') }}</span>
          </button>

          <!-- Category Pills -->
          <button
            v-for="cat in categories"
            :key="cat.id"
            @click="switchCategory(cat.id)"
            class="shrink-0 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all duration-200 flex items-center gap-1.5 cursor-pointer shadow-2xs"
            :class="cat.id === currentCategory.id
              ? 'bg-rose-700 text-white shadow-xs font-black scale-105'
              : 'bg-stone-100 hover:bg-stone-200 text-stone-700 hover:text-stone-950 border border-stone-200/60'"
          >
            <span>{{ cat.iconEmoji }}</span>
            <span>{{ getCategoryName(cat.id, cat.shortTitle || cat.name) }}</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useMenu } from '@/composables/useMenu'
import { useCart } from '@/composables/useCart'
import { useSound } from '@/composables/useSound'
import { useLanguage } from '@/composables/useLanguage'
import ProductCard from '@/components/menu/ProductCard.vue'
import type { CategoryId } from '@/types/menu'

const { 
  categories, 
  currentCategory, 
  displayedProducts, 
  groupedProducts,
  selectedSubCategoryId, 
  openCategory, 
  clearCategory,
  isCartOpen
} = useMenu()

const { totalCount, totalAmount } = useCart()
const { playClick } = useSound()
const { t, getCategoryName } = useLanguage()

function handleBack() {
  playClick()
  clearCategory()
}

function switchCategory(id: CategoryId) {
  playClick()
  openCategory(id)
}
</script>

<style scoped>
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

/* Pouring Juice & Glass Stream Animations */
@keyframes streamFlow {
  0% {
    stroke-dashoffset: 0;
    opacity: 0.85;
  }
  50% {
    opacity: 1;
    transform: scaleX(1.08);
  }
  100% {
    stroke-dashoffset: -20;
    opacity: 0.85;
  }
}

@keyframes waveSurface {
  0%, 100% {
    transform: translateX(0) scaleY(1);
  }
  50% {
    transform: translateX(-4px) scaleY(1.15);
  }
}

@keyframes bubbleRise {
  0% {
    transform: translateY(0) scale(0.8);
    opacity: 0;
  }
  30% {
    opacity: 0.7;
  }
  80% {
    opacity: 0.8;
  }
  100% {
    transform: translateY(-40px) scale(1.2);
    opacity: 0;
  }
}

.animate-stream-flow {
  animation: streamFlow 1.2s ease-in-out infinite;
}

.animate-wave-surface {
  animation: waveSurface 2s ease-in-out infinite;
}

.animate-bubble-1 {
  animation: bubbleRise 2.5s ease-in infinite;
}

.animate-bubble-2 {
  animation: bubbleRise 3.2s ease-in infinite 0.8s;
}

.animate-bubble-3 {
  animation: bubbleRise 2.8s ease-in infinite 1.4s;
}
</style>
