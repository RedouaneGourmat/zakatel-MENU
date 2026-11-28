<template>
  <div 
    v-if="isOpen && product"
    class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in"
    @click.self="emit('close')"
  >
    <div class="w-full max-w-sm bg-stone-900 border border-red-500/30 rounded-3xl p-6 shadow-2xl text-center space-y-4 animate-scale-up">
      <!-- Icon -->
      <div class="w-14 h-14 rounded-full bg-red-500/20 text-red-400 mx-auto flex items-center justify-center text-2xl shadow-inner">
        🗑️
      </div>

      <!-- Text -->
      <div>
        <h3 class="text-lg font-bold text-stone-100">
          Supprimer ce plat ?
        </h3>
        <p class="text-xs text-stone-400 mt-1">
          Êtes-vous sûr de vouloir retirer <span class="text-amber-300 font-semibold">« {{ product.name }} »</span> du menu ? Cette action est irréversible.
        </p>
      </div>

      <!-- Actions -->
      <div class="flex items-center gap-2 pt-2">
        <button
          @click="emit('close')"
          class="flex-1 py-2.5 px-4 rounded-xl bg-stone-800 text-stone-300 hover:text-white text-xs font-semibold cursor-pointer"
        >
          Annuler
        </button>
        <button
          @click="emit('confirm')"
          class="flex-1 py-2.5 px-4 rounded-xl bg-red-600 hover:bg-red-500 active:scale-95 text-white font-bold text-xs shadow-lg shadow-red-600/30 cursor-pointer transition-all"
        >
          Supprimer
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Product } from '@/types/menu'

defineProps<{
  isOpen: boolean
  product?: Product | null
}>()

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'confirm'): void
}>()
</script>
