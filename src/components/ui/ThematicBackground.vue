<template>
  <div class="fixed inset-0 pointer-events-none -z-10 overflow-hidden select-none bg-[#FAF8F5]">
    <!-- Soft Warm Moroccan Ambient Glows -->
    <div class="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[450px] bg-gradient-to-b from-rose-100/40 via-orange-50/20 to-transparent rounded-full blur-3xl"></div>
    <div class="absolute top-1/3 -left-32 w-[500px] h-[500px] bg-rose-50/30 rounded-full blur-3xl"></div>
    <div class="absolute bottom-0 right-0 w-[600px] h-[400px] bg-gradient-to-t from-rose-100/30 to-transparent rounded-full blur-3xl"></div>

    <!-- Moroccan Zellij Geometric Watermark (Thème Marocain Visible & Éclatant) -->
    <svg class="absolute inset-0 w-full h-full opacity-[0.09]" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
      <defs>
        <pattern id="moroccan-lattice" width="80" height="80" patternUnits="userSpaceOnUse">
          <!-- Moroccan 8-pointed star & arabesque lattice lines -->
          <path 
            d="M 40 0 L 50 15 L 65 15 L 65 30 L 80 40 L 65 50 L 65 65 L 50 65 L 40 80 L 30 65 L 15 65 L 15 50 L 0 40 L 15 30 L 15 15 L 30 15 Z" 
            fill="none" 
            stroke="#9f1239" 
            stroke-width="1.2"
          />
          <!-- Inner geometric octagram -->
          <polygon 
            points="40,20 46,28 56,28 50,36 54,46 44,44 40,54 36,44 26,46 30,36 24,28 34,28" 
            fill="none" 
            stroke="#9f1239" 
            stroke-width="0.9"
          />
          <!-- Center circular jewel -->
          <circle cx="40" cy="37" r="3.5" fill="none" stroke="#9f1239" stroke-width="0.9" />
          
          <!-- Corner connections -->
          <path d="M 0 0 L 15 15 M 80 0 L 65 15 M 0 80 L 15 65 M 80 80 L 65 65" stroke="#9f1239" stroke-width="0.9" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#moroccan-lattice)" />
    </svg>
  </div>
</template>

<script setup lang="ts">
// Moroccan Ambient Background Theme (Visible & Authentic)
</script>
