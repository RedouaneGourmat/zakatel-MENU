<template>
  <div class="space-y-4 pt-1 select-none">
    <!-- Top Headline & Filter Bar -->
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

    <!-- STAGGERED 2-COLUMN MASONRY GRID (Pop-Out 3D Culinary Art Floating Off Screen) -->
    <div class="grid grid-cols-2 gap-4 sm:gap-5 items-start pt-5 sm:pt-7">
      <!-- COLUMN 1 (Left Column) -->
      <div class="flex flex-col gap-8 sm:gap-10">
        <div
          v-for="(cat, idx) in leftColCategories"
          :key="cat.id"
          @click="handleSelect(cat.id)"
          class="group relative cursor-pointer select-none rounded-[2rem] p-3.5 sm:p-5 flex flex-col justify-between transition-all duration-300 active:scale-95 shadow-lg hover:shadow-2xl hover:-translate-y-1.5"
          :class="getCardStyle(cat.id).bgClass"
        >
          <!-- Clipped Inner Background Layer (Keeps Brush Splash & Highlight Inside Rounded Card) -->
          <div class="absolute inset-0 rounded-[2rem] overflow-hidden pointer-events-none">
            <svg
              viewBox="0 0 220 140"
              class="absolute top-1 left-1/2 -translate-x-1/2 w-[96%] h-40 sm:h-48 opacity-25 transition-transform duration-500 group-hover:scale-105"
              aria-hidden="true"
            >
              <path
                :d="getBrushSplashPath(idx)"
                fill="currentColor"
                class="text-white"
              />
            </svg>
            <div class="absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-white/25"></div>
          </div>

          <!-- Top: Large Pop-Out No-Background 3D Dish Floating Off Screen -->
          <div class="relative z-20 w-full flex flex-col items-center justify-center -mt-9 sm:-mt-12 pb-1.5">
            <div class="relative w-40 h-40 sm:w-52 sm:h-52 flex items-center justify-center transition-transform duration-500 ease-out group-hover:-translate-y-2.5 group-hover:scale-110 group-hover:-rotate-2">
              <img
                :src="cat.heroImage"
                :alt="cat.name"
                class="food-3d-pop w-full h-full object-contain"
                loading="eager"
                decoding="async"
                fetchpriority="high"
              />
            </div>
            <!-- Deep Grounded Elevation Shadow Beneath Floating 3D Dish -->
            <div class="w-28 sm:w-36 h-4 -mt-3 rounded-full bg-black/40 blur-md transition-all duration-500 group-hover:w-24 group-hover:bg-black/30 group-hover:blur-lg pointer-events-none"></div>
          </div>

          <!-- Bottom: Category Details & Badges -->
          <div class="relative z-10 space-y-1.5">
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
                class="w-7 h-7 rounded-full flex items-center justify-center font-black text-xs shadow-2xs transition-transform duration-300 group-hover:translate-x-0.5"
                :class="getCardStyle(cat.id).arrowClass"
              >
                →
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- COLUMN 2 (Right Column - Offset Downwards) -->
      <div class="flex flex-col gap-8 sm:gap-10 pt-10 sm:pt-14">
        <div
          v-for="(cat, idx) in rightColCategories"
          :key="cat.id"
          @click="handleSelect(cat.id)"
          class="group relative cursor-pointer select-none rounded-[2rem] p-3.5 sm:p-5 flex flex-col justify-between transition-all duration-300 active:scale-95 shadow-lg hover:shadow-2xl hover:-translate-y-1.5"
          :class="getCardStyle(cat.id).bgClass"
        >
          <!-- Clipped Inner Background Layer -->
          <div class="absolute inset-0 rounded-[2rem] overflow-hidden pointer-events-none">
            <svg
              viewBox="0 0 220 140"
              class="absolute top-1 left-1/2 -translate-x-1/2 w-[96%] h-40 sm:h-48 opacity-25 transition-transform duration-500 group-hover:scale-105"
              aria-hidden="true"
            >
              <path
                :d="getBrushSplashPath(idx + 1)"
                fill="currentColor"
                class="text-white"
              />
            </svg>
            <div class="absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-white/25"></div>
          </div>

          <!-- Top: Large Pop-Out No-Background 3D Dish Floating Off Screen -->
          <div class="relative z-20 w-full flex flex-col items-center justify-center -mt-9 sm:-mt-12 pb-1.5">
            <div class="relative w-40 h-40 sm:w-52 sm:h-52 flex items-center justify-center transition-transform duration-500 ease-out group-hover:-translate-y-2.5 group-hover:scale-110 group-hover:rotate-2">
              <img
                :src="cat.heroImage"
                :alt="cat.name"
                class="food-3d-pop w-full h-full object-contain"
                loading="eager"
                decoding="async"
                fetchpriority="high"
              />
            </div>
            <!-- Deep Grounded Elevation Shadow Beneath Floating 3D Dish -->
            <div class="w-28 sm:w-36 h-4 -mt-3 rounded-full bg-black/40 blur-md transition-all duration-500 group-hover:w-24 group-hover:bg-black/30 group-hover:blur-lg pointer-events-none"></div>
          </div>

          <!-- Bottom: Category Details & Badges -->
          <div class="relative z-10 space-y-1.5">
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
                class="w-7 h-7 rounded-full flex items-center justify-center font-black text-xs shadow-2xs transition-transform duration-300 group-hover:translate-x-0.5"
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

const leftColCategories = computed(() => {
  return displayedCategories.value.filter((_, idx) => idx % 2 === 0)
})

const rightColCategories = computed(() => {
  return displayedCategories.value.filter((_, idx) => idx % 2 === 1)
})

