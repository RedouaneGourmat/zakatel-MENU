<template>
  <div class="fixed inset-0 z-50 bg-stone-950 text-white flex flex-col select-none overflow-hidden animate-fade-in font-sans">
    <!-- Dedicated DOM host for WebXR WebGL canvas (keeps context alive in Android Chrome) -->
    <div ref="xrCanvasHostRef" class="fixed inset-0 z-0 pointer-events-none" v-show="isWebXRActive"></div>

    <!-- ========================================================================= -->
    <!-- A. REAL WEBXR ARCORE DOM OVERLAY (Mounted when immersive-ar session runs) -->
    <!-- ========================================================================= -->
    <div
      ref="xrOverlayRef"
      class="fixed inset-0 z-[9999] flex flex-col justify-between pointer-events-none"
      :class="isWebXRActive ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'"
    >
      <!-- Top ARCore Bar -->
      <header class="px-4 pt-5 pb-2 flex items-center justify-between gap-2 pointer-events-auto">
        <button
          @click="stopWebXRSession"
          class="py-2 px-3.5 rounded-full bg-stone-950/80 text-white text-xs font-black backdrop-blur-md border border-white/20 shadow-xl flex items-center gap-1.5 active:scale-95 cursor-pointer"
        >
          <svg class="w-4 h-4 stroke-[3]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span>Quitter AR</span>
        </button>

        <!-- Dynamic Table-Lock Status Pill -->
        <div
          class="px-3.5 py-1.5 rounded-full backdrop-blur-md text-xs font-bold flex items-center gap-2 shadow-xl border transition-all"
          :class="
            arPlacedOnTable
              ? 'bg-emerald-950/85 border-emerald-400/50 text-emerald-200'
              : 'bg-stone-950/85 border-amber-400/50 text-amber-200'
          "
        >
          <span
            class="w-2 h-2 rounded-full"
            :class="arPlacedOnTable ? 'bg-emerald-400' : 'bg-amber-400 animate-ping'"
          ></span>
          <span>
            {{ arPlacedOnTable ? 'Collé sur votre table (ARCore)' : 'Pointez votre table... collage auto' }}
          </span>
        </div>

        <!-- Reposition / 1:1 Reset Buttons -->
        <div class="flex items-center gap-1.5">
          <button
            v-if="arPlacedOnTable"
            @click="rearmAutoPlacement"
            class="py-2 px-3 rounded-full bg-stone-950/80 text-amber-300 text-xs font-black backdrop-blur-md border border-amber-400/40 shadow-xl active:scale-95 cursor-pointer"
            title="Poser sur un autre endroit de la table"
          >
            📍 Replacer
          </button>
          <button
            v-if="arPlacedOnTable"
            @click="resetXRScale"
            class="py-2 px-2.5 rounded-full bg-stone-950/80 text-white text-xs font-black backdrop-blur-md border border-white/20 shadow-xl active:scale-95 cursor-pointer"
            title="Taille réelle"
          >
            1:1
          </button>
        </div>
      </header>

      <!-- Middle Transparent Gesture Zone (Rotate dish in-place on table / Pinch scale) -->
      <div
        class="flex-1 pointer-events-auto touch-none relative flex items-center justify-center"
        @touchstart="handleXRTouchStart"
        @touchmove="handleXRTouchMove"
        @touchend="handleXRTouchEnd"
      >
        <!-- Scanning Hint while waiting for horizontal table detection -->
        <div
          v-if="isWebXRActive && !arPlacedOnTable"
          class="px-5 py-3 rounded-2xl bg-black/75 backdrop-blur-md border border-amber-400/40 text-center max-w-xs space-y-1 shadow-2xl"
        >
          <div class="text-xl animate-bounce">📱</div>
          <p class="text-xs font-black text-amber-300">
            Visez doucement votre table
          </p>
          <p class="text-[11px] text-stone-300 leading-snug">
            Dès que la surface plate est détectée, le plat 3D se pose et colle tout seul à votre table.
          </p>
        </div>
      </div>

      <!-- Bottom ARCore Order Bar -->
      <footer class="p-3 sm:p-4 bg-stone-950/90 backdrop-blur-xl border-t border-white/10 shadow-2xl pointer-events-auto">
        <div class="max-w-lg mx-auto flex items-center justify-between gap-2.5">
          <div class="flex items-center gap-2.5 flex-1 min-w-0">
            <img
              :src="currentDishImage"
              :alt="arProduct?.name"
              class="w-12 h-12 rounded-xl object-cover border border-white/20 shrink-0"
            />
            <div class="min-w-0">
              <h3 class="font-serif font-black text-sm text-white truncate">
                {{ arProduct?.name || 'Plat' }}
              </h3>
              <div class="flex items-baseline gap-1">
                <span class="font-sans font-black text-amber-400 text-base">
                  {{ (arProduct?.price || 60) * quantity }}
                </span>
                <span class="text-[11px] font-bold text-amber-300">DH</span>
                <span class="text-[10px] text-stone-400 ml-1">• Ø {{ dishDiameterCm }} cm réel</span>
              </div>
            </div>
          </div>

          <div class="flex items-center gap-1.5 p-1 rounded-full bg-stone-900 border border-white/10 shrink-0">
            <button
              @click="quantity = Math.max(1, quantity - 1)"
              class="w-7 h-7 rounded-full bg-stone-800 text-white font-black text-sm flex items-center justify-center cursor-pointer active:scale-90"
            >
              -
            </button>
            <span class="font-sans font-black text-xs text-white min-w-4 text-center">{{ quantity }}</span>
            <button
              @click="quantity++"
              class="w-7 h-7 rounded-full bg-stone-800 text-white font-black text-sm flex items-center justify-center cursor-pointer active:scale-90"
            >
              +
            </button>
          </div>

          <button
            @click="handleAddToCart"
            class="py-2.5 px-4 rounded-full bg-gradient-to-r from-red-600 via-rose-700 to-red-800 text-white font-black text-xs shadow-xl active:scale-95 flex items-center gap-1 shrink-0 cursor-pointer border border-rose-400/30"
          >
            <span>Commander</span>
            <span>→</span>
          </button>
        </div>
      </footer>
    </div>

    <!-- ========================================================================= -->
    <!-- B. INTERACTIVE 3D STUDIO & NATIVE AR LAUNCHER (Before / Outside WebXR)    -->
    <!-- ========================================================================= -->
    <template v-if="!isWebXRActive">
      <!-- Top Studio Header -->
      <header class="relative z-20 px-4 pt-4 pb-2 flex items-center justify-between gap-2">
        <button
          @click="handleClose"
          class="py-2 px-3.5 rounded-full bg-stone-900 hover:bg-stone-800 text-white text-xs font-black border border-white/15 shadow-lg flex items-center gap-1.5 active:scale-95 transition-all cursor-pointer"
        >
          <svg class="w-4 h-4 stroke-[3]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span>Retour</span>
        </button>

        <div class="px-3 py-1.5 rounded-full bg-stone-900/90 border border-amber-400/30 text-xs font-bold flex items-center gap-2">
          <span
            class="w-2 h-2 rounded-full"
            :class="
              isReal3DModel
                ? 'bg-emerald-400 animate-pulse'
                : 'bg-amber-400'
            "
          ></span>
          <span class="font-serif text-stone-100">
            {{
              isReal3DModel
                ? `Scan 3D Réel • Ø ${dishDiameterCm} cm`
                : `Aperçu Standard • Ø ${dishDiameterCm} cm`
            }}
          </span>
        </div>

        <button
          @click="resetStudioCamera"
          class="p-2 rounded-full bg-stone-900 hover:bg-stone-800 text-amber-300 text-xs border border-white/15 cursor-pointer active:scale-95"
          title="Recentrer la vue 3D"
        >
          🔄
        </button>
      </header>

      <!-- Interactive 3D Dish Canvas -->
      <div class="relative flex-1 min-h-0 flex items-center justify-center overflow-hidden">
        <!-- Subtle warm luxury radial spotlight -->
        <div
          class="absolute inset-0 pointer-events-none"
          style="background: radial-gradient(circle at 50% 45%, rgba(245, 158, 11, 0.14) 0%, rgba(28, 25, 23, 0.96) 68%, #0c0a09 100%);"
        ></div>

        <div
          ref="studioCanvasRef"
          class="relative z-10 w-full h-full cursor-grab active:cursor-grabbing touch-none"
          @pointerdown="handleStudioPointerDown"
          @pointermove="handleStudioPointerMove"
          @pointerup="handleStudioPointerUp"
          @pointercancel="handleStudioPointerUp"
          @wheel.prevent="handleStudioWheel"
        ></div>

        <!-- Loading Dish Spinner -->
        <div
          v-if="isBuildingDish"
          class="absolute inset-0 z-20 flex flex-col items-center justify-center bg-stone-950/75 backdrop-blur-xs gap-3"
        >
          <div class="w-10 h-10 rounded-full border-4 border-amber-500/20 border-t-amber-400 animate-spin"></div>
          <p class="text-xs font-bold text-amber-200">
            {{ arProduct?.model3dUrl ? 'Chargement du modèle 3D scanné (.glb)...' : `Préparation de l’aperçu 3D (${dishDiameterCm} cm)...` }}
          </p>
        </div>

        <!-- Top floating 3D quality badge & orbit hint -->
        <div
          v-if="!isBuildingDish"
          class="absolute top-3 left-1/2 -translate-x-1/2 z-15 pointer-events-none flex flex-col items-center gap-1.5 w-full px-4"
        >
          <div class="px-3 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/10 text-[11px] text-stone-200 flex items-center gap-2">
            <span
              v-if="isReal3DModel"
              class="px-1.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 font-black text-[10px]"
            >
              ✨ VRAI 3D
            </span>
            <span
              v-else
              class="px-1.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/35 text-amber-300 font-bold text-[10px]"
            >
              Aperçu 2D
            </span>
            <span>👆 Glissez pour tourner à 360°</span>
          </div>

          <div
            v-if="!isReal3DModel"
            class="px-3 py-1 rounded-xl bg-stone-900/80 border border-white/10 text-[10px] text-stone-400 text-center max-w-xs"
          >
            Aucun scan .GLB importé pour ce plat (ajoutez un scan Polycam / KIRI depuis l’Admin).
          </div>
        </div>
      </div>

      <!-- Native Real-Table AR Launch Controls Panel -->
      <div class="relative z-20 px-4 pt-3 pb-2 bg-stone-950/95 border-t border-white/10 space-y-2.5">
        <div class="max-w-lg mx-auto space-y-2.5">
          <!-- CASE 1: ANDROID WEBXR ARCORE (Real 6-DOF Table Plane Detection & Auto-Lock!) -->
          <template v-if="arCapability === 'webxr'">
            <button
              @click="startWebXRSession"
              :disabled="isStartingWebXR || isBuildingDish"
              class="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-600 to-emerald-600 hover:from-emerald-400 hover:to-teal-500 text-white font-black text-sm sm:text-base shadow-xl shadow-emerald-950/50 active:scale-95 transition-all flex items-center justify-center gap-2.5 cursor-pointer border border-emerald-300/40 disabled:opacity-60"
            >
              <span class="text-lg">📷</span>
              <span>
                {{ isStartingWebXR ? 'Ouverture de la caméra ARCore...' : 'Poser sur ma vraie table (ARCore)' }}
              </span>
            </button>
            <p class="text-[11px] text-center text-stone-400">
              ARCore détecte votre table automatiquement et y pose le plat à taille réelle ({{ dishDiameterCm }} cm).
            </p>
          </template>

          <!-- CASE 2: IPHONE / IPAD SAFARI (Real Apple ARKit + LiDAR Quick Look!) -->
          <template v-else-if="arCapability === 'ios-quicklook'">
            <a
              v-if="usdzUrl && !isGeneratingUsdz"
              rel="ar"
              :href="usdzUrl"
              :download="usdzDownloadName"
              class="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-400 hover:to-orange-500 text-stone-950 font-black text-sm sm:text-base shadow-xl shadow-amber-950/50 active:scale-95 transition-all flex items-center justify-center gap-3 cursor-pointer border border-amber-200/60 no-underline"
            >
              <!-- Apple WebKit requires an <img> inside <a rel="ar"> to trigger native ARKit Quick Look -->
              <img
                :src="currentDishImage"
                :alt="arProduct?.name || 'Plat AR'"
                class="w-8 h-8 rounded-full object-cover border-2 border-stone-950/30 shadow-xs shrink-0"
              />
              <span>
                📷 Poser sur ma vraie table ({{ isNativeUsdz ? 'ARKit .USDZ Réel' : 'ARKit iPhone' }})
              </span>
            </a>
            <button
              v-else
              disabled
              class="w-full py-3.5 px-5 rounded-2xl bg-stone-800 text-amber-300 font-bold text-sm flex items-center justify-center gap-2 border border-amber-500/30"
            >
              <span class="w-4 h-4 rounded-full border-2 border-amber-400/30 border-t-amber-400 animate-spin"></span>
              <span>Préparation du modèle ARKit iPhone (.usdz)...</span>
            </button>
            <p class="text-[11px] text-center text-stone-400">
              Ouvre la caméra ARKit officielle d'Apple — le plat se pose automatiquement sur votre table.
            </p>
          </template>

          <!-- CASE 3: ANDROID SCENE VIEWER FALLBACK (When hosted over public HTTPS with a public .GLB URL) -->
          <template v-else-if="androidSceneViewerUrl">
            <a
              :href="androidSceneViewerUrl"
              class="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-600 to-emerald-600 text-white font-black text-sm sm:text-base shadow-xl active:scale-95 transition-all flex items-center justify-center gap-2.5 cursor-pointer border border-emerald-300/40 no-underline"
            >
              <span class="text-lg">📷</span>
              <span>Poser sur ma vraie table (Google Scene Viewer)</span>
            </a>
            <p class="text-[11px] text-center text-stone-400">
              Ouvre le modèle 3D .GLB directement dans Google AR sur Android.
            </p>
          </template>

          <!-- CASE 4: UNSUPPORTED / SELF-SIGNED SSL BLOCKED ON ANDROID -->
          <template v-else-if="arCapability === 'unsupported'">
            <div class="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-400/35 space-y-2">
              <div class="flex items-start gap-2.5">
                <span class="text-lg shrink-0">⚠️</span>
                <div class="space-y-1 text-xs">
                  <p class="font-black text-amber-300">
                    {{
                      isAndroidDevice && isLocalPrivateIP
                        ? 'ARCore bloqué par Chrome sur IP locale non certifiée'
                        : isAndroidDevice
                          ? 'ARCore WebXR indisponible sur ce navigateur'
                          : 'Ouvrez sur Smartphone (iPhone ou Android ARCore)'
                    }}
                  </p>
                  <p class="text-[11px] text-stone-300 leading-relaxed">
                    <template v-if="isAndroidDevice && isLocalPrivateIP">
                      Pour que le plat <strong>colle réellement à votre table</strong> via Google ARCore, Chrome exige un vrai lien <strong>HTTPS certifié</strong> (pas l'IP locale <code>192.168.x.x</code>) ou <strong>localhost via USB</strong>.
                    </template>
                    <template v-else-if="isAndroidDevice">
                      Vérifiez que <strong>Google Chrome</strong> et <strong>Google Play Services pour AR</strong> sont installés et à jour sur votre téléphone.
                    </template>
                    <template v-else>
                      Le collage 3D sur table utilise les capteurs ARCore (Android) ou ARKit (iPhone). Vous pouvez déjà inspecter le modèle 3D ci-dessus.
                    </template>
                  </p>
                </div>
              </div>

              <button
                v-if="isAndroidDevice"
                @click="startWebXRSession"
                class="w-full py-2.5 px-4 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 font-bold text-xs border border-amber-400/40 cursor-pointer active:scale-95 transition-all"
              >
                🔄 Réessayer le lancement ARCore WebXR
              </button>
            </div>
          </template>

          <!-- Exact Error Alert if GLB or WebXR threw an error -->
          <div
            v-if="arErrorMessage"
            class="p-2.5 rounded-xl bg-red-500/15 border border-red-500/40 text-red-200 text-[11px] flex items-center justify-between gap-2"
          >
            <span>{{ arErrorMessage }}</span>
            <button @click="arErrorMessage = ''" class="font-black text-red-300 cursor-pointer">✕</button>
          </div>
        </div>
      </div>

      <!-- Bottom Dish Order Bar -->
      <footer class="relative z-20 p-3 sm:p-4 bg-stone-950 border-t border-white/10">
        <div class="max-w-lg mx-auto flex items-center justify-between gap-3">
          <div class="flex items-center gap-3 flex-1 min-w-0">
            <div class="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl overflow-hidden bg-white/10 border border-white/15 shrink-0">
              <img :src="currentDishImage" :alt="arProduct?.name" class="w-full h-full object-cover" />
            </div>
            <div class="min-w-0">
              <h3 class="font-serif font-black text-sm sm:text-base text-white truncate">
                {{ arProduct?.name || 'Plat Sélectionné' }}
              </h3>
              <div class="flex items-baseline gap-1">
                <span class="font-sans font-black text-amber-400 text-base sm:text-lg">
                  {{ (arProduct?.price || 60) * quantity }}
                </span>
                <span class="text-xs font-bold text-amber-300">DH</span>
                <span class="text-[10px] text-stone-500 ml-1">• Ø {{ dishDiameterCm }} cm</span>
              </div>
            </div>
          </div>

          <div class="flex items-center gap-2 p-1 rounded-full bg-stone-900 border border-white/10 shrink-0">
            <button
              @click="quantity = Math.max(1, quantity - 1)"
              class="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-stone-800 hover:bg-stone-700 text-white font-black text-sm flex items-center justify-center cursor-pointer active:scale-90"
            >
              -
            </button>
            <span class="font-sans font-black text-xs sm:text-sm text-white min-w-4 text-center">
              {{ quantity }}
            </span>
            <button
              @click="quantity++"
              class="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-stone-800 hover:bg-stone-700 text-white font-black text-sm flex items-center justify-center cursor-pointer active:scale-90"
            >
              +
            </button>
          </div>

          <button
            @click="handleAddToCart"
            class="py-2.5 sm:py-3 px-4 sm:px-5 rounded-full bg-gradient-to-r from-red-600 via-rose-700 to-red-800 hover:from-red-700 hover:to-rose-800 text-white font-black text-xs sm:text-sm shadow-xl shadow-rose-950/40 active:scale-95 transition-all flex items-center gap-1.5 shrink-0 cursor-pointer border border-rose-400/30"
          >
            <span>Commander</span>
            <span>→</span>
          </button>
        </div>
      </footer>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import * as THREE from 'three'
import { XREstimatedLight } from 'three/examples/jsm/webxr/XREstimatedLight.js'
import confetti from 'canvas-confetti'
import { useAR } from '@/composables/useAR'
import { useCart } from '@/composables/useCart'
import { useSound } from '@/composables/useSound'
import { buildDishForViewer, prepareDishUsdzUrl, type BuiltDishResult } from '@/utils/arDishBuilder'
import { isIndexedDbModelUrl } from '@/utils/modelStorage'

interface XRHitTestResultLike {
  getPose(baseSpace: unknown): { transform: { matrix: Float32Array } } | null
}
interface XRFrameLike {
  getHitTestResults(source: unknown): XRHitTestResultLike[]
}
interface XRSessionLike {
  addEventListener(type: string, listener: () => void): void
  requestReferenceSpace(type: string): Promise<unknown>
  requestHitTestSource?: (options: { space: unknown }) => Promise<unknown>
  end(): Promise<void>
}
interface NavigatorWithXR {
  xr?: {
    isSessionSupported?: (mode: string) => Promise<boolean>
    requestSession?: (mode: string, init?: Record<string, unknown>) => Promise<XRSessionLike>
  }
}

const {
  arProduct,
  closeArViewer,
  arCapability,
  isAndroidDevice,
  isLocalPrivateIP,
  detectARCapabilities
} = useAR()
const { addToCart } = useCart()
const { playAddToCart, playClick } = useSound()

const studioCanvasRef = ref<HTMLDivElement | null>(null)
const xrCanvasHostRef = ref<HTMLDivElement | null>(null)
const xrOverlayRef = ref<HTMLDivElement | null>(null)

const quantity = ref(1)
const isBuildingDish = ref(true)
const isReal3DModel = ref(false)
const arErrorMessage = ref('')

// iOS ARKit Quick Look USDZ state
const usdzUrl = ref<string>('')
const isNativeUsdz = ref(false)
const isGeneratingUsdz = ref(false)
let revokeUsdzUrl: (() => void) | null = null

// Android WebXR ARCore state
const isWebXRActive = ref(false)
const isStartingWebXR = ref(false)
const arPlacedOnTable = ref(false)

const dishDiameterMeters = computed(() => arProduct.value?.scannedDiameterMeters || 0.28)
const dishDiameterCm = computed(() => Math.round(dishDiameterMeters.value * 100))

const currentDishImage = computed(() => {
  return arProduct.value?.image || '/images/dishes/pizza_margherita.webp'
})

const usdzDownloadName = computed(() => {
  const slug = (arProduct.value?.id || 'plat-zakatel').replace(/[^a-z0-9-_]/gi, '_')
  return `${slug}.usdz`
})

/**
 * Google Scene Viewer Intent URL for Android devices when a public HTTP(S) .glb URL is available.
 * Lets Android users open real .glb models in native Google AR even if WebXR isn't supported.
 */
const androidSceneViewerUrl = computed(() => {
  if (!isAndroidDevice.value || isLocalPrivateIP.value) return ''
  const rawUrl = arProduct.value?.model3dUrl?.trim()
  if (!rawUrl || isIndexedDbModelUrl(rawUrl)) return ''

  try {
    const absoluteUrl = new URL(rawUrl, window.location.origin).href
    if (!absoluteUrl.startsWith('https://')) return ''
    const title = encodeURIComponent(arProduct.value?.name || 'Plat Espace Zakatel')
    const fileParam = encodeURIComponent(absoluteUrl)
    return `intent://arvr.google.com/scene-viewer/1.0?file=${fileParam}&mode=ar_preferred&title=${title}#Intent;scheme=https;package=com.google.ar.core;action=android.intent.action.VIEW;end;`
  } catch {
    return ''
  }
})

// =========================================================================
// 1. STUDIO 3D INTERACTIVE PREVIEW STATE
// =========================================================================
let studioScene: THREE.Scene | null = null
let studioCamera: THREE.PerspectiveCamera | null = null
let studioRenderer: THREE.WebGLRenderer | null = null
let studioDishResult: BuiltDishResult | null = null
let studioAnimId = 0

let studioYaw = 0.35
let studioPitch = 0.54
let studioDistance = 0.56
let studioTargetY = 0.04
let isStudioDragging = false
let lastPointer = { x: 0, y: 0 }

async function initStudioPreview() {
  if (!studioCanvasRef.value) return
  disposeStudioPreview()
  isBuildingDish.value = true
  arErrorMessage.value = ''

  const width = studioCanvasRef.value.clientWidth || window.innerWidth
  const height = studioCanvasRef.value.clientHeight || 360

  studioScene = new THREE.Scene()
  studioCamera = new THREE.PerspectiveCamera(40, width / height, 0.01, 25)

  studioRenderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
  studioRenderer.setSize(width, height)
  studioRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  studioRenderer.toneMapping = THREE.ACESFilmicToneMapping
  studioRenderer.toneMappingExposure = 1.1

  studioCanvasRef.value.innerHTML = ''
  studioCanvasRef.value.appendChild(studioRenderer.domElement)

  // Balanced culinary studio lighting (reveals true 3D depth of scanned dishes)
  const hemi = new THREE.HemisphereLight(0xfffaf0, 0x44403c, 1.45)
  studioScene.add(hemi)

  const keyLight = new THREE.DirectionalLight(0xfff5e4, 1.85)
  keyLight.position.set(0.65, 1.4, 0.9)
  studioScene.add(keyLight)

  const fillLight = new THREE.DirectionalLight(0xe0f2fe, 0.75)
  fillLight.position.set(-0.8, 0.9, -0.7)
  studioScene.add(fillLight)

  const built = await buildDishForViewer(arProduct.value, {
    includeShadow: true,
    diameterMeters: dishDiameterMeters.value
  })

  if (!studioScene) {
    built.cleanup()
    return
  }

  studioDishResult = built
  isReal3DModel.value = built.isReal3D
  if (built.errorMessage) {
    arErrorMessage.value = built.errorMessage
  }

  // Frame camera cleanly around the real 3D height & footprint
  studioTargetY = Math.max(0.018, built.heightMeters * 0.42)
  studioDistance = Math.max(0.45, Math.max(built.radiusMeters * 3.6, built.heightMeters * 2.8))
  updateStudioCamera()

  studioScene.add(built.group)
  isBuildingDish.value = false

  const animateStudio = () => {
    studioAnimId = requestAnimationFrame(animateStudio)
    if (!isStudioDragging && studioDishResult) {
      studioYaw += 0.0045
      updateStudioCamera()
    }
    if (studioRenderer && studioScene && studioCamera) {
      studioRenderer.render(studioScene, studioCamera)
    }
  }
  animateStudio()

  window.addEventListener('resize', handleStudioResize)
}

function updateStudioCamera() {
  if (!studioCamera) return
  const clampedPitch = THREE.MathUtils.clamp(studioPitch, 0.08, 1.42)
  const x = studioDistance * Math.cos(clampedPitch) * Math.sin(studioYaw)
  const y = studioTargetY + studioDistance * Math.sin(clampedPitch)
  const z = studioDistance * Math.cos(clampedPitch) * Math.cos(studioYaw)
  studioCamera.position.set(x, y, z)
  studioCamera.lookAt(0, studioTargetY, 0)
}

function handleStudioResize() {
  if (!studioCanvasRef.value || !studioRenderer || !studioCamera) return
  const w = studioCanvasRef.value.clientWidth
  const h = studioCanvasRef.value.clientHeight
  if (w > 0 && h > 0) {
    studioCamera.aspect = w / h
    studioCamera.updateProjectionMatrix()
    studioRenderer.setSize(w, h)
  }
}

function handleStudioPointerDown(e: PointerEvent) {
  isStudioDragging = true
  lastPointer = { x: e.clientX, y: e.clientY }
}

function handleStudioPointerMove(e: PointerEvent) {
  if (!isStudioDragging) return
  const dx = e.clientX - lastPointer.x
  const dy = e.clientY - lastPointer.y
  studioYaw -= dx * 0.008
  studioPitch = THREE.MathUtils.clamp(studioPitch + dy * 0.006, 0.08, 1.42)
  lastPointer = { x: e.clientX, y: e.clientY }
  updateStudioCamera()
}

function handleStudioPointerUp() {
  isStudioDragging = false
}

function handleStudioWheel(e: WheelEvent) {
  studioDistance = THREE.MathUtils.clamp(studioDistance + e.deltaY * 0.0005, 0.25, 1.2)
  updateStudioCamera()
}

function resetStudioCamera() {
  studioYaw = 0.35
  studioPitch = 0.54
  studioDistance = studioDishResult
    ? Math.max(0.45, Math.max(studioDishResult.radiusMeters * 3.6, studioDishResult.heightMeters * 2.8))
    : 0.56
  updateStudioCamera()
}

function disposeStudioPreview() {
  if (studioAnimId) cancelAnimationFrame(studioAnimId)
  studioAnimId = 0
  window.removeEventListener('resize', handleStudioResize)
  if (studioDishResult) {
    studioDishResult.cleanup()
    studioDishResult = null
  }
  if (studioRenderer) {
    studioRenderer.dispose()
    studioRenderer = null
  }
  studioScene = null
  studioCamera = null
}

// =========================================================================
// 2. IPHONE / IPAD ARKIT QUICK LOOK (.USDZ RESOLVER / GENERATOR)
// =========================================================================
async function prepareIOSUsdzIfNeeded() {
  if (arCapability.value !== 'ios-quicklook') return
  if (revokeUsdzUrl) {
    revokeUsdzUrl()
    revokeUsdzUrl = null
  }
  usdzUrl.value = ''
  isNativeUsdz.value = false
  isGeneratingUsdz.value = true

  try {
    const res = await prepareDishUsdzUrl(arProduct.value)
    usdzUrl.value = res.url
    isNativeUsdz.value = res.isNativeUsdz
    revokeUsdzUrl = res.revoke
  } catch (err) {
    console.error('USDZ preparation error:', err)
    arErrorMessage.value = 'Impossible de préparer le fichier ARKit (.usdz) pour ce plat.'
  } finally {
    isGeneratingUsdz.value = false
  }
}

// =========================================================================
// 3. REAL ANDROID ARCORE WEBXR (6-DOF HIT-TEST & AUTO TABLE LOCKING!)
// =========================================================================
let xrRenderer: THREE.WebGLRenderer | null = null
let xrScene: THREE.Scene | null = null
let xrCamera: THREE.PerspectiveCamera | null = null
let xrSession: XRSessionLike | null = null
let xrDishResult: BuiltDishResult | null = null
let xrReticle: THREE.Mesh | null = null
let xrHitTestSource: unknown = null
let xrHitTestRequested = false
let xrIsDishPlaced = false
let xrStableHorizontalHits = 0
let xrPopInScale = 1
let xrUserScale = 1

let xrTouchMode: 'none' | 'rotate' | 'pinch' = 'none'
let xrLastTouchX = 0
let xrLastPinchDist = 0

const _hitMatrix = new THREE.Matrix4()
const _hitPos = new THREE.Vector3()
const _hitQuat = new THREE.Quaternion()
const _hitScale = new THREE.Vector3()
const _upVec = new THREE.Vector3()
const _worldUp = new THREE.Vector3(0, 1, 0)

async function startWebXRSession() {
  arErrorMessage.value = ''
  const xr = (navigator as unknown as NavigatorWithXR).xr
  if (!xr || typeof xr.requestSession !== 'function') {
    arErrorMessage.value =
      isLocalPrivateIP.value
        ? 'Chrome Android bloque WebXR ARCore sur une IP locale auto-signée (192.168.x.x). Utilisez un lien HTTPS certifié ou localhost via câble USB.'
        : 'WebXR ARCore non supporté sur ce navigateur.'
    return
  }

  isStartingWebXR.value = true

  try {
    let session: XRSessionLike
    try {
      const sessionInit: Record<string, unknown> = {
        requiredFeatures: ['hit-test'],
        optionalFeatures: ['dom-overlay', 'light-estimation']
      }
      if (xrOverlayRef.value) {
        sessionInit.domOverlay = { root: xrOverlayRef.value }
      }
      session = await xr.requestSession('immersive-ar', sessionInit)
    } catch {
      session = await xr.requestSession('immersive-ar', {
        requiredFeatures: ['hit-test']
      })
    }

    xrSession = session
    isWebXRActive.value = true
    isStartingWebXR.value = false
    arPlacedOnTable.value = false
    xrIsDishPlaced = false
    xrStableHorizontalHits = 0
    xrHitTestSource = null
    xrHitTestRequested = false
    xrUserScale = 1
    xrPopInScale = 1

    if (studioAnimId) {
      cancelAnimationFrame(studioAnimId)
      studioAnimId = 0
    }

    xrScene = new THREE.Scene()
    xrCamera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.01, 20)

    xrRenderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    xrRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    xrRenderer.setSize(window.innerWidth, window.innerHeight)
    xrRenderer.xr.enabled = true
    xrRenderer.xr.setReferenceSpaceType('local')
    xrRenderer.toneMapping = THREE.ACESFilmicToneMapping
    xrRenderer.toneMappingExposure = 1.05

    if (xrCanvasHostRef.value) {
      xrCanvasHostRef.value.innerHTML = ''
      xrCanvasHostRef.value.appendChild(xrRenderer.domElement)
    }

    const defaultLight = new THREE.HemisphereLight(0xffffff, 0xbbbbff, 1.4)
    defaultLight.position.set(0.5, 1, 0.25)
    xrScene.add(defaultLight)

    const dirLight = new THREE.DirectionalLight(0xfff7ed, 1.2)
    dirLight.position.set(1, 2, 1)
    xrScene.add(dirLight)

    try {
      const xrLight = new XREstimatedLight(xrRenderer)
      xrLight.addEventListener('estimationstart', () => {
        if (!xrScene) return
        xrScene.add(xrLight)
        xrScene.remove(defaultLight)
        if (xrLight.environment) {
          xrScene.environment = xrLight.environment
        }
      })
      xrLight.addEventListener('estimationend', () => {
        if (!xrScene) return
        xrScene.add(defaultLight)
        xrScene.remove(xrLight)
      })
    } catch {
      // Optional feature
    }

    const halfD = dishDiameterMeters.value / 2
    const reticleGeo = new THREE.RingGeometry(halfD * 0.84, halfD, 48)
    reticleGeo.rotateX(-Math.PI / 2)
    const reticleMat = new THREE.MeshBasicMaterial({
      color: 0xfbbf24,
      transparent: true,
      opacity: 0.9,
      side: THREE.DoubleSide
    })
    xrReticle = new THREE.Mesh(reticleGeo, reticleMat)
    xrReticle.matrixAutoUpdate = false
    xrReticle.visible = false
    xrScene.add(xrReticle)

    session.addEventListener('end', () => {
      cleanupWebXR()
    })
    await xrRenderer.xr.setSession(session as unknown as XRSession)

    buildDishForViewer(arProduct.value, {
      includeShadow: true,
      diameterMeters: dishDiameterMeters.value
    }).then((built) => {
      if (!xrScene || !isWebXRActive.value) {
        built.cleanup()
        return
      }
      xrDishResult = built
      xrDishResult.group.visible = false
      xrScene.add(xrDishResult.group)
    })

    xrRenderer.setAnimationLoop((_timestamp: number, rawFrame?: unknown) => {
      const frame = rawFrame as XRFrameLike | undefined
      if (frame && xrRenderer && xrSession) {
        const referenceSpace = xrRenderer.xr.getReferenceSpace()

        if (!xrHitTestRequested) {
          xrHitTestRequested = true
          xrSession
            .requestReferenceSpace('viewer')
            .then((viewerSpace) => xrSession?.requestHitTestSource?.({ space: viewerSpace }))
            .then((source) => {
              if (source) xrHitTestSource = source
            })
            .catch((err) => console.warn('Hit-test source error:', err))
        }

        if (xrHitTestSource && referenceSpace && !xrIsDishPlaced && xrDishResult && xrReticle) {
          const hits = frame.getHitTestResults(xrHitTestSource)
          if (hits.length > 0) {
            const pose = hits[0].getPose(referenceSpace)
            if (pose) {
              _hitMatrix.fromArray(pose.transform.matrix)
              _hitMatrix.decompose(_hitPos, _hitQuat, _hitScale)

              _upVec.set(0, 1, 0).applyQuaternion(_hitQuat).normalize()
              if (_upVec.y > 0.85) {
                xrReticle.visible = true
                xrReticle.matrix.copy(_hitMatrix)
                xrStableHorizontalHits++

                if (xrStableHorizontalHits >= 5) {
                  xrDishResult.group.position.copy(_hitPos)
                  xrDishResult.group.quaternion.setFromUnitVectors(_worldUp, _upVec)
                  xrDishResult.group.visible = true
                  xrReticle.visible = false
                  xrIsDishPlaced = true
                  arPlacedOnTable.value = true
                  xrPopInScale = 0.25
                  if (navigator.vibrate) navigator.vibrate(35)
                }
              } else {
                xrStableHorizontalHits = 0
                xrReticle.visible = false
              }
            }
          } else {
            xrStableHorizontalHits = 0
            xrReticle.visible = false
          }
        }
      }

      if (xrIsDishPlaced && xrDishResult) {
        if (xrPopInScale < 1) {
          xrPopInScale = Math.min(1, xrPopInScale + 0.08)
        }
        const s = xrPopInScale * xrUserScale
        xrDishResult.group.scale.set(s, s, s)
      }

      if (xrRenderer && xrScene && xrCamera) {
        xrRenderer.render(xrScene, xrCamera)
      }
    })
  } catch (err: unknown) {
    isStartingWebXR.value = false
    isWebXRActive.value = false
    const message = err instanceof Error ? err.message : String(err)
    console.warn('WebXR start failed:', err)
    arErrorMessage.value =
      isLocalPrivateIP.value
        ? `WebXR bloqué sur l'IP locale non certifiée (${message}). Utilisez HTTPS officiel ou USB localhost.`
        : `Impossible de lancer ARCore WebXR : ${message}`
  }
}

