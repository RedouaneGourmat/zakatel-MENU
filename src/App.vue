<template>
  <div 
    class="min-h-screen text-stone-900 flex flex-col selection:bg-rose-700 selection:text-white font-sans relative"
    :dir="isRTL ? 'rtl' : 'ltr'"
  >
    <!-- Clean Ambient Moroccan Light Mode Background -->
    <ThematicBackground />

    <!-- Step 1: Language Selection (First Screen) -->
    <Transition name="fade-slide">
      <LanguageSelectorStep v-if="isLanguageStepOpen" />
    </Transition>

    <!-- Main Interactive Menu Experience (Step 2 & Step 3) -->
    <div v-if="!isLanguageStepOpen" class="flex-1 flex flex-col min-h-screen">
      <!-- 1. Top Navigation Header -->
      <TopNavHeader @open-admin="isAdminOpen = true" @openAdmin="isAdminOpen = true" />

      <!-- 2. Centered Content Container -->
      <div class="w-full max-w-xl sm:max-w-2xl mx-auto flex-1 flex flex-col px-3.5 sm:px-4 py-3 pb-28 relative z-10">
        <!-- Main Body: Category Drill-down (Step 3) OR Category Cards Overview (Step 2) (Pure Visual Browsing) -->
        <main class="py-2 flex-1">
          <!-- State A: Step 3 - Category Drill-Down (Children of Selected Category) -->
          <CategoryDetailView v-if="selectedCategoryId" />

          <!-- State B: Step 2 - Main Category Cards Overview (1 Category per Row) -->
          <CategoryCardsView v-else />
        </main>
      </div>

      <!-- Modals & Drawers -->
      <ProductDetailModal />
      <CartDrawer />
      <RestaurantInfoModal />
      <RecommendationModal />

      <!-- Teleported Fullscreen Modals & AR Viewers -->
      <Teleport to="body">
        <!-- Optional Admin Dashboard Modal -->
        <template v-if="isAdminOpen">
          <AdminDashboard 
            v-if="isAuthenticated" 
            @close="isAdminOpen = false" 
            @back-to-menu="isAdminOpen = false" 
          />
          <AdminLogin 
            v-else 
            @login-success="isAdminOpen = true" 
            @back-to-menu="isAdminOpen = false" 
          />
        </template>

        <!-- Client AR Camera Table Viewer: "tfta7 camera w t7atlo lplat 3d fo9 tabla" -->
        <ArTableViewer v-if="isArViewerOpen" />

        <!-- Admin 3D Photogrammetry Scanner: "admin ydir scan 3d l plat" -->
        <AdminDishScanner 
          v-if="isScannerOpen" 
          :target-product="scannerProduct" 
          @close="closeScanner" 
          @saved="handleScannerSave"
        />
      </Teleport>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useMenu } from '@/composables/useMenu'
import { useLanguage } from '@/composables/useLanguage'
import { useAuth } from '@/composables/useAuth'
import { useAR } from '@/composables/useAR'

import LanguageSelectorStep from '@/components/ui/LanguageSelectorStep.vue'
import TopNavHeader from '@/components/ui/TopNavHeader.vue'
import ThematicBackground from '@/components/ui/ThematicBackground.vue'
import CategoryCardsView from '@/components/menu/CategoryCardsView.vue'
import CategoryDetailView from '@/components/menu/CategoryDetailView.vue'
import ProductDetailModal from '@/components/menu/ProductDetailModal.vue'
import CartDrawer from '@/components/menu/CartDrawer.vue'
import RestaurantInfoModal from '@/components/ui/RestaurantInfoModal.vue'
import RecommendationModal from '@/components/menu/RecommendationModal.vue'
import AdminDashboard from '@/components/admin/AdminDashboard.vue'
import AdminLogin from '@/components/admin/AdminLogin.vue'
import ArTableViewer from '@/components/3d/ArTableViewer.vue'
import AdminDishScanner from '@/components/admin/AdminDishScanner.vue'
import type { Product } from '@/types/menu'

const { selectedCategoryId, updateProduct } = useMenu()
const { isLanguageStepOpen, isRTL } = useLanguage()
const { isAuthenticated } = useAuth()
const { isArViewerOpen, isScannerOpen, scannerProduct, closeScanner } = useAR()

const isAdminOpen = ref(false)

function handleScannerSave(product: Product) {
  updateProduct(product.id, product)
}
</script>

<style>
@keyframes fadeSlide {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.fade-slide-enter-active {
  animation: fadeSlide 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.fade-slide-leave-active {
  animation: fadeSlide 0.25s cubic-bezier(0.16, 1, 0.3, 1) reverse;
}
</style>