function getBrushSplashPath(idx: number): string {
  const splashes = [
    'M 22 44 C 66 20, 152 14, 198 34 C 212 42, 206 64, 188 72 C 204 82, 198 106, 168 114 C 122 126, 56 124, 24 106 C 8 96, 14 78, 30 70 C 12 64, 10 50, 22 44 Z',
    'M 30 32 C 84 14, 162 22, 196 44 C 210 54, 204 76, 186 84 C 198 96, 182 118, 146 122 C 98 126, 44 116, 20 96 C 8 84, 16 68, 34 62 C 16 54, 16 38, 30 32 Z',
    'M 24 50 C 74 22, 148 16, 192 38 C 210 48, 206 72, 184 82 C 196 94, 180 114, 142 120 C 92 126, 48 118, 22 98 C 10 88, 14 70, 28 64 C 14 60, 12 56, 24 50 Z'
  ]
  return splashes[idx % splashes.length]
}

function getCardStyle(id: string) {
  const styles: Record<string, { 
    bgClass: string, 
    titleClass: string, 
    subtitleClass: string, 
    pillClass: string, 
    arrowClass: string,
    timeTag: string 
  }> = {
    pizza: {
      bgClass: 'bg-gradient-to-br from-emerald-500 via-emerald-600 to-green-700 text-white shadow-emerald-950/20',
      titleClass: 'text-white',
      subtitleClass: 'text-emerald-100',
      pillClass: 'bg-white/25 text-white border border-white/25',
      arrowClass: 'bg-white text-emerald-800',
      timeTag: '15 mins'
    },
    tajines: {
      bgClass: 'bg-gradient-to-br from-purple-500 via-violet-600 to-purple-700 text-white shadow-purple-950/20',
      titleClass: 'text-white',
      subtitleClass: 'text-purple-100',
      pillClass: 'bg-white/25 text-white border border-white/25',
      arrowClass: 'bg-white text-purple-800',
      timeTag: '25 mins'
    },
    grillades: {
      bgClass: 'bg-gradient-to-br from-amber-300 via-yellow-400 to-amber-500 text-stone-950 shadow-amber-950/20',
      titleClass: 'text-stone-950',
      subtitleClass: 'text-amber-950',
      pillClass: 'bg-stone-950 text-amber-300',
      arrowClass: 'bg-stone-950 text-white',
      timeTag: '20 mins'
    },
    plats: {
      bgClass: 'bg-gradient-to-br from-rose-400 via-rose-500 to-pink-600 text-white shadow-rose-950/20',
      titleClass: 'text-white',
      subtitleClass: 'text-rose-100',
      pillClass: 'bg-white/25 text-white border border-white/25',
      arrowClass: 'bg-white text-rose-800',
      timeTag: '20 mins'
    },
    burgers: {
      bgClass: 'bg-gradient-to-br from-sky-400 via-sky-500 to-blue-600 text-white shadow-sky-950/20',
      titleClass: 'text-white',
      subtitleClass: 'text-sky-100',
      pillClass: 'bg-white/25 text-white border border-white/25',
      arrowClass: 'bg-white text-blue-800',
      timeTag: '12 mins'
    },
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
    'entrees-chaudes': {
      bgClass: 'bg-gradient-to-br from-orange-500 via-red-500 to-amber-600 text-white',
      titleClass: 'text-white',
      subtitleClass: 'text-orange-100',
      pillClass: 'bg-white/25 text-white border border-white/25',
      arrowClass: 'bg-white text-orange-800',
      timeTag: '15 mins'
    },
    supplements: {
      bgClass: 'bg-gradient-to-br from-amber-400 via-yellow-500 to-orange-500 text-stone-950',
      titleClass: 'text-stone-950',
      subtitleClass: 'text-amber-950',
      pillClass: 'bg-stone-950 text-amber-300',
      arrowClass: 'bg-stone-950 text-white',
      timeTag: '8 mins'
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
    'soda-canette': {
      bgClass: 'bg-gradient-to-br from-red-500 via-rose-600 to-red-700 text-white',
      titleClass: 'text-white',
      subtitleClass: 'text-red-100',
      pillClass: 'bg-white/25 text-white border border-white/25',
      arrowClass: 'bg-white text-red-700',
      timeTag: '2 mins'
    },
    'eau-minerale': {
      bgClass: 'bg-gradient-to-br from-sky-400 via-cyan-500 to-blue-600 text-white',
      titleClass: 'text-white',
      subtitleClass: 'text-sky-100',
      pillClass: 'bg-white/25 text-white border border-white/25',
      arrowClass: 'bg-white text-sky-800',
      timeTag: '2 mins'
    },
    'menu-enfants': {
      bgClass: 'bg-gradient-to-br from-pink-500 via-rose-500 to-orange-500 text-white',
      titleClass: 'text-white',
      subtitleClass: 'text-pink-100',
      pillClass: 'bg-white/25 text-white border border-white/25',
      arrowClass: 'bg-white text-rose-700',
      timeTag: '12 mins'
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

<style scoped>
.food-3d-pop {
  filter:
    drop-shadow(0 22px 18px rgba(0, 0, 0, 0.48))
    drop-shadow(0 8px 10px rgba(0, 0, 0, 0.34))
    drop-shadow(0 2px 3px rgba(0, 0, 0, 0.25));
  transition: filter 0.4s ease;
}

.group:hover .food-3d-pop {
  filter:
    drop-shadow(0 30px 24px rgba(0, 0, 0, 0.52))
    drop-shadow(0 12px 12px rgba(0, 0, 0, 0.36))
    drop-shadow(0 3px 4px rgba(0, 0, 0, 0.25));
}
</style>