function rearmAutoPlacement() {
  playClick()
  xrIsDishPlaced = false
  xrStableHorizontalHits = 0
  arPlacedOnTable.value = false
  if (xrDishResult) xrDishResult.group.visible = false
}

function resetXRScale() {
  playClick()
  xrUserScale = 1
}

function handleXRTouchStart(e: TouchEvent) {
  if (!xrIsDishPlaced) return
  if (e.touches.length === 1) {
    xrTouchMode = 'rotate'
    xrLastTouchX = e.touches[0].clientX
  } else if (e.touches.length === 2) {
    xrTouchMode = 'pinch'
    const dx = e.touches[0].clientX - e.touches[1].clientX
    const dy = e.touches[0].clientY - e.touches[1].clientY
    xrLastPinchDist = Math.hypot(dx, dy)
  }
}

function handleXRTouchMove(e: TouchEvent) {
  if (!xrIsDishPlaced || !xrDishResult) return
  if (xrTouchMode === 'rotate' && e.touches.length === 1) {
    const dx = e.touches[0].clientX - xrLastTouchX
    xrDishResult.group.rotateY(dx * 0.01)
    xrLastTouchX = e.touches[0].clientX
  } else if (xrTouchMode === 'pinch' && e.touches.length === 2) {
    const dx = e.touches[0].clientX - e.touches[1].clientX
    const dy = e.touches[0].clientY - e.touches[1].clientY
    const dist = Math.hypot(dx, dy)
    if (xrLastPinchDist > 0) {
      xrUserScale = THREE.MathUtils.clamp(xrUserScale * (dist / xrLastPinchDist), 0.6, 1.6)
    }
    xrLastPinchDist = dist
  }
}

