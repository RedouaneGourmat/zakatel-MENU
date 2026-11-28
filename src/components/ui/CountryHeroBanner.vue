<template>
  <div class="relative w-full overflow-hidden transition-all duration-700 py-1.5">
    <!-- Moroccan Keyhole Arch Frame (Inspired by Marrakech Riad Images) -->
    <div 
      v-if="currentCountry.archStyle === 'moroccan'"
      class="relative w-full p-3.5 sm:p-4 rounded-3xl border shadow-xl overflow-hidden transition-all duration-700 bg-stone-900/60 backdrop-blur-md"
      :style="{
        borderColor: `${currentCountry.accentColor}60`,
        boxShadow: `0 10px 30px -10px ${currentCountry.accentColor}40`
      }"
    >
      <!-- Moroccan Zellige Geometric Motifs in Corners -->
      <div class="absolute -top-6 -right-6 w-24 h-24 opacity-20 pointer-events-none text-amber-500">
        <svg viewBox="0 0 100 100" fill="currentColor">
          <polygon points="50,0 61,35 98,35 68,57 79,91 50,70 21,91 32,57 2,35 39,35" />
        </svg>
      </div>

      <!-- Main Arch Content -->
      <div class="relative z-10 flex flex-col items-center text-center">
        <div 
          class="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest border shadow-inner mb-1"
          :style="{
            backgroundColor: `${currentCountry.accentColor}25`,
            borderColor: `${currentCountry.accentColor}60`,
            color: currentCountry.textColor
          }"
        >
          <span class="text-xs">🇲🇦</span>
          <span>Marrakech • Terroir Beldi</span>
        </div>

        <h2 class="text-lg sm:text-xl font-serif font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-orange-100 to-amber-300 drop-shadow-md">
          {{ currentCountry.title }}
        </h2>

        <p class="text-[11px] sm:text-xs text-stone-300 font-light mt-0.5 max-w-sm line-clamp-1">
          {{ currentCountry.tagline }}
        </p>
      </div>
    </div>

    <!-- Other Countries Arch Frame -->
    <div 
      v-else
      class="relative w-full p-3.5 sm:p-4 rounded-3xl border shadow-xl overflow-hidden transition-all duration-700 bg-stone-900/60 backdrop-blur-md"
      :style="{
        borderColor: `${currentCountry.accentColor}50`,
        boxShadow: `0 10px 30px -10px ${currentCountry.accentColor}30`
      }"
    >
      <div class="relative z-10 flex flex-col items-center text-center">
        <div 
          class="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border shadow-inner mb-1"
          :style="{
            backgroundColor: `${currentCountry.accentColor}25`,
            borderColor: `${currentCountry.accentColor}60`,
            color: currentCountry.textColor
          }"
        >
          <span class="text-xs">{{ currentCountry.flag }}</span>
          <span>{{ currentCountry.badgeText }}</span>
        </div>

        <h2 class="text-lg sm:text-xl font-serif font-bold text-stone-100 tracking-tight drop-shadow-md">
          {{ currentCountry.title }}
        </h2>

        <p class="text-[11px] sm:text-xs text-stone-300 font-light mt-0.5 max-w-sm line-clamp-1">
          {{ currentCountry.tagline }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useMenu } from '@/composables/useMenu'

const { currentCountry } = useMenu()
</script>
