<template>
  <div class="sticky top-0 z-30 w-full bg-stone-950/85 backdrop-blur-xl border-b border-white/5 shadow-xl transition-colors duration-500">
    <div class="max-w-7xl mx-auto px-3 py-2.5 flex items-center gap-2">
      <!-- All Categories Drawer Trigger -->
      <button
        @click="isDrawerOpen = true"
        class="shrink-0 p-2 rounded-xl bg-stone-900 border border-white/10 hover:border-amber-500/50 text-stone-300 hover:text-amber-400 transition-colors flex items-center justify-center cursor-pointer active:scale-95"
        title="Toutes les catégories"
      >
        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h7" />
        </svg>
      </button>

      <!-- Horizontal Scrollable Category Pills -->
      <div 
        ref="scrollContainer"
        class="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 scroll-smooth"
      >
        <button
          v-for="cat in categories"
          :key="cat.id"
          :ref="(el) => setPillRef(cat.id, el)"
          @click="handleSelectCategory(cat.id)"
          class="shrink-0 px-3.5 py-2 rounded-full text-xs font-semibold transition-all duration-300 flex items-center gap-2 border cursor-pointer select-none"
          :class="[
            currentCategoryId === cat.id
              ? 'shadow-lg text-stone-950 font-bold scale-105'
              : 'bg-stone-900/90 text-stone-300 border-white/10 hover:border-white/20 hover:text-white'
          ]"
          :style="currentCategoryId === cat.id ? {
            backgroundImage: `linear-gradient(135deg, ${cat.accentColor}, ${cat.secondaryColor})`,
            borderColor: cat.accentColor,
            boxShadow: `0 4px 16px ${cat.accentColor}50`
          } : {}"
        >
          <span class="text-sm">{{ cat.iconEmoji }}</span>
          <span>{{ cat.shortTitle }}</span>
        </button>
      </div>
    </div>

    <!-- Category Grid Modal / Drawer -->
    <div 
      v-if="isDrawerOpen" 
      class="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex flex-col justify-end sm:justify-center p-0 sm:p-4 animate-fade-in"
      @click.self="isDrawerOpen = false"
    >
      <div class="bg-stone-900 border border-white/10 rounded-t-[32px] sm:rounded-3xl max-h-[80vh] flex flex-col overflow-hidden max-w-xl mx-auto w-full shadow-2xl">
        <!-- Header -->
        <div class="p-4 border-b border-white/10 flex items-center justify-between">
          <div class="flex items-center gap-2">
            <span class="text-xl">📜</span>
            <h3 class="font-bold text-white text-base">Nos Catégories ({{ categories.length }})</h3>
          </div>
          <button 
            @click="isDrawerOpen = false"
            class="p-1.5 rounded-full bg-stone-800 text-stone-400 hover:text-white"
          >
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <!-- Grid -->
        <div class="p-4 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          <button
            v-for="cat in categories"
            :key="cat.id"
            @click="handleSelectCategory(cat.id); isDrawerOpen = false"
            class="p-3 rounded-2xl border text-left flex flex-col gap-1 transition-all duration-200 cursor-pointer active:scale-95"
            :class="[
              currentCategoryId === cat.id
                ? 'bg-amber-500/20 border-amber-500 text-amber-300 font-bold'
                : 'bg-stone-950/60 border-white/5 hover:border-white/20 text-stone-300'
            ]"
          >
            <div class="flex items-center justify-between">
              <span class="text-2xl">{{ cat.iconEmoji }}</span>
              <span 
                class="w-2.5 h-2.5 rounded-full"
                :style="{ backgroundColor: cat.accentColor }"
              ></span>
            </div>
            <span class="text-xs font-semibold mt-1">{{ cat.name }}</span>
            <span class="text-[10px] text-stone-400 line-clamp-1">{{ cat.tagline || (cat.section === 'restaurant' ? 'Restaurant' : 'Cafétéria') }}</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, nextTick } from 'vue'
import { useMenu } from '@/composables/useMenu'
import { useSound } from '@/composables/useSound'
import type { CategoryId } from '@/types/menu'

const { categories, currentCategoryId, selectCategory } = useMenu()
const { playCategorySwitch } = useSound()

const isDrawerOpen = ref(false)
const scrollContainer = ref<HTMLElement | null>(null)
const pillRefs = new Map<CategoryId, HTMLElement>()

function setPillRef(id: CategoryId, el: any) {
  if (el) {
    pillRefs.set(id, el)
  }
}

function handleSelectCategory(id: CategoryId) {
  playCategorySwitch()
  selectCategory(id, true)
}

watch(currentCategoryId, (newId) => {
  nextTick(() => {
    const pill = pillRefs.get(newId)
    if (pill && scrollContainer.value) {
      const containerWidth = scrollContainer.value.clientWidth
      const pillLeft = pill.offsetLeft
      const pillWidth = pill.clientWidth
      scrollContainer.value.scrollTo({
        left: pillLeft - (containerWidth / 2) + (pillWidth / 2),
        behavior: 'smooth'
      })
    }
  })
})
</script>

<style scoped>
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
