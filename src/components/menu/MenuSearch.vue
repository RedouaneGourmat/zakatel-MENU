<template>
  <div class="py-2">
    <!-- Clean Search Bar -->
    <div class="relative flex items-center">
      <div class="absolute left-3.5 text-stone-400 pointer-events-none">
        <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
          <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>

      <input
        v-model="searchQuery"
        type="text"
        :placeholder="t('searchPlaceholder')"
        class="w-full pl-10 pr-10 py-3 rounded-2xl bg-white border border-stone-200 focus:border-rose-600 focus:ring-3 focus:ring-rose-600/15 text-xs sm:text-sm text-stone-900 placeholder:text-stone-400 transition-all shadow-xs outline-none"
      />

      <button
        v-if="searchQuery"
        @click="searchQuery = ''"
        class="absolute right-3 p-1 rounded-full text-stone-400 hover:text-stone-700 cursor-pointer"
      >
        <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useMenu } from '@/composables/useMenu'
import { useLanguage } from '@/composables/useLanguage'

const { searchQuery } = useMenu()
const { t } = useLanguage()
</script>
