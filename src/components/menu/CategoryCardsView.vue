<template>
  <div class="space-y-4 pt-1 select-none">
    <!-- SVG ClipPath Definitions: 6 UNIQUE ORGANIC SHAPES (Image 2 Style) -->
    <svg width="0" height="0" class="absolute pointer-events-none" aria-hidden="true">
      <defs>
        <!-- Shape 1: Wavy Cloud (Spaghetti in Image 2) -->
        <clipPath id="shape-cloud" clipPathUnits="objectBoundingBox">
          <path d="M 0.5 0.05 
                   C 0.65 0.02, 0.78 0.1, 0.88 0.22 
                   C 0.98 0.35, 0.98 0.55, 0.92 0.7 
                   C 0.86 0.85, 0.72 0.96, 0.55 0.98 
                   C 0.38 1.0, 0.2 0.94, 0.1 0.8 
                   C 0.0 0.66, 0.0 0.45, 0.08 0.3 
                   C 0.16 0.15, 0.32 0.08, 0.5 0.05 Z" />
        </clipPath>

        <!-- Shape 2: 8-Point Star Flower (Lasagna in Image 2) -->
        <clipPath id="shape-star8" clipPathUnits="objectBoundingBox">
          <path d="M 0.5 0 
                   C 0.58 0, 0.65 0.08, 0.72 0.08 
                   C 0.79 0.08, 0.86 0.01, 0.92 0.08 
                   C 0.98 0.14, 0.92 0.21, 0.92 0.28 
                   C 0.92 0.35, 1 0.42, 1 0.5 
                   C 1 0.58, 0.92 0.65, 0.92 0.72 
                   C 0.92 0.79, 0.98 0.86, 0.92 0.92 
                   C 0.86 0.98, 0.79 0.92, 0.72 0.92 
                   C 0.65 0.92, 0.58 1, 0.5 1 
                   C 0.42 1, 0.35 0.92, 0.28 0.92 
                   C 0.21 0.92, 0.14 0.98, 0.08 0.92 
                   C 0.01 0.86, 0.08 0.79, 0.08 0.72 
                   C 0.08 0.65, 0 0.58, 0 0.5 
                   C 0 0.42, 0.08 0.35, 0.08 0.28 
                   C 0.08 0.21, 0.01 0.14, 0.08 0.08 
                   C 0.14 0.01, 0.21 0.08, 0.28 0.08 
                   C 0.35 0.08, 0.42 0, 0.5 0 Z" />
        </clipPath>

        <!-- Shape 3: Curvy 4-Lobe Clover (Risotto in Image 2) -->
        <clipPath id="shape-clover" clipPathUnits="objectBoundingBox">
          <path d="M 0.5 0.12 
                   C 0.62 0.02, 0.76 0.02, 0.86 0.12 
                   C 0.98 0.24, 0.98 0.38, 0.88 0.5 
                   C 0.98 0.62, 0.98 0.76, 0.86 0.88 
                   C 0.76 0.98, 0.62 0.98, 0.5 0.88 
                   C 0.38 0.98, 0.24 0.98, 0.14 0.88 
                   C 0.02 0.76, 0.02 0.62, 0.12 0.5 
                   C 0.02 0.38, 0.02 0.24, 0.14 0.12 
                   C 0.24 0.02, 0.38 0.02, 0.5 0.12 Z" />
        </clipPath>

        <!-- Shape 4: Moorish Pointed Quatrefoil Arch (Minestrone in Image 2) -->
        <clipPath id="shape-quatrefoil" clipPathUnits="objectBoundingBox">
          <path d="M 0.5 0 
                   C 0.65 0.05, 0.75 0.15, 0.75 0.3 
                   C 0.85 0.25, 0.95 0.35, 1 0.5 
                   C 0.95 0.65, 0.85 0.75, 0.75 0.7 
                   C 0.75 0.85, 0.65 0.95, 0.5 1 
                   C 0.35 0.95, 0.25 0.85, 0.25 0.7 
                   C 0.15 0.75, 0.05 0.65, 0 0.5 
                   C 0.05 0.35, 0.15 0.25, 0.25 0.3 
                   C 0.25 0.15, 0.35 0.05, 0.5 0 Z" />
        </clipPath>

        <!-- Shape 5: 12-Point Spiky Sunburst Star (Arancini in Image 2) -->
        <clipPath id="shape-sunburst" clipPathUnits="objectBoundingBox">
          <path d="M 0.5 0 L 0.58 0.12 L 0.71 0.05 L 0.75 0.2 L 0.9 0.18 L 0.88 0.33 L 1 0.38 L 0.93 0.52 L 1 0.62 L 0.88 0.68 L 0.9 0.82 L 0.75 0.8 L 0.71 0.95 L 0.58 0.88 L 0.5 1 L 0.42 0.88 L 0.29 0.95 L 0.25 0.8 L 0.1 0.82 L 0.12 0.68 L 0 0.62 L 0.07 0.52 L 0 0.38 L 0.12 0.33 L 0.1 0.18 L 0.25 0.2 L 0.29 0.05 L 0.42 0.12 Z" />
        </clipPath>

        <!-- Shape 6: Soft Organic Tulip Wave -->
        <clipPath id="shape-tulip" clipPathUnits="objectBoundingBox">
          <path d="M 0.5 0.08 
                   C 0.7 0.02, 0.88 0.12, 0.94 0.3 
                   C 1.0 0.48, 0.94 0.7, 0.82 0.84 
                   C 0.7 0.98, 0.5 1.0, 0.32 0.94 
                   C 0.15 0.88, 0.04 0.72, 0.02 0.52 
                   C 0.0 0.32, 0.12 0.14, 0.3 0.08 Z" />
        </clipPath>
      </defs>
    </svg>

    <!-- Top Headline & Filter Bar (Matching Image 2 Top: "Cravings On Speed Dial" + "Filters" pill) -->
    <div class="flex items-center justify-between gap-3 px-1 pt-1 pb-1">
      <div>
        <h1 class="font-serif font-black text-2xl sm:text-3xl text-stone-950 tracking-tight leading-tight">
          Espace Zakatel
        </h1>
        <p class="text-xs font-semibold text-stone-500">
          Saveurs & Délices • Qualité 4K
        </p>
      </div>

      <!-- Quick Section Filters -->
      <div class="flex items-center gap-1.5 p-1 bg-stone-100 rounded-full border border-stone-200">
        <button
          @click="selectedSection = 'all'"
          class="px-3 py-1.5 rounded-full text-xs font-black transition-all cursor-pointer"
          :class="selectedSection === 'all' 
            ? 'bg-stone-900 text-white shadow-xs' 
            : 'text-stone-600 hover:text-stone-950'"
        >
          Tout
        </button>
        <button
          @click="selectedSection = 'restaurant'"
          class="px-3 py-1.5 rounded-full text-xs font-black transition-all cursor-pointer"
          :class="selectedSection === 'restaurant' 
            ? 'bg-rose-700 text-white shadow-xs' 
            : 'text-stone-600 hover:text-stone-950'"
        >
          Resto
        </button>
        <button
          @click="selectedSection = 'cafeteria'"
          class="px-3 py-1.5 rounded-full text-xs font-black transition-all cursor-pointer"
          :class="selectedSection === 'cafeteria' 
            ? 'bg-amber-600 text-white shadow-xs' 
            : 'text-stone-600 hover:text-stone-950'"
        >
          Café
        </button>
      </div>
    </div>

    <!-- STAGGERED 2-COLUMN MASONRY GRID (Right Column Offset Downwards, Different Cutout Shapes - Image 2 Style!) -->
    <div class="grid grid-cols-2 gap-3.5 sm:gap-4.5 items-start">
      <!-- COLUMN 1 (Left Column - Normal Baseline) -->
      <div class="flex flex-col gap-3.5 sm:gap-4.5">
        <div
          v-for="cat in leftColCategories"
          :key="cat.id"
          @click="handleSelect(cat.id)"
          class="relative cursor-pointer select-none rounded-[2rem] p-3.5 sm:p-5 flex flex-col justify-between transition-all duration-300 active:scale-95 shadow-md hover:shadow-xl hover:-translate-y-1 overflow-hidden"
          :class="getCardStyle(cat.id).bgClass"
        >
          <!-- Subtle Radial Glow Behind Food -->
          <div class="absolute top-8 left-1/2 -translate-x-1/2 w-32 h-32 rounded-full bg-white/20 blur-xl pointer-events-none"></div>

          <!-- Top: Large 4K Dish with UNIQUE ORGANIC SHAPE -->
          <div class="relative w-full flex items-center justify-center pt-2 pb-3">
            <div class="relative w-36 h-36 sm:w-44 sm:h-44 drop-shadow-xl transition-transform duration-500 hover:scale-105">
              <div 
                class="w-full h-full bg-stone-900/20 p-1"
                :style="{ clipPath: getCategoryShape(cat.id) }"
              >
                <img
                  :src="cat.heroImage"
                  :alt="cat.name"
                  class="w-full h-full object-cover transform hover:scale-110 transition-transform duration-700"
                  loading="eager"
                  decoding="async"
                  fetchpriority="high"
                />
              </div>
            </div>
          </div>

          <!-- Bottom: Category Details & Badges -->
          <div class="space-y-1.5 z-10">
            <h3 
              class="font-serif font-black text-lg sm:text-2xl leading-tight tracking-tight drop-shadow-2xs line-clamp-2"
              :class="getCardStyle(cat.id).titleClass"
            >
              {{ getCategoryName(cat.id, cat.name) }}
            </h3>

            <p 
              class="text-xs font-semibold leading-tight line-clamp-1 opacity-90"
              :class="getCardStyle(cat.id).subtitleClass"
            >
              {{ cat.tagline || t('restaurant') }}
            </p>

            <div class="pt-1 flex items-center justify-between gap-1.5">
              <span 
                class="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-black backdrop-blur-md shadow-2xs"
                :class="getCardStyle(cat.id).pillClass"
              >
                <span>⏱️</span>
                <span>{{ getCardStyle(cat.id).timeTag }}</span>
              </span>

              <span 
                class="w-7 h-7 rounded-full flex items-center justify-center font-black text-xs shadow-2xs"
                :class="getCardStyle(cat.id).arrowClass"
              >
                →
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- COLUMN 2 (Right Column - Offset Downwards by 36px to 48px - Image 2 Style!) -->
      <div class="flex flex-col gap-3.5 sm:gap-4.5 pt-8 sm:pt-12">
        <div
          v-for="cat in rightColCategories"
          :key="cat.id"
          @click="handleSelect(cat.id)"
          class="relative cursor-pointer select-none rounded-[2rem] p-3.5 sm:p-5 flex flex-col justify-between transition-all duration-300 active:scale-95 shadow-md hover:shadow-xl hover:-translate-y-1 overflow-hidden"
          :class="getCardStyle(cat.id).bgClass"
        >
          <!-- Subtle Radial Glow Behind Food -->
          <div class="absolute top-8 left-1/2 -translate-x-1/2 w-32 h-32 rounded-full bg-white/20 blur-xl pointer-events-none"></div>

          <!-- Top: Large 4K Dish with UNIQUE ORGANIC SHAPE -->
          <div class="relative w-full flex items-center justify-center pt-2 pb-3">
            <div class="relative w-36 h-36 sm:w-44 sm:h-44 drop-shadow-xl transition-transform duration-500 hover:scale-105">
              <div 
                class="w-full h-full bg-stone-900/20 p-1"
                :style="{ clipPath: getCategoryShape(cat.id) }"
              >
                <img
                  :src="cat.heroImage"
                  :alt="cat.name"
                  class="w-full h-full object-cover transform hover:scale-110 transition-transform duration-700"
                  loading="eager"
                  decoding="async"
                  fetchpriority="high"
                />
              </div>
            </div>
          </div>

          <!-- Bottom: Category Details & Badges -->
          <div class="space-y-1.5 z-10">
            <h3 
              class="font-serif font-black text-lg sm:text-2xl leading-tight tracking-tight drop-shadow-2xs line-clamp-2"
              :class="getCardStyle(cat.id).titleClass"
            >
              {{ getCategoryName(cat.id, cat.name) }}
            </h3>

            <p 
              class="text-xs font-semibold leading-tight line-clamp-1 opacity-90"
              :class="getCardStyle(cat.id).subtitleClass"
            >
              {{ cat.tagline || t('restaurant') }}
            </p>

            <div class="pt-1 flex items-center justify-between gap-1.5">
              <span 
                class="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-black backdrop-blur-md shadow-2xs"
                :class="getCardStyle(cat.id).pillClass"
              >
                <span>⏱️</span>
                <span>{{ getCardStyle(cat.id).timeTag }}</span>
              </span>

              <span 
                class="w-7 h-7 rounded-full flex items-center justify-center font-black text-xs shadow-2xs"
                :class="getCardStyle(cat.id).arrowClass"
              >
                →
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useMenu } from '@/composables/useMenu'
import { useSound } from '@/composables/useSound'
import { useLanguage } from '@/composables/useLanguage'
import type { CategoryId } from '@/types/menu'

