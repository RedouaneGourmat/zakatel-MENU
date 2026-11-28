<template>
  <Transition name="recommendation-pop">
    <div 
      v-if="isRecommendationOpen"
      class="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-3 sm:p-4 select-none"
      @click.self="closeRecommendation"
    >
      <div 
        class="w-full max-w-lg bg-white rounded-3xl border border-stone-200/90 shadow-[0_20px_50px_rgba(0,0,0,0.25)] overflow-hidden flex flex-col animate-slide-up"
      >
        <!-- Modal Top Header -->
        <div class="p-4 sm:p-5 bg-gradient-to-r from-orange-50 via-amber-50 to-rose-50 border-b border-orange-100 flex items-start justify-between gap-3">
          <div class="flex items-center gap-3">
            <div class="w-11 h-11 rounded-2xl bg-gradient-to-br from-orange-500 to-rose-600 text-white flex items-center justify-center text-xl shadow-md shrink-0">
              ✨
            </div>
            <div>
              <div class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-orange-100 text-orange-950 text-[10px] font-black tracking-wide uppercase border border-orange-200">
                <span class="w-1.5 h-1.5 rounded-full bg-orange-600 animate-pulse"></span>
                <span>Suggestion Parfaite</span>
              </div>
              <h3 class="font-serif font-black text-lg sm:text-xl text-stone-900 leading-tight mt-0.5">
                Un accompagnement avec ceci ?
              </h3>
              <p v-if="lastAddedProduct" class="text-xs text-stone-600 line-clamp-1 mt-0.5 font-semibold">
                Ajouté : <span class="font-black text-rose-700">« {{ lastAddedProduct.name }} »</span>
              </p>
            </div>
          </div>

          <button 
            @click="closeRecommendation"
            class="w-8 h-8 rounded-full bg-stone-200/80 hover:bg-stone-300 text-stone-700 hover:text-black flex items-center justify-center font-black transition-colors cursor-pointer shrink-0"
            title="Fermer"
          >
            ✕
          </button>
        </div>

        <!-- Scrollable Modal Body -->
        <div class="p-4 sm:p-5 space-y-4 max-h-[70vh] overflow-y-auto">
          <!-- 1. The 4 Big Category Tiles (User Uploaded Reference Image Style) -->
          <div class="space-y-2">
            <p class="text-xs font-black text-stone-600 uppercase tracking-wider">
              Choisissez une envie pour compléter :
            </p>

            <div class="grid grid-cols-2 gap-3 sm:gap-3.5">
              <!-- Tile 1: Drinks (Boissons & Jus) -->
              <button
                @click="handleSelectCategoryGroup('drinks')"
                class="group p-3 sm:p-4 rounded-2xl border-2 transition-all duration-200 flex flex-col items-center justify-center gap-2 cursor-pointer active:scale-95 text-center relative overflow-hidden"
                :class="selectedGroup === 'drinks' 
                  ? 'bg-amber-50 border-orange-500 shadow-md ring-2 ring-orange-400/20' 
                  : 'bg-stone-50 hover:bg-orange-50/50 border-stone-200/90 hover:border-orange-300'"
              >
                <!-- 3D Style Drink Icon -->
                <div class="w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center text-4xl group-hover:scale-110 transition-transform filter drop-shadow-md">
                  🥤
                </div>
                <div class="space-y-0.5">
                  <span class="block font-black text-stone-900 text-sm sm:text-base group-hover:text-orange-700 transition-colors">
                    Drinks
                  </span>
                  <span class="block text-[10px] text-stone-500 font-semibold">
                    Jus frais, Sodas, Cocktails
                  </span>
                </div>
                <span class="absolute top-2 right-2 w-2 h-2 rounded-full bg-orange-500 opacity-0 group-hover:opacity-100 transition-opacity"></span>
              </button>

              <!-- Tile 2: Appetizer (Frites & Entrées) -->
              <button
                @click="navigateToCategory('supplements')"
                class="group p-3 sm:p-4 rounded-2xl bg-stone-50 hover:bg-amber-50/50 border-2 border-stone-200/90 hover:border-amber-400 transition-all duration-200 flex flex-col items-center justify-center gap-2 cursor-pointer active:scale-95 text-center"
              >
                <!-- 3D Style Fries Icon -->
                <div class="w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center text-4xl group-hover:scale-110 transition-transform filter drop-shadow-md">
                  🍟
                </div>
                <div class="space-y-0.5">
                  <span class="block font-black text-stone-900 text-sm sm:text-base group-hover:text-amber-700 transition-colors">
                    Appetizer
                  </span>
                  <span class="block text-[10px] text-stone-500 font-semibold">
                    Frites dorées, Sauces
                  </span>
                </div>
              </button>

              <!-- Tile 3: Fried Chicken / Grillades -->
              <button
                @click="navigateToCategory('grillades')"
                class="group p-3 sm:p-4 rounded-2xl bg-stone-50 hover:bg-rose-50/50 border-2 border-stone-200/90 hover:border-rose-400 transition-all duration-200 flex flex-col items-center justify-center gap-2 cursor-pointer active:scale-95 text-center"
              >
                <!-- 3D Style Fried Chicken Icon -->
                <div class="w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center text-4xl group-hover:scale-110 transition-transform filter drop-shadow-md">
                  🍗
                </div>
                <div class="space-y-0.5">
                  <span class="block font-black text-stone-900 text-sm sm:text-base group-hover:text-rose-700 transition-colors">
                    Fried Chicken
                  </span>
                  <span class="block text-[10px] text-stone-500 font-semibold">
                    Brochettes & Viandes
                  </span>
                </div>
              </button>

              <!-- Tile 4: Salad (Salades Fraîches) -->
              <button
                @click="navigateToCategory('entrees-froides')"
                class="group p-3 sm:p-4 rounded-2xl bg-stone-50 hover:bg-emerald-50/50 border-2 border-stone-200/90 hover:border-emerald-400 transition-all duration-200 flex flex-col items-center justify-center gap-2 cursor-pointer active:scale-95 text-center"
              >
                <!-- 3D Style Salad Icon -->
                <div class="w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center text-4xl group-hover:scale-110 transition-transform filter drop-shadow-md">
                  🥗
                </div>
                <div class="space-y-0.5">
                  <span class="block font-black text-stone-900 text-sm sm:text-base group-hover:text-emerald-700 transition-colors">
                    Salad
                  </span>
                  <span class="block text-[10px] text-stone-500 font-semibold">
                    Marocaine, César, Fraîche
                  </span>
                </div>
              </button>
            </div>
          </div>

          <!-- 2. Drinks Sub-Selection Menu (Expands when "Drinks" is clicked) -->
          <Transition name="fade-slide">
            <div 
              v-if="selectedGroup === 'drinks'" 
              class="p-3.5 bg-gradient-to-br from-amber-500/10 via-orange-500/10 to-rose-500/10 rounded-2xl border-2 border-orange-400/40 space-y-2.5 animate-slide-up"
            >
              <div class="flex items-center justify-between">
                <span class="text-xs font-black text-orange-950 uppercase tracking-wider flex items-center gap-1.5">
                  <span>🍹</span>
                  <span>Choisissez votre boisson :</span>
                </span>
                <span class="text-[10px] font-bold text-orange-700">Sélectionnez pour voir la carte</span>
              </div>

              <div class="grid grid-cols-2 gap-2">
                <!-- Drink Option A: Jus de Fruits Frais (Takes to special pouring juice page) -->
                <button
                  @click="navigateToCategory('jus')"
                  class="p-2.5 rounded-xl bg-white hover:bg-orange-500 hover:text-white border border-orange-200 text-stone-900 font-black text-xs transition-all duration-200 flex items-center gap-2 cursor-pointer shadow-xs active:scale-95 group/jusBtn"
                >
                  <span class="text-xl">🍊</span>
                  <div class="text-left flex-1 min-w-0">
                    <span class="block text-xs font-black truncate">Jus Frais 4K</span>
                    <span class="block text-[10px] font-medium opacity-80 truncate">Pressé minute</span>
                  </div>
                  <span class="text-xs group-hover/jusBtn:translate-x-1 transition-transform">→</span>
                </button>

                <!-- Drink Option B: Sodas & Canettes -->
                <button
                  @click="navigateToCategory('soda-canette')"
                  class="p-2.5 rounded-xl bg-white hover:bg-red-600 hover:text-white border border-red-200 text-stone-900 font-black text-xs transition-all duration-200 flex items-center gap-2 cursor-pointer shadow-xs active:scale-95 group/sodaBtn"
                >
                  <span class="text-xl">🥤</span>
                  <div class="text-left flex-1 min-w-0">
                    <span class="block text-xs font-black truncate">Sodas & Canettes</span>
                    <span class="block text-[10px] font-medium opacity-80 truncate">Bien fraîches</span>
                  </div>
                  <span class="text-xs group-hover/sodaBtn:translate-x-1 transition-transform">→</span>
                </button>

                <!-- Drink Option C: Cocktails & Smoothies -->
                <button
                  @click="navigateToCategory('cocktails')"
                  class="p-2.5 rounded-xl bg-white hover:bg-cyan-600 hover:text-white border border-cyan-200 text-stone-900 font-black text-xs transition-all duration-200 flex items-center gap-2 cursor-pointer shadow-xs active:scale-95 group/cocktailBtn"
                >
                  <span class="text-xl">🍸</span>
                  <div class="text-left flex-1 min-w-0">
                    <span class="block text-xs font-black truncate">Cocktails & Mojitos</span>
                    <span class="block text-[10px] font-medium opacity-80 truncate">Smoothies & Frappés</span>
                  </div>
                  <span class="text-xs group-hover/cocktailBtn:translate-x-1 transition-transform">→</span>
                </button>

                <!-- Drink Option D: Boissons Chaudes -->
                <button
                  @click="navigateToCategory('boissons-chaudes')"
                  class="p-2.5 rounded-xl bg-white hover:bg-amber-800 hover:text-white border border-amber-200 text-stone-900 font-black text-xs transition-all duration-200 flex items-center gap-2 cursor-pointer shadow-xs active:scale-95 group/theBtn"
                >
                  <span class="text-xl">☕</span>
                  <div class="text-left flex-1 min-w-0">
                    <span class="block text-xs font-black truncate">Thé & Café</span>
                    <span class="block text-[10px] font-medium opacity-80 truncate">Traditionnel & Crème</span>
                  </div>
                  <span class="text-xs group-hover/theBtn:translate-x-1 transition-transform">→</span>
                </button>
              </div>
            </div>
          </Transition>

          <!-- 3. Direct 1-Tap Quick Add Items List (Top Complementary Dishes) -->
          <div class="space-y-2 pt-1 border-t border-stone-200/80">
            <p class="text-[11px] font-black text-stone-500 uppercase tracking-wider">
              Ou ajoutez en 1-clic :
            </p>

            <div class="space-y-2">
              <div 
                v-for="rec in recommendations" 
                :key="rec.id"
                class="group p-2.5 rounded-2xl bg-stone-50 hover:bg-orange-50/60 border border-stone-200 hover:border-orange-300 transition-all duration-200 flex items-center justify-between gap-3"
              >
                <!-- Thumbnail -->
                <div class="relative w-14 h-14 rounded-xl overflow-hidden shrink-0 bg-stone-200 border border-stone-200 shadow-2xs">
                  <img 
                    :src="rec.image" 
                    :alt="rec.name"
                    class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                </div>

                <!-- Info -->
                <div class="flex-1 min-w-0">
                  <h4 class="font-serif font-black text-xs sm:text-sm text-stone-900 group-hover:text-orange-700 transition-colors line-clamp-1">
                    {{ rec.name }}
                  </h4>
                  <div class="mt-0.5 flex items-center gap-1.5">
                    <span class="px-2 py-0.5 rounded-lg bg-orange-100 border border-orange-200 text-orange-950 font-black text-xs">
                      {{ rec.price }} DH
                    </span>
                    <span v-if="rec.badge" class="text-[10px] text-stone-500 font-semibold truncate">
                      • {{ rec.badge }}
                    </span>
                  </div>
                </div>

                <!-- 1-Tap Add CTA -->
                <button
                  @click="handleAddRecommendation(rec, $event)"
                  class="shrink-0 py-2 px-3.5 rounded-xl bg-stone-950 hover:bg-black text-white font-black text-xs shadow-md active:scale-90 transition-transform flex items-center gap-1.5 cursor-pointer"
                >
                  <span>{{ t('add') }}</span>
                  <span class="text-amber-300 font-bold">+</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Bottom Action Bar -->
        <div class="p-4 bg-stone-50 border-t border-stone-200 flex items-center gap-3">
          <button
            @click="closeRecommendation"
            class="flex-1 py-3 px-4 rounded-xl bg-white hover:bg-stone-100 border border-stone-200 text-stone-700 font-bold text-xs transition-colors cursor-pointer text-center"
          >
            {{ t('continueMenu') }}
          </button>

          <button
            @click="handleViewCart"
            class="flex-1 py-3 px-4 rounded-xl bg-rose-700 hover:bg-rose-800 text-white font-black text-xs transition-all shadow-md active:scale-95 cursor-pointer text-center flex items-center justify-center gap-1.5"
          >
            <span>{{ t('viewCart') }} ({{ totalAmount }} DH)</span>
            <span>→</span>
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useMenu } from '@/composables/useMenu'
import { useCart } from '@/composables/useCart'
import { useSound } from '@/composables/useSound'
import { useFlyToCart } from '@/composables/useFlyToCart'
import { useLanguage } from '@/composables/useLanguage'
import confetti from 'canvas-confetti'
import type { Product, CategoryId } from '@/types/menu'

