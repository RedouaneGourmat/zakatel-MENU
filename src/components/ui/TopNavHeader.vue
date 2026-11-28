<template>
  <header class="w-full bg-white/95 backdrop-blur-md border-b border-stone-200 px-3.5 py-3 flex items-center justify-between z-30 sticky top-0 shadow-xs">
    <!-- Brand -->
    <div 
      @click="handleBrandClick"
      class="flex items-center gap-2 cursor-pointer group select-none shrink-0"
    >
      <div class="w-10 h-10 rounded-2xl bg-gradient-to-br from-red-600 to-rose-800 flex items-center justify-center text-white font-black text-base shadow-md shadow-rose-900/20 group-hover:scale-105 transition-transform">
        EZ
      </div>
      <div>
        <h1 class="font-serif font-black text-base sm:text-lg text-stone-900 group-hover:text-rose-700 transition-colors leading-tight uppercase tracking-tight">
          Espace Zakatel
        </h1>
        <p class="text-[10px] sm:text-[11px] text-rose-700 font-bold uppercase tracking-wider">Cafétéria • Restaurant</p>
      </div>
    </div>

    <!-- Actions (Language + Simple Compact Panier Button + Admin Gear) -->
    <div class="flex items-center gap-1.5 sm:gap-2 shrink-0">
      <!-- Admin Gear Button (Direct Access to Backoffice & 3D Scanner) -->
      <button
        @click="handleAdminClick"
        class="p-2 sm:px-2.5 rounded-xl bg-stone-100 hover:bg-amber-100 border border-stone-200 hover:border-amber-300 text-stone-700 hover:text-amber-900 transition-colors cursor-pointer flex items-center gap-1 shadow-2xs active:scale-95"
        title="Espace Admin & Scanner 3D"
      >
        <span class="text-xs sm:text-sm">⚙️</span>
        <span class="text-[10px] font-black uppercase tracking-wider hidden sm:inline">Admin</span>
      </button>

      <!-- Language Pill Switcher -->
      <button
        @click="openLanguageSelector"
        class="px-2.5 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 border border-stone-200 text-stone-800 text-xs font-black transition-colors cursor-pointer flex items-center gap-1 shadow-2xs active:scale-95"
        title="Changer de langue / تغيير اللغة"
      >
        <span>{{ currentLang === 'ar' ? '🇲🇦 عربي' : currentLang === 'en' ? '🇬🇧 EN' : '🇫🇷 FR' }}</span>
      </button>

      <!-- Clean Compact Panier Button (Khliha kima kant Panier) -->
      <button
        id="header-cart-button"
        @click="isCartOpen = true"
        class="relative py-2 px-3 sm:px-4 rounded-xl bg-gradient-to-r from-red-600 via-rose-700 to-red-800 hover:from-red-700 hover:to-rose-800 text-white font-black text-xs sm:text-sm transition-all cursor-pointer active:scale-95 flex items-center gap-1.5 sm:gap-2 shadow-md shadow-rose-900/25 origin-center border border-rose-400/30"
      >
        <svg class="w-4 h-4 text-white shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
          <path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>

        <span>{{ t('cart') }}</span>

        <span v-if="totalCount > 0" class="px-2 py-0.5 rounded-full bg-white text-rose-800 text-xs font-black shadow-xs">
          {{ totalCount }}
        </span>
      </button>
    </div>
  </header>
</template>

<script setup lang="ts">
import { useMenu } from '@/composables/useMenu'
import { useCart } from '@/composables/useCart'
import { useLanguage } from '@/composables/useLanguage'

const emit = defineEmits<{
  (e: 'open-admin'): void
  (e: 'openAdmin'): void
}>()

function handleAdminClick() {
  emit('open-admin')
  emit('openAdmin')
}

const { clearCategory, isCartOpen, selectedCategoryId } = useMenu()
const { totalCount } = useCart()
const { currentLang, openLanguageSelector, t } = useLanguage()

function handleBrandClick() {
  if (selectedCategoryId.value) {
    clearCategory()
  }
}
</script>
