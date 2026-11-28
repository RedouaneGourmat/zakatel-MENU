<template>
  <div>
    <!-- Slide-over Drawer -->
    <div 
      v-if="isCartOpen"
      class="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end animate-fade-in select-none"
      @click.self="isCartOpen = false"
    >
      <div 
        class="w-full max-w-md h-full bg-[#FAF8F5] border-l border-stone-200 flex flex-col justify-between shadow-2xl animate-slide-left relative overflow-hidden"
      >
        <!-- Moroccan Zellij Pattern in Cart Drawer Background (Visible & Authentic) -->
        <svg class="absolute inset-0 w-full h-full opacity-[0.09] pointer-events-none -z-0" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
          <defs>
            <pattern id="cart-moroccan-lattice" width="80" height="80" patternUnits="userSpaceOnUse">
              <path 
                d="M 40 0 L 50 15 L 65 15 L 65 30 L 80 40 L 65 50 L 65 65 L 50 65 L 40 80 L 30 65 L 15 65 L 15 50 L 0 40 L 15 30 L 15 15 L 30 15 Z" 
                fill="none" 
                stroke="#9f1239" 
                stroke-width="1.2"
              />
              <polygon 
                points="40,20 46,28 56,28 50,36 54,46 44,44 40,54 36,44 26,46 30,36 24,28 34,28" 
                fill="none" 
                stroke="#9f1239" 
                stroke-width="0.9"
              />
              <circle cx="40" cy="37" r="3.5" fill="none" stroke="#9f1239" stroke-width="0.9" />
              <path d="M 0 0 L 15 15 M 80 0 L 65 15 M 0 80 L 15 65 M 80 80 L 65 65" stroke="#9f1239" stroke-width="0.9" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#cart-moroccan-lattice)" />
        </svg>

        <!-- Drawer Header -->
        <div class="relative z-10 p-4 sm:p-5 border-b border-stone-200 flex items-center justify-between bg-white/90 backdrop-blur-md">
          <div class="flex items-center gap-2.5">
            <div class="p-2 rounded-xl bg-rose-50 text-rose-700 border border-rose-200">
              <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
            <div>
              <h3 class="font-serif font-black text-stone-900 text-base sm:text-lg">{{ t('cartTitle') }}</h3>
              <p class="text-xs text-stone-500 font-medium">{{ totalCount }} {{ t('articlesSelected') }}</p>
            </div>
          </div>

          <button 
            @click="isCartOpen = false"
            class="px-3.5 py-2 rounded-2xl bg-stone-100 hover:bg-stone-200 text-stone-900 font-black text-xs flex items-center gap-1.5 cursor-pointer border border-stone-200 transition-colors"
          >
            <svg class="w-4 h-4 stroke-[3]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
            <span>{{ t('close') }}</span>
          </button>
        </div>

        <!-- Scrollable Body: Pure focus on large square dish pictures and names -->
        <div class="relative z-10 flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          <!-- Empty State -->
          <div v-if="items.length === 0" class="py-16 text-center space-y-3">
            <div class="w-16 h-16 rounded-3xl bg-white border border-rose-200 text-rose-700 flex items-center justify-center text-3xl mx-auto shadow-sm">
              🛒
            </div>
            <p class="text-sm font-bold text-stone-800">{{ t('emptyCartTitle') }}</p>
            <p class="text-xs text-stone-500 max-w-xs mx-auto">
              {{ t('emptyCartDesc') }}
            </p>
          </div>

          <!-- Items List: Large Square Image + Big Name + Quantity -->
          <div v-else class="space-y-3">
            <div 
              v-for="item in items" 
              :key="item.product.id"
              class="p-3.5 rounded-3xl bg-white/95 backdrop-blur-xs border-2 border-stone-200/90 hover:border-rose-400 flex items-center gap-3.5 shadow-sm transition-all"
            >
              <!-- Big Square Food Photo (Kbr dik tswira lmrab3a) -->
              <div class="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden bg-stone-100 shrink-0 border border-stone-200 shadow-2xs">
                <img 
                  :src="item.product.image" 
                  :alt="item.product.name"
                  class="w-full h-full object-cover"
                />
              </div>

              <!-- Big Name & Price Details -->
              <div class="flex-1 min-w-0">
                <h4 class="font-serif font-black text-base sm:text-lg text-stone-900 line-clamp-2 leading-tight">
                  {{ item.product.name }}
                </h4>
                <div class="text-sm sm:text-base font-black text-rose-700 mt-1">
                  {{ item.product.price * item.quantity }} DH
                  <span class="text-xs text-stone-400 font-normal">({{ item.product.price }} DH/u)</span>
                </div>
                <p v-if="item.notes" class="text-[10px] text-stone-500 italic mt-0.5 line-clamp-1">
                  « {{ item.notes }} »
                </p>
              </div>

              <!-- Easy Touch Quantity Controls -->
              <div class="flex flex-col items-center gap-1 bg-stone-50 border border-stone-200 p-1 rounded-2xl shrink-0">
                <button 
                  @click="updateQuantity(item.product.id, item.quantity + 1)"
                  class="w-7 h-7 rounded-xl bg-white hover:bg-stone-200 text-stone-900 flex items-center justify-center font-black text-sm cursor-pointer active:scale-90 shadow-2xs"
                >
                  +
                </button>
                <span class="text-xs font-black text-stone-900 min-w-4 text-center my-0.5">{{ item.quantity }}</span>
                <button 
                  @click="updateQuantity(item.product.id, item.quantity - 1)"
                  class="w-7 h-7 rounded-xl bg-white hover:bg-stone-200 text-stone-900 flex items-center justify-center font-black text-sm cursor-pointer active:scale-90 shadow-2xs"
                >
                  -
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Drawer Footer / Checkout -->
        <div v-if="items.length > 0" class="relative z-10 p-4 sm:p-5 border-t border-stone-200 bg-white/95 backdrop-blur-md space-y-3">
          <!-- Total Price Row -->
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-stone-600 uppercase tracking-wider">{{ t('totalToPay') }}</span>
            <span class="text-2xl sm:text-3xl font-black text-rose-700 font-sans">{{ totalAmount }} DH</span>
          </div>

          <!-- Direct WhatsApp Order Transmission -->
          <a
            :href="generateWhatsAppOrderUrl()"
            target="_blank"
            class="w-full py-4 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm shadow-xl shadow-emerald-600/25 active:scale-95 transition-all flex items-center justify-center gap-2.5 cursor-pointer"
          >
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.771-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.275.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.099.824z"/>
            </svg>
            <span>{{ t('sendWhatsApp') }}</span>
          </a>

          <!-- Clear Cart -->
          <button
            @click="clearCart"
            class="w-full py-1 text-center text-xs text-stone-400 hover:text-red-500 transition-colors cursor-pointer"
          >
            {{ t('clearCart') }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCart } from '@/composables/useCart'
import { useMenu } from '@/composables/useMenu'
import { useLanguage } from '@/composables/useLanguage'

const { isCartOpen } = useMenu()
const { items, totalAmount, totalCount, updateQuantity, clearCart, generateWhatsAppOrderUrl } = useCart()
const { t } = useLanguage()
</script>

<style scoped>
@keyframes slideLeft {
  from {
    transform: translateX(100%);
  }
  to {
    transform: translateX(0);
  }
}

.animate-slide-left {
  animation: slideLeft 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}
</style>
