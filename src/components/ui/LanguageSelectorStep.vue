<template>
  <div class="fixed inset-0 z-50 bg-[#FAF8F5] overflow-y-auto flex flex-col justify-between p-4 sm:p-6 select-none animate-fade-in">
    <!-- Top Branding -->
    <div class="pt-6 sm:pt-10 flex flex-col items-center text-center">
      <div class="w-16 h-16 rounded-3xl bg-gradient-to-br from-red-600 to-rose-800 text-white flex items-center justify-center text-2xl font-black shadow-lg shadow-rose-900/25 mb-3">
        EZ
      </div>
      <h1 class="text-3xl sm:text-4xl font-serif font-black text-stone-900 uppercase tracking-wide">
        Espace Zakatel
      </h1>
      <p class="text-xs sm:text-sm text-rose-700 font-bold uppercase tracking-widest mt-1">
        Cafétéria & Restaurant
      </p>

      <div class="mt-6 px-4 py-2 rounded-full bg-white border border-stone-200 shadow-2xs">
        <span class="text-xs sm:text-sm font-black text-stone-800">
          🌍 Choisissez votre langue / اختر لغتك / Choose language
        </span>
      </div>
    </div>

    <!-- 3 Big Visual Language Cards (Arabic, French, English) -->
    <div class="my-auto py-6 max-w-md w-full mx-auto space-y-3.5">
      <!-- 1. Arabic Card -->
      <div
        @click="selectLang('ar')"
        class="group p-5 rounded-3xl bg-white hover:bg-rose-50/50 border-2 border-stone-200/90 hover:border-rose-600 transition-all duration-300 shadow-md hover:shadow-xl active:scale-[0.98] cursor-pointer flex items-center justify-between gap-4"
        dir="rtl"
      >
        <div class="flex items-center gap-4">
          <div class="w-14 h-14 rounded-2xl bg-rose-50 border border-rose-200 flex items-center justify-center text-3xl shadow-xs shrink-0">
            🇲🇦
          </div>
          <div>
            <h3 class="text-2xl font-black text-stone-900 group-hover:text-rose-700 transition-colors">
              العربية
            </h3>
            <p class="text-xs text-stone-500 mt-0.5 font-medium">
              تصفح القائمة الكاملة باللغة العربية
            </p>
          </div>
        </div>

        <div class="w-10 h-10 rounded-full bg-stone-100 group-hover:bg-rose-700 group-hover:text-white text-stone-600 flex items-center justify-center transition-all shrink-0">
          <svg class="w-5 h-5 stroke-[3] group-hover:-translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </div>
      </div>

      <!-- 2. French Card -->
      <div
        @click="selectLang('fr')"
        class="group p-5 rounded-3xl bg-white hover:bg-rose-50/50 border-2 border-stone-200/90 hover:border-rose-600 transition-all duration-300 shadow-md hover:shadow-xl active:scale-[0.98] cursor-pointer flex items-center justify-between gap-4"
      >
        <div class="flex items-center gap-4">
          <div class="w-14 h-14 rounded-2xl bg-rose-50 border border-rose-200 flex items-center justify-center text-3xl shadow-xs shrink-0">
            🇫🇷
          </div>
          <div>
            <h3 class="text-2xl font-serif font-black text-stone-900 group-hover:text-rose-700 transition-colors">
              Français
            </h3>
            <p class="text-xs text-stone-500 mt-0.5 font-medium">
              Consulter notre menu digital en français
            </p>
          </div>
        </div>

        <div class="w-10 h-10 rounded-full bg-stone-100 group-hover:bg-rose-700 group-hover:text-white text-stone-600 flex items-center justify-center transition-all shrink-0">
          <svg class="w-5 h-5 stroke-[3] group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>

      <!-- 3. English Card -->
      <div
        @click="selectLang('en')"
        class="group p-5 rounded-3xl bg-white hover:bg-rose-50/50 border-2 border-stone-200/90 hover:border-rose-600 transition-all duration-300 shadow-md hover:shadow-xl active:scale-[0.98] cursor-pointer flex items-center justify-between gap-4"
      >
        <div class="flex items-center gap-4">
          <div class="w-14 h-14 rounded-2xl bg-rose-50 border border-rose-200 flex items-center justify-center text-3xl shadow-xs shrink-0">
            🇬🇧
          </div>
          <div>
            <h3 class="text-2xl font-serif font-black text-stone-900 group-hover:text-rose-700 transition-colors">
              English
            </h3>
            <p class="text-xs text-stone-500 mt-0.5 font-medium">
              Browse our complete digital menu in English
            </p>
          </div>
        </div>

        <div class="w-10 h-10 rounded-full bg-stone-100 group-hover:bg-rose-700 group-hover:text-white text-stone-600 flex items-center justify-center transition-all shrink-0">
          <svg class="w-5 h-5 stroke-[3] group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </div>

    <!-- Bottom Footer Note -->
    <div class="pb-4 text-center">
      <p class="text-[11px] text-stone-400 font-medium">
        Espace Zakatel • Menu Digital Tactile
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useLanguage, type Language } from '@/composables/useLanguage'
import { useSound } from '@/composables/useSound'

const { setLanguage } = useLanguage()
const { playClick } = useSound()

function selectLang(lang: Language) {
  playClick()
  setLanguage(lang)
}
</script>

<style scoped>
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
.animate-fade-in {
  animation: fadeIn 0.3s ease-out;
}
</style>
