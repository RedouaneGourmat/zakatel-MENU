<template>
  <div class="relative w-full h-full overflow-hidden select-none bg-stone-950">
    <!-- WebGL Canvas Container -->
    <div 
      v-show="viewMode === '3d'"
      ref="canvasContainer" 
      class="w-full h-full cursor-grab active:cursor-grabbing transition-opacity duration-500"
    ></div>

    <!-- Real Photo HD Showcase Mode -->
    <div 
      v-show="viewMode === 'real'"
      class="w-full h-full relative overflow-hidden flex items-center justify-center p-3 sm:p-4 transition-all duration-500"
    >
      <!-- Background Ambient Glow & Blur -->
      <div 
        class="absolute inset-0 bg-cover bg-center opacity-30 blur-2xl scale-125 transition-all duration-700"
        :style="{ backgroundImage: `url(${activeImage})` }"
      ></div>

      <!-- Center Realistic Food Photo Card -->
      <div 
        class="relative z-10 max-w-sm w-full rounded-3xl overflow-hidden shadow-2xl border group animate-fade-in"
        :style="{ borderColor: `${currentCountry.accentColor}50` }"
      >
        <img 
          :src="activeImage" 
          :alt="activeTitle"
          class="w-full h-48 sm:h-56 object-cover group-hover:scale-105 transition-transform duration-700"
          loading="lazy"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/30 to-transparent flex flex-col justify-end p-4">
          <span 
            class="text-[11px] font-bold drop-shadow-md flex items-center gap-1.5"
            :style="{ color: currentCountry.accentColor }"
          >
            <span>✨</span> {{ currentCountry.badgeText }}
          </span>
          <h4 class="text-base sm:text-lg font-serif font-bold text-white drop-shadow-lg leading-tight mt-0.5">
            {{ activeTitle }}
          </h4>
        </div>
      </div>
    </div>

    <!-- Top Country Vibe & Origin Badge -->
    <div class="absolute top-3 left-0 right-0 pointer-events-none flex flex-col items-center justify-center px-4 text-center z-10">
      <div 
        class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold backdrop-blur-md border shadow-lg transition-all duration-500"
        :style="{
          backgroundColor: `${currentCountry.accentColor}25`,
          borderColor: `${currentCountry.accentColor}60`,
          color: currentCountry.textColor
        }"
      >
        <span class="text-base">{{ currentCountry.flag }}</span>
        <span class="tracking-wide uppercase text-[11px] font-extrabold">{{ currentCountry.name }} • {{ currentCountry.title }}</span>
      </div>
      <p class="text-[11px] text-stone-300 font-light mt-1 max-w-xs drop-shadow-md">
        {{ currentCountry.tagline }}
      </p>
    </div>

    <!-- Bottom Controls: Mode Switch (3D vs Real Pic) & 360 Spin Hint -->
    <div class="absolute bottom-3 left-3 right-3 flex items-center justify-between pointer-events-auto z-10">
      <!-- 3D Rotation Hint -->
      <div 
        v-if="viewMode === '3d'"
        class="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[10px] text-stone-300 shadow"
      >
        <svg class="w-3 h-3 animate-spin text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M21 12a9 9 0 1 1-6.219-8.56" />
        </svg>
        <span>Pivoter 360°</span>
      </div>
      <div v-else class="text-[10px] text-stone-300 bg-black/60 px-2.5 py-1 rounded-full backdrop-blur-md border border-white/10">
        {{ currentCountry.flag }} {{ currentCountry.name }}
      </div>

      <!-- Switch between 3D and Real Photo -->
      <div class="flex items-center gap-1 bg-stone-900/90 backdrop-blur-md border border-white/10 p-1 rounded-2xl shadow-xl">
        <button
          @click="viewMode = '3d'"
          class="px-2.5 py-1 rounded-xl text-[10px] font-bold transition-all cursor-pointer"
          :class="viewMode === '3d' ? 'shadow-md font-extrabold text-stone-950' : 'text-stone-400 hover:text-white'"
          :style="viewMode === '3d' ? { backgroundColor: currentCountry.accentColor } : {}"
        >
          Vue 3D
        </button>
        <button
          @click="viewMode = 'real'"
          class="px-2.5 py-1 rounded-xl text-[10px] font-bold transition-all cursor-pointer flex items-center gap-1"
          :class="viewMode === 'real' ? 'shadow-md font-extrabold text-stone-950' : 'text-stone-400 hover:text-white'"
          :style="viewMode === 'real' ? { backgroundColor: currentCountry.accentColor } : {}"
        >
          <span>📸</span>
          <span>Photo Réelle</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount, watch } from 'vue'
import { ThreeSceneManager } from '@/components/3d/useThreeScene'
import { useMenu } from '@/composables/useMenu'

const { currentCountry, selectedProduct, isDetailModalOpen } = useMenu()
const canvasContainer = ref<HTMLElement | null>(null)
let sceneManager: ThreeSceneManager | null = null
const viewMode = ref<'3d' | 'real'>('3d')

const activeImage = computed(() => {
  if (selectedProduct.value && selectedProduct.value.image) {
    return selectedProduct.value.image
  }
  return currentCountry.value.heroImage
})

const activeTitle = computed(() => {
  if (selectedProduct.value) {
    return selectedProduct.value.name
  }
  return `${currentCountry.value.name} • ${currentCountry.value.title}`
})

onMounted(() => {
  if (canvasContainer.value) {
    sceneManager = new ThreeSceneManager(canvasContainer.value)
    sceneManager.setCountryTheme(currentCountry.value)
  }
})

// Watch country changes
watch(currentCountry, (newCountry) => {
  if (sceneManager && newCountry) {
    sceneManager.setCountryTheme(newCountry)
  }
})

// Watch detail modal to zoom in/out
watch(isDetailModalOpen, (isOpen) => {
  if (sceneManager) {
    sceneManager.zoomToProduct(isOpen)
  }
})

// Watch specific selected product variant
watch(selectedProduct, (prod) => {
  if (sceneManager && prod && isDetailModalOpen.value) {
    sceneManager.setCountryTheme(currentCountry.value, prod.modelVariant || 'default')
  }
})

onBeforeUnmount(() => {
  if (sceneManager) {
    sceneManager.destroy()
    sceneManager = null
  }
})
</script>
