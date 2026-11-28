<template>
  <div 
    v-if="isInfoModalOpen"
    class="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in select-none"
    @click.self="isInfoModalOpen = false"
  >
    <div class="bg-white border border-stone-200 rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-5 relative">
      <!-- Close button -->
      <button 
        @click="isInfoModalOpen = false"
        class="absolute top-4 right-4 px-3.5 py-1.5 rounded-2xl bg-stone-100 hover:bg-stone-200 text-stone-800 font-black text-xs flex items-center gap-1.5 border border-stone-200 transition-colors cursor-pointer"
      >
        <svg class="w-4 h-4 stroke-[3]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
        <span>Fermer </span>
      </button>

      <!-- Restaurant Header -->
      <div class="text-center pt-2">
        <div class="w-16 h-16 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 flex items-center justify-center text-3xl mx-auto shadow-inner mb-3">
          🍽️
        </div>
        <h3 class="text-2xl font-serif font-black text-stone-900">{{ restaurantInfo.name }}</h3>
        <p class="text-xs text-rose-700 font-bold mt-1 uppercase tracking-wider">{{ restaurantInfo.tagline }}</p>
      </div>

      <!-- Contact and Info List -->
      <div class="space-y-3">
        <!-- Phones -->
        <div class="p-3.5 rounded-2xl bg-stone-50 border border-stone-200 space-y-2">
          <div class="text-xs font-bold text-stone-700 flex items-center gap-2">
            <span>📞</span>
            <span>Réservations & Commandes</span>
          </div>
          <div class="flex flex-col gap-1.5">
            <a 
              v-for="phone in restaurantInfo.phones" 
              :key="phone"
              :href="`tel:${phone.replace(/\s+/g, '')}`"
              class="text-sm font-bold text-stone-800 hover:text-amber-700 transition-colors flex items-center justify-between"
            >
              <span>{{ phone }}</span>
              <span class="text-xs text-amber-700 font-bold">Appeler →</span>
            </a>
          </div>
        </div>

        <!-- Socials -->
        <a 
          :href="`https://instagram.com/${restaurantInfo.instagram}`"
          target="_blank"
          class="p-3.5 rounded-2xl bg-stone-50 border border-stone-200 flex items-center justify-between text-stone-800 hover:text-pink-600 transition-colors block"
        >
          <div class="flex items-center gap-2.5">
            <span class="text-xl">📸</span>
            <div>
              <div class="text-xs text-stone-500">Instagram / Traiteur</div>
              <div class="text-sm font-bold">@{{ restaurantInfo.instagram }}</div>
            </div>
          </div>
          <span class="text-xs text-stone-400">Suivre →</span>
        </a>

        <!-- Location -->
        <div class="p-3.5 rounded-2xl bg-stone-50 border border-stone-200 space-y-1">
          <div class="text-xs font-bold text-stone-700 flex items-center gap-2">
            <span>📍</span>
            <span>Adresse & Horaires</span>
          </div>
          <p class="text-xs text-stone-600 leading-relaxed">
            {{ restaurantInfo.address }}
          </p>
          <div class="text-[11px] text-emerald-700 font-bold flex items-center gap-1.5 pt-1">
            <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>{{ restaurantInfo.openingHours }}</span>
          </div>
        </div>
      </div>

      <!-- Action Button -->
      <button 
        @click="isInfoModalOpen = false"
        class="w-full py-3 rounded-2xl bg-stone-900 hover:bg-black text-white font-bold text-xs transition-colors cursor-pointer"
      >
        Fermer
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useMenu } from '@/composables/useMenu'
import { restaurantInfo } from '@/data/restaurant'

const { isInfoModalOpen } = useMenu()
</script>
