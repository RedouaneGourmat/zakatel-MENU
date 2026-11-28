<template>
  <div class="relative w-full h-screen overflow-hidden flex flex-col items-center justify-between p-6 z-30 bg-gradient-to-b from-amber-50/90 via-white to-stone-100/90">
    <!-- Top Branding & Badge -->
    <div class="pt-8 flex flex-col items-center text-center animate-fade-in">
      <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-800 text-xs font-bold tracking-wider uppercase mb-3 shadow-xs">
        <span class="w-2 h-2 rounded-full bg-amber-600 animate-pulse"></span>
        Cafétéria & Restaurant
      </div>
      <h1 class="text-3xl sm:text-5xl font-serif font-black text-stone-900 drop-shadow-xs tracking-tight uppercase">
        Espace Zakatel
      </h1>
      <p class="text-xs sm:text-sm text-amber-700 mt-1 font-serif font-bold tracking-widest uppercase">
        Le plaisir de vous servir
      </p>
    </div>

    <!-- Center Culinary Showcase Highlight -->
    <div class="my-auto flex flex-col items-center text-center px-4">
      <div class="relative w-44 h-44 sm:w-56 sm:h-56 flex items-center justify-center">
        <!-- Glowing rings -->
        <div class="absolute inset-0 rounded-full bg-gradient-to-tr from-amber-300/30 to-orange-400/20 blur-2xl animate-pulse"></div>
        <div class="absolute inset-2 rounded-full border border-amber-300/60 animate-spin" style="animation-duration: 20s;"></div>
        
        <!-- Large Culinary Icon with warm drop shadow -->
        <div class="relative z-10 text-6xl sm:text-7xl drop-shadow-xl animate-bounce" style="animation-duration: 3s;">
          🍽️
        </div>
      </div>

      <div class="mt-4">
        <p class="text-lg font-black text-stone-800 font-serif">
          Bienvenue chez Espace Zakatel
        </p>
        <p class="text-xs text-stone-600 mt-1 max-w-xs leading-relaxed font-medium">
          Pizzas, Tajines traditionnels, Grillades au Kg, Tacos, Burgers, Jus frais et Pâtisseries
        </p>
      </div>
    </div>

    <!-- Bottom CTA Action -->
    <div class="w-full max-w-sm pb-8 flex flex-col items-center gap-4">
      <button
        @click="handleEnter"
        class="group relative w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-black text-base shadow-xl shadow-amber-500/30 active:scale-95 transition-all duration-300 flex items-center justify-center gap-3 overflow-hidden cursor-pointer"
      >
        <span class="relative z-10">Consulter Notre Menu</span>
        <svg class="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
          <path stroke-linecap="round" stroke-linejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
        </svg>
      </button>

      <!-- Quick info bar -->
      <div class="flex items-center justify-center gap-4 text-[11px] text-stone-600 font-medium">
        <span class="flex items-center gap-1">
          <svg class="w-3.5 h-3.5 text-amber-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
          Prix en Dirham (DH)
        </span>
        <span>•</span>
        <span class="flex items-center gap-1">
          <svg class="w-3.5 h-3.5 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 8v4l3 3m6-3a9 9 0 1 1-18 0 9 9 0 0 1 18 0z"/></svg>
          7j/7 Service Continu
        </span>
      </div>

      <!-- Phone line -->
      <p class="text-[10px] text-stone-500 text-center font-semibold">
        Réservations : 06.61.26.37.59 / 06.94.01.19.26
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useMenu } from '@/composables/useMenu'
import { useSound } from '@/composables/useSound'

const { enterMenu } = useMenu()
const { playClick } = useSound()

function handleEnter() {
  playClick()
  enterMenu()
}
</script>
