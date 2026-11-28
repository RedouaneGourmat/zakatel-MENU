<template>
  <div class="fixed inset-0 z-50 bg-stone-950/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto select-none animate-fade-in" @click.self="emit('backToMenu')">
    <!-- Login Card -->
    <div class="w-full max-w-md bg-stone-900/95 backdrop-blur-xl border border-amber-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden animate-fade-in">
      <!-- Close Button on Top Right -->
      <button 
        @click="emit('backToMenu')"
        class="absolute top-4 right-4 w-8 h-8 rounded-full bg-stone-800 hover:bg-stone-700 text-stone-400 hover:text-white flex items-center justify-center font-bold text-sm cursor-pointer transition-colors z-20 border border-white/10"
        title="Fermer"
      >
        ✕
      </button>

      <!-- Ambient Glow -->
      <div class="absolute -top-20 -right-20 w-44 h-44 bg-amber-500/15 rounded-full blur-3xl pointer-events-none"></div>
      <div class="absolute -bottom-20 -left-20 w-44 h-44 bg-orange-600/15 rounded-full blur-3xl pointer-events-none"></div>

      <!-- Header & Logo -->
      <div class="text-center mb-6">
        <div class="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-600 mx-auto flex items-center justify-center text-stone-950 font-black text-xl shadow-lg mb-3">
          DA
        </div>
        <h2 class="text-xl sm:text-2xl font-serif font-bold text-stone-100">
          Espace Administration
        </h2>
        <p class="text-xs text-stone-400 mt-1 font-light">
          Gestion du menu & personnalisation en direct
        </p>
      </div>

      <!-- Error Alert -->
      <div 
        v-if="loginError" 
        class="mb-4 p-3 rounded-2xl bg-red-500/15 border border-red-500/40 text-red-300 text-xs flex items-center gap-2 animate-shake"
      >
        <svg class="w-4 h-4 shrink-0 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <circle cx="12" cy="12" r="10" stroke-width="2"/>
          <line x1="12" y1="8" x2="12" y2="12" stroke-width="2"/>
          <line x1="12" y1="16" x2="12.01" y2="16" stroke-width="2"/>
        </svg>
        <span>{{ loginError }}</span>
      </div>

      <!-- Login Form -->
      <form @submit.prevent="handleLogin" class="space-y-4">
        <!-- Username -->
        <div>
          <label class="block text-xs font-semibold text-stone-300 mb-1.5">
            Identifiant Admin
          </label>
          <div class="relative">
            <input 
              v-model="username"
              type="text"
              placeholder="Ex: admin"
              autocomplete="username"
              class="w-full px-4 py-3 rounded-2xl bg-stone-950/80 border border-white/10 text-stone-100 placeholder:text-stone-600 text-sm focus:outline-none focus:border-amber-500/70 transition-colors"
            />
            <div class="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-500">
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
          </div>
        </div>

        <!-- Password -->
        <div>
          <label class="block text-xs font-semibold text-stone-300 mb-1.5">
            Mot de passe
          </label>
          <div class="relative">
            <input 
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              placeholder="••••••••••••"
              autocomplete="current-password"
              class="w-full px-4 py-3 rounded-2xl bg-stone-950/80 border border-white/10 text-stone-100 placeholder:text-stone-600 text-sm focus:outline-none focus:border-amber-500/70 transition-colors"
            />
            <button
              type="button"
              @click="showPassword = !showPassword"
              class="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-200 cursor-pointer"
            >
              <svg v-if="showPassword" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" />
              </svg>
              <svg v-else class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </button>
          </div>
        </div>

        <!-- Default Credentials Hint -->
        <div class="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-[11px] text-amber-300/80 flex items-center justify-between">
          <span>Identifiants :</span>
          <span class="font-mono font-bold text-amber-300">admin / darannassim2025</span>
        </div>

        <!-- Submit Button -->
        <button
          type="submit"
          :disabled="isLoggingIn"
          class="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-600 text-stone-950 font-bold text-sm shadow-xl shadow-amber-500/30 hover:shadow-amber-500/50 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
        >
          <span v-if="isLoggingIn">Connexion en cours...</span>
          <span v-else>Accéder au Tableau de Bord</span>
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </button>
      </form>

      <!-- Return to Public Menu -->
      <div class="mt-6 text-center border-t border-white/5 pt-4">
        <button
          @click="emit('backToMenu')"
          class="inline-flex items-center gap-2 text-xs text-stone-400 hover:text-amber-400 transition-colors cursor-pointer"
        >
          <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span>Retourner au Menu Client</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useAuth } from '@/composables/useAuth'

const emit = defineEmits<{
  (e: 'backToMenu'): void
  (e: 'loginSuccess'): void
}>()

const { login, loginError, isLoggingIn } = useAuth()

const username = ref('admin')
const password = ref('')
const showPassword = ref(false)

function handleLogin() {
  const success = login(username.value, password.value)
  if (success) {
    emit('loginSuccess')
  }
}
</script>
