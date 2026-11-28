<template>
  <div class="relative w-full h-full flex flex-col items-center justify-center p-4 text-center bg-stone-950 overflow-hidden">
    <!-- Blurred Background Photo -->
    <div 
      class="absolute inset-0 bg-cover bg-center opacity-25 blur-xl scale-110"
      :style="{ backgroundImage: `url(${currentCountry.heroImage})` }"
    ></div>

    <!-- Foreground Real Picture Card -->
    <div 
      class="relative z-10 max-w-xs w-full rounded-2xl overflow-hidden border shadow-2xl bg-stone-900/90 backdrop-blur-md p-3.5 flex flex-col items-center"
      :style="{ borderColor: `${currentCountry.accentColor}50` }"
    >
      <img 
        :src="currentCountry.heroImage" 
        :alt="currentCountry.title"
        class="w-full h-32 object-cover rounded-xl shadow mb-2.5"
      />
      <div 
        class="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[10px] font-bold border mb-1"
        :style="{
          backgroundColor: `${currentCountry.accentColor}20`,
          borderColor: `${currentCountry.accentColor}50`,
          color: currentCountry.accentColor
        }"
      >
        <span>{{ currentCountry.flag }}</span>
        <span>{{ currentCountry.badgeText }}</span>
      </div>
      <h3 class="text-base font-serif font-bold text-stone-100">{{ currentCountry.title }}</h3>
      <p class="text-[11px] text-stone-300 mt-0.5 line-clamp-2 font-light">{{ currentCountry.tagline }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useMenu } from '@/composables/useMenu'

const { currentCountry } = useMenu()
</script>