function handleXRTouchEnd() {
  xrTouchMode = 'none'
}

async function stopWebXRSession() {
  playClick()
  if (xrSession) {
    try {
      await xrSession.end()
    } catch {
      cleanupWebXR()
    }
  } else {
    cleanupWebXR()
  }
}

function cleanupWebXR() {
  isWebXRActive.value = false
  arPlacedOnTable.value = false
  xrIsDishPlaced = false
  xrHitTestSource = null
  xrHitTestRequested = false
  xrSession = null

  if (xrDishResult) {
    xrDishResult.cleanup()
    xrDishResult = null
  }
  if (xrRenderer) {
    xrRenderer.setAnimationLoop(null)
    xrRenderer.dispose()
    xrRenderer = null
  }
  if (xrCanvasHostRef.value) {
    xrCanvasHostRef.value.innerHTML = ''
  }
  xrScene = null
  xrCamera = null
  xrReticle = null

  if (studioCanvasRef.value && !studioRenderer) {
    initStudioPreview()
  } else if (studioRenderer && studioScene && studioCamera && !studioAnimId) {
    const resume = () => {
      studioAnimId = requestAnimationFrame(resume)
      if (!isStudioDragging && studioDishResult) {
        studioYaw += 0.0045
        updateStudioCamera()
      }
      studioRenderer?.render(studioScene!, studioCamera!)
    }
    resume()
  }
}