const { displayedCategories, selectedSection, openCategory } = useMenu()
const { playClick } = useSound()
const { t, getCategoryName } = useLanguage()

function handleSelect(id: CategoryId) {
  playClick()
  openCategory(id)
}

// Split into Left & Right Columns for Staggered Masonry Layout (Image 2 Style)
const leftColCategories = computed(() => {
  return displayedCategories.value.filter((_, idx) => idx % 2 === 0)
})

const rightColCategories = computed(() => {
  return displayedCategories.value.filter((_, idx) => idx % 2 === 1)
})

// Unique Organic Cutout Shape for EACH Category (Image 2 Style: Cloud, Star8, Clover, Quatrefoil, Sunburst, Tulip)
function getCategoryShape(id: string): string {
  const shapes: Record<string, string> = {
    pizza: 'url(#shape-cloud)',            // Wavy Cloud (Spaghetti in Image 2)
    tajines: 'url(#shape-quatrefoil)',     // Moorish Quatrefoil Arch (Minestrone in Image 2)
    grillades: 'url(#shape-star8)',        // 8-Point Star Flower (Lasagna in Image 2)
    burgers: 'url(#shape-clover)',         // 4-Lobe Clover (Risotto in Image 2)
    pates: 'url(#shape-star8)',            // 8-Point Star Flower (Lasagna in Image 2)
    'entrees-froides': 'url(#shape-cloud)',// Wavy Cloud
    poissons: 'url(#shape-sunburst)',      // 12-Point Sunburst (Arancini in Image 2)
    tacos: 'url(#shape-clover)',
    paninis: 'url(#shape-quatrefoil)',
    crepes: 'url(#shape-tulip)',
    gaufres: 'url(#shape-sunburst)',
    glaces: 'url(#shape-star8)',
    jus: 'url(#shape-clover)',
    cocktails: 'url(#shape-sunburst)',
    'boissons-chaudes': 'url(#shape-quatrefoil)',
    desserts: 'url(#shape-tulip)',
    supplements: 'url(#shape-cloud)',
    'entrees-chaudes': 'url(#shape-star8)',
    plats: 'url(#shape-clover)'
  }
  return shapes[id] || 'url(#shape-cloud)'
}