const { isRecommendationOpen, lastAddedProduct, recommendations, closeRecommendation, isCartOpen, openCategory } = useMenu()
const { addToCart, totalAmount } = useCart()
const { playAddToCart, playClick } = useSound()
const { animateFlyToCart } = useFlyToCart()
const { t } = useLanguage()

const selectedGroup = ref<'drinks' | null>(null)

function handleSelectCategoryGroup(group: 'drinks') {
  playClick()
  if (selectedGroup.value === group) {
    selectedGroup.value = null
  } else {
    selectedGroup.value = group
  }
}

function navigateToCategory(categoryId: string) {
  playClick()
  closeRecommendation()
  selectedGroup.value = null
  openCategory(categoryId as CategoryId)
}

function handleAddRecommendation(rec: Product, event: MouseEvent) {
  playAddToCart()
  addToCart(rec, 1)

  // Fly animation into cart
  animateFlyToCart(event, rec.image)

  // Mini celebration confetti
  confetti({
    particleCount: 25,
    spread: 50,
    origin: { y: 0.8 },
    colors: ['#f97316', '#e11d48', '#10b981']
  })
}

function handleViewCart() {
  closeRecommendation()
  selectedGroup.value = null
  isCartOpen.value = true
}
</script>

<style scoped>
@keyframes slideUp {
  from {
    transform: translateY(20px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.animate-slide-up {
  animation: slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}
</style>