// =========================================================================
// 4. CART & LIFECYCLE
// =========================================================================
async function handleAddToCart() {
  if (!arProduct.value) return
  playAddToCart()
  addToCart(arProduct.value, quantity.value)

  confetti({
    particleCount: 50,
    spread: 60,
    origin: { y: 0.85 },
    colors: ['#b91c1c', '#f59e0b', '#10b981']
  })

  if (isWebXRActive.value) {
    await stopWebXRSession()
  }
  closeArViewer()
}

async function handleClose() {
  playClick()
  if (isWebXRActive.value) {
    await stopWebXRSession()
  }
  closeArViewer()
}

watch(arCapability, (cap) => {
  if (cap === 'ios-quicklook') {
    prepareIOSUsdzIfNeeded()
  }
})

watch(arProduct, () => {
  if (studioCanvasRef.value && !isWebXRActive.value) {
    initStudioPreview()
  }
  if (arCapability.value === 'ios-quicklook') {
    prepareIOSUsdzIfNeeded()
  }
})

onMounted(async () => {
  await detectARCapabilities()
  await initStudioPreview()
  if (arCapability.value === 'ios-quicklook') {
    prepareIOSUsdzIfNeeded()
  }
})

onUnmounted(() => {
  if (xrSession) {
    xrSession.end().catch(() => {})
  }
  cleanupWebXR()
  disposeStudioPreview()
  if (revokeUsdzUrl) {
    revokeUsdzUrl()
    revokeUsdzUrl = null
  }
})
</script>