// Vibrant Colorful Category Styling (Exact Match to Image 2 Palette: Emerald, Violet, Coral, Amber, Blue, Orange)
function getCardStyle(id: string) {
  const styles: Record<string, { 
    bgClass: string, 
    titleClass: string, 
    subtitleClass: string, 
    pillClass: string, 
    arrowClass: string,
    timeTag: string 
  }> = {
    // 1. Emerald Green (Like Spaghetti in Image 3)
    pizza: {
      bgClass: 'bg-gradient-to-br from-emerald-500 via-emerald-600 to-green-600 text-white shadow-emerald-950/20',
      titleClass: 'text-white',
      subtitleClass: 'text-emerald-100',
      pillClass: 'bg-white/25 text-white border border-white/25',
      arrowClass: 'bg-white text-emerald-800',
      timeTag: '15 mins'
    },
    // 2. Rich Purple / Violet (Like Lasagna in Image 3)
    tajines: {
      bgClass: 'bg-gradient-to-br from-purple-500 via-violet-600 to-purple-700 text-white shadow-purple-950/20',
      titleClass: 'text-white',
      subtitleClass: 'text-purple-100',
      pillClass: 'bg-white/25 text-white border border-white/25',
      arrowClass: 'bg-white text-purple-800',
      timeTag: '25 mins'
    },
    // 3. Warm Golden Honey Yellow (Like Minestrone in Image 3)
    grillades: {
      bgClass: 'bg-gradient-to-br from-amber-300 via-yellow-400 to-amber-500 text-stone-950 shadow-amber-950/20',
      titleClass: 'text-stone-950',
      subtitleClass: 'text-amber-950',
      pillClass: 'bg-stone-950 text-amber-300',
      arrowClass: 'bg-stone-950 text-white',
      timeTag: '20 mins'
    },
    // 4. Coral Pink / Soft Red (Like Risotto in Image 3)
    plats: {
      bgClass: 'bg-gradient-to-br from-rose-400 via-rose-500 to-pink-600 text-white shadow-rose-950/20',
      titleClass: 'text-white',
      subtitleClass: 'text-rose-100',
      pillClass: 'bg-white/25 text-white border border-white/25',
      arrowClass: 'bg-white text-rose-800',
      timeTag: '20 mins'
    },
    // 5. Sky Blue / Azure (Like Arancini in Image 3)
    burgers: {
      bgClass: 'bg-gradient-to-br from-sky-400 via-sky-500 to-blue-600 text-white shadow-sky-950/20',
      titleClass: 'text-white',
      subtitleClass: 'text-sky-100',
      pillClass: 'bg-white/25 text-white border border-white/25',
      arrowClass: 'bg-white text-blue-800',
      timeTag: '12 mins'
    },
    // 6. Warm Terracotta / Tangerine Orange (Like Bruschetta in Image 3)
    pates: {
      bgClass: 'bg-gradient-to-br from-orange-400 via-orange-500 to-amber-600 text-white shadow-orange-950/20',
      titleClass: 'text-white',
      subtitleClass: 'text-orange-100',
      pillClass: 'bg-white/25 text-white border border-white/25',
      arrowClass: 'bg-white text-orange-800',
      timeTag: '15 mins'
    },
    'entrees-froides': {
      bgClass: 'bg-gradient-to-br from-teal-400 via-emerald-500 to-green-600 text-white',
      titleClass: 'text-white',
      subtitleClass: 'text-teal-100',
      pillClass: 'bg-white/25 text-white border border-white/25',
      arrowClass: 'bg-white text-teal-800',
      timeTag: '10 mins'
    },
    poissons: {
      bgClass: 'bg-gradient-to-br from-blue-500 via-indigo-600 to-blue-700 text-white',
      titleClass: 'text-white',
      subtitleClass: 'text-blue-100',
      pillClass: 'bg-white/25 text-white border border-white/25',
      arrowClass: 'bg-white text-blue-900',
      timeTag: '20 mins'
    },
    tacos: {
      bgClass: 'bg-gradient-to-br from-rose-500 via-red-600 to-rose-700 text-white',
      titleClass: 'text-white',
      subtitleClass: 'text-rose-100',
      pillClass: 'bg-white/25 text-white border border-white/25',
      arrowClass: 'bg-white text-rose-800',
      timeTag: '12 mins'
    },
    paninis: {
      bgClass: 'bg-gradient-to-br from-amber-600 to-stone-700 text-white',
      titleClass: 'text-white',
      subtitleClass: 'text-amber-100',
      pillClass: 'bg-white/25 text-white',
      arrowClass: 'bg-white text-stone-900',
      timeTag: '10 mins'
    },
    crepes: {
      bgClass: 'bg-gradient-to-br from-amber-300 via-yellow-400 to-amber-500 text-stone-950',
      titleClass: 'text-stone-950',
      subtitleClass: 'text-amber-950',
      pillClass: 'bg-stone-950 text-amber-300',
      arrowClass: 'bg-stone-950 text-amber-300',
      timeTag: '10 mins'
    },
    gaufres: {
      bgClass: 'bg-gradient-to-br from-orange-400 via-amber-500 to-yellow-500 text-stone-950',
      titleClass: 'text-stone-950',
      subtitleClass: 'text-orange-950',
      pillClass: 'bg-stone-950 text-amber-300',
      arrowClass: 'bg-stone-950 text-white',
      timeTag: '10 mins'
    },
    glaces: {
      bgClass: 'bg-gradient-to-br from-pink-400 via-rose-500 to-fuchsia-600 text-white',
      titleClass: 'text-white',
      subtitleClass: 'text-pink-100',
      pillClass: 'bg-white/25 text-white border border-white/25',
      arrowClass: 'bg-white text-rose-700',
      timeTag: '5 mins'
    },
    jus: {
      bgClass: 'bg-gradient-to-br from-rose-400 via-red-500 to-rose-600 text-white',
      titleClass: 'text-white',
      subtitleClass: 'text-rose-100',
      pillClass: 'bg-white/25 text-white border border-white/25',
      arrowClass: 'bg-white text-rose-800',
      timeTag: '5 mins'
    },
    cocktails: {
      bgClass: 'bg-gradient-to-br from-cyan-400 via-teal-500 to-blue-600 text-white',
      titleClass: 'text-white',
      subtitleClass: 'text-cyan-100',
      pillClass: 'bg-white/25 text-white border border-white/25',
      arrowClass: 'bg-white text-teal-800',
      timeTag: '8 mins'
    },
    'boissons-chaudes': {
      bgClass: 'bg-gradient-to-br from-amber-700 via-stone-800 to-amber-900 text-white',
      titleClass: 'text-white',
      subtitleClass: 'text-amber-200',
      pillClass: 'bg-white/25 text-white border border-white/25',
      arrowClass: 'bg-white text-stone-900',
      timeTag: '5 mins'
    },
    desserts: {
      bgClass: 'bg-gradient-to-br from-fuchsia-500 via-purple-600 to-indigo-700 text-white',
      titleClass: 'text-white',
      subtitleClass: 'text-purple-100',
      pillClass: 'bg-white/25 text-white border border-white/25',
      arrowClass: 'bg-white text-purple-800',
      timeTag: '5 mins'
    }
  }

  return styles[id] || {
    bgClass: 'bg-gradient-to-br from-rose-500 to-rose-700 text-white',
    titleClass: 'text-white',
    subtitleClass: 'text-rose-100',
    pillClass: 'bg-white/25 text-white',
    arrowClass: 'bg-white text-rose-800',
    timeTag: '15 mins'
  }
}
</script>
