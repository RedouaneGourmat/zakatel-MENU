<template>
  <div class="sticky top-0 z-30 w-full bg-stone-950/90 backdrop-blur-xl border-b border-white/10 shadow-xl transition-all duration-500">
    <div class="max-w-7xl mx-auto px-3 py-2.5 flex flex-col gap-2">
      <!-- 1. Large Touch-Friendly Country Tabs (Pays & Terroirs) -->
      <div 
        ref="scrollContainer"
        class="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 scroll-smooth"
      >
        <button
          v-for="country in countries"
          :key="country.id"
          :ref="(el) => setPillRef(country.id, el)"
          @click="handleSelectCountry(country.id)"
          class="shrink-0 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all duration-300 flex items-center gap-2 border cursor-pointer select-none"
          :class="[
            currentCountryId === country.id
              ? 'shadow-xl text-stone-950 font-extrabold scale-105'
              : 'bg-stone-900/80 text-stone-300 border-white/10 hover:border-white/20 hover:text-white'
          ]"
          :style="currentCountryId === country.id ? {
            backgroundImage: `linear-gradient(135deg, ${country.accentColor}, ${country.secondaryColor})`,
            borderColor: country.accentColor,
            boxShadow: `0 4px 18px ${country.accentColor}50`
          } : {}"
        >
          <span class="text-base sm:text-lg">{{ country.flag }}</span>
          <span>{{ country.name }}</span>
        </button>
      </div>

      <!-- 2. Clean Sub-Categories Filter for Active Country -->
      <div 
        v-if="countryCategories.length > 1 && !searchQuery"
        class="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5 border-t border-white/5 pt-2"
      >
        <button
          @click="selectSubCategory('all')"
          class="shrink-0 px-3 py-1 rounded-xl text-xs font-semibold transition-all cursor-pointer border"
          :class="[
            selectedSubCategoryId === 'all'
              ? 'bg-amber-500/20 border-amber-500/60 text-amber-300 font-bold'
              : 'bg-stone-900/60 border-white/5 text-stone-400 hover:text-stone-200'
          ]"
        >
          Tout ({{ countryProducts.length }})
        </button>

        <button
          v-for="cat in countryCategories"
          :key="cat.id"
          @click="selectSubCategory(cat.id)"
          class="shrink-0 px-3 py-1 rounded-xl text-xs font-semibold transition-all cursor-pointer border flex items-center gap-1.5"
          :class="[
            selectedSubCategoryId === cat.id
              ? 'bg-amber-500/20 border-amber-500/60 text-amber-300 font-bold'
              : 'bg-stone-900/60 border-white/5 text-stone-400 hover:text-stone-200'
          ]"
        >
          <span>{{ cat.iconEmoji }}</span>
          <span>{{ cat.shortTitle }}</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, nextTick } from 'vue'
import { useMenu } from '@/composables/useMenu'
import { useSound } from '@/composables/useSound'
import type { CountryId } from '@/types/menu'

const { 
  countries, 
  currentCountryId, 
  countryCategories, 
  countryProducts, 
  selectedSubCategoryId, 
  searchQuery, 
  selectCountry, 
  selectSubCategory 
} = useMenu()

const { playCategorySwitch } = useSound()

const scrollContainer = ref<HTMLElement | null>(null)
const pillRefs = new Map<CountryId, HTMLElement>()

function setPillRef(id: CountryId, el: any) {
  if (el) {
    pillRefs.set(id, el)
  }
}

function handleSelectCountry(id: CountryId) {
  playCategorySwitch()
  selectCountry(id)
}

watch(currentCountryId, (newId) => {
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
