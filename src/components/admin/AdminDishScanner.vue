<template>
  <div class="fixed inset-0 z-50 bg-stone-950 text-white flex flex-col font-sans select-none overflow-hidden animate-fade-in">
    <!-- Top Header -->
    <header class="relative z-30 px-3.5 sm:px-5 py-3 bg-stone-950/95 backdrop-blur-xl border-b border-white/10 flex items-center justify-between gap-2 shadow-xl">
      <div class="flex items-center gap-2.5 min-w-0">
        <div class="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-cyan-400 flex items-center justify-center text-stone-950 font-black text-sm shadow-lg shrink-0">
          3D
        </div>
        <div class="min-w-0">
          <h2 class="font-serif font-bold text-sm sm:text-base text-white flex items-center gap-2 truncate">
            <span>Studio Import 3D Réel</span>
            <span class="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-mono border border-emerald-400/40 shrink-0">
              .GLB • .USDZ
            </span>
          </h2>
          <p class="text-[11px] text-stone-400 truncate">
            Importez un vrai scan 3D (Polycam, KIRI Engine, Scaniverse) sans effet plat
          </p>
        </div>
      </div>

      <button
        @click="handleClose"
        class="py-1.5 px-3 rounded-full bg-stone-800 hover:bg-stone-700 text-stone-200 hover:text-white text-xs font-bold transition-all cursor-pointer flex items-center gap-1 active:scale-95 shrink-0 border border-white/10"
      >
        <span>✕ Fermer</span>
      </button>
    </header>

    <!-- Main Scrollable Studio Body -->
    <div class="flex-1 overflow-y-auto p-3.5 sm:p-5">
      <div class="max-w-3xl mx-auto space-y-4">
        <!-- 1. Dish Selector & Status Row -->
        <div class="p-3.5 rounded-2xl bg-stone-900/90 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="flex items-center gap-2.5 flex-1 min-w-0">
            <span class="text-lg shrink-0">🍽️</span>
            <div class="flex-1 min-w-0">
              <label class="block text-[10px] uppercase tracking-wider text-stone-400 font-bold mb-0.5">
                Plat à associer au modèle 3D
              </label>
              <select
                v-model="selectedProductId"
                class="w-full bg-stone-950/90 border border-white/10 rounded-xl px-3 py-2 text-xs font-bold text-white focus:outline-none focus:border-emerald-400 cursor-pointer"
              >
                <option
                  v-for="prod in allProducts"
                  :key="prod.id"
                  :value="prod.id"
                  class="bg-stone-900 text-white"
                >
                  {{ prod.model3dUrl ? '✨ [3D] ' : '' }}{{ prod.name }} ({{ prod.price }} DH)
                </option>
              </select>
            </div>
          </div>

          <!-- Current 3D Status Pill -->
          <div class="flex items-center gap-2 shrink-0">
            <span
              class="px-3 py-1.5 rounded-xl text-[11px] font-bold border"
              :class="
                hasDraftGlb
                  ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-300'
                  : 'bg-stone-800 border-white/10 text-stone-400'
              "
            >
              {{ hasDraftGlb ? '✓ Modèle 3D .GLB chargé' : 'Aucun fichier .GLB' }}
            </span>

            <button
              v-if="hasDraftGlb || draftUsdzUrl"
              @click="handleRemove3DModel"
              class="px-2.5 py-1.5 rounded-xl bg-red-500/15 hover:bg-red-500/25 border border-red-500/35 text-red-300 text-[11px] font-bold cursor-pointer active:scale-95"
              title="Retirer le modèle 3D de ce plat"
            >
              🗑️ Retirer
            </button>
          </div>
        </div>

        <!-- 2. LIVE INTERACTIVE 3D PREVIEW STAGE -->
        <div class="relative w-full h-72 sm:h-80 rounded-3xl overflow-hidden bg-gradient-to-b from-stone-900 via-stone-950 to-black border border-white/10 shadow-2xl">
          <div
            ref="previewCanvasRef"
            class="w-full h-full cursor-grab active:cursor-grabbing touch-none"
            @pointerdown="handlePreviewPointerDown"
            @pointermove="handlePreviewPointerMove"
            @pointerup="handlePreviewPointerUp"
            @pointercancel="handlePreviewPointerUp"
            @wheel.prevent="handlePreviewWheel"
          ></div>

          <!-- Loading Overlay -->
          <div
            v-if="isLoadingPreview"
            class="absolute inset-0 z-20 bg-stone-950/80 backdrop-blur-xs flex flex-col items-center justify-center gap-2.5"
          >
            <div class="w-9 h-9 rounded-full border-4 border-emerald-500/20 border-t-emerald-400 animate-spin"></div>
            <span class="text-xs font-bold text-emerald-200">Chargement du scan 3D...</span>
          </div>

          <!-- Top-Left Badge -->
          <div class="absolute top-3 left-3 z-10 pointer-events-none flex items-center gap-1.5">
            <span
              class="px-2.5 py-1 rounded-full backdrop-blur-md text-[10px] font-black border"
              :class="
                previewIsReal3D
                  ? 'bg-emerald-950/85 border-emerald-400/50 text-emerald-300'
                  : 'bg-amber-950/85 border-amber-400/40 text-amber-300'
              "
            >
              {{ previewIsReal3D ? '✨ VRAI SCAN 3D (.GLB)' : '⚠️ APERÇU STANDARD (PAS ENCORE SCANNÉ)' }}
            </span>
          </div>

          <!-- Top-Right Size Pill & Snapshot Button -->
          <div class="absolute top-3 right-3 z-10 flex items-center gap-1.5">
            <span class="px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md text-[10px] text-cyan-300 font-mono border border-cyan-400/30">
              Ø {{ Math.round(selectedDiameterMeters * 100) }} cm
            </span>
            <button
              v-if="previewIsReal3D"
              @click="captureThumbnailFrom3D"
              class="px-2.5 py-1 rounded-full bg-stone-900/90 hover:bg-stone-800 text-[10px] font-bold text-amber-300 border border-amber-400/35 cursor-pointer active:scale-95"
              title="Utiliser cette vue 3D comme photo du plat dans le menu"
            >
              📸 Capturer photo
            </button>
          </div>

          <!-- Bottom Orbit Hint -->
          <div class="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 pointer-events-none px-3 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/10 text-[10px] text-stone-300">
            👆 Glissez pour inspecter le plat en 3D à 360° • Molette pour zoomer
          </div>
        </div>

        <!-- Preview / Upload Error Alert -->
        <div
          v-if="errorMessage"
          class="p-3 rounded-2xl bg-red-500/15 border border-red-500/40 text-red-200 text-xs flex items-center justify-between gap-2"
        >
          <span>⚠️ {{ errorMessage }}</span>
          <button @click="errorMessage = ''" class="font-black text-red-300 cursor-pointer">✕</button>
        </div>

        <!-- Snapshot Toast -->
        <div
          v-if="statusNotice"
          class="p-3 rounded-2xl bg-emerald-500/15 border border-emerald-400/40 text-emerald-200 text-xs flex items-center justify-between gap-2"
        >
          <span>✨ {{ statusNotice }}</span>
          <button @click="statusNotice = ''" class="font-black text-emerald-300 cursor-pointer">✕</button>
        </div>

        <!-- 3. SOURCE TABS: FILE UPLOAD (IndexedDB) vs SERVER / CLOUD URL -->
        <div class="p-4 rounded-3xl bg-stone-900/90 border border-white/10 space-y-4">
          <div class="flex items-center justify-between flex-wrap gap-2">
            <h3 class="text-xs font-black uppercase tracking-wider text-stone-300">
              Source du fichier 3D scanné
            </h3>
            <div class="flex items-center gap-1 p-1 rounded-xl bg-stone-950 border border-white/10">
              <button
                @click="importMode = 'upload'"
                class="px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all cursor-pointer"
                :class="importMode === 'upload' ? 'bg-emerald-500 text-stone-950 font-black' : 'text-stone-400 hover:text-white'"
              >
                📁 Importer Fichier (.GLB / .USDZ)
              </button>
              <button
                @click="importMode = 'url'"
                class="px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all cursor-pointer"
                :class="importMode === 'url' ? 'bg-cyan-500 text-stone-950 font-black' : 'text-stone-400 hover:text-white'"
              >
                🔗 Lien / Dossier /models/
              </button>
            </div>
          </div>

          <!-- MODE A: DIRECT FILE UPLOAD (STORED IN INDEXEDDB) -->
          <div v-if="importMode === 'upload'" class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <!-- GLB Upload Dropzone -->
            <label
              @dragover.prevent="isDraggingGlb = true"
              @dragleave.prevent="isDraggingGlb = false"
              @drop.prevent="handleGlbDrop"
              class="p-4 rounded-2xl border-2 border-dashed transition-all cursor-pointer flex flex-col items-center justify-center text-center gap-2 min-h-36"
              :class="
                isDraggingGlb
                  ? 'border-emerald-400 bg-emerald-500/15'
                  : hasDraftGlb
                    ? 'border-emerald-500/50 bg-emerald-950/25 hover:bg-emerald-950/40'
                    : 'border-white/15 bg-stone-950/60 hover:border-emerald-400/50 hover:bg-stone-950'
              "
            >
              <input
                ref="glbInputRef"
                type="file"
                accept=".glb,.gltf,model/gltf-binary,model/gltf+json"
                class="hidden"
                @change="handleGlbFileChange"
              />
              <span class="text-2xl">{{ hasDraftGlb ? '✅' : '📦' }}</span>
              <div class="space-y-0.5">
                <p class="text-xs font-black text-white">
                  {{ draftGlbFileName || 'Importer Scan 3D (.GLB)' }}
                </p>
                <p class="text-[11px] text-stone-400">
                  {{ draftGlbSizeLabel ? `${draftGlbSizeLabel} • Web + Android ARCore` : 'Requis • Web 3D & Android AR' }}
                </p>
              </div>
              <span class="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold border border-emerald-400/30">
                Choisir un fichier .glb
              </span>
            </label>

            <!-- USDZ Upload Dropzone (Optional for native iPhone ARKit) -->
            <label
              @dragover.prevent="isDraggingUsdz = true"
              @dragleave.prevent="isDraggingUsdz = false"
              @drop.prevent="handleUsdzDrop"
              class="p-4 rounded-2xl border-2 border-dashed transition-all cursor-pointer flex flex-col items-center justify-center text-center gap-2 min-h-36"
              :class="
                isDraggingUsdz
                  ? 'border-amber-400 bg-amber-500/15'
                  : draftUsdzUrl
                    ? 'border-amber-500/50 bg-amber-950/20 hover:bg-amber-950/35'
                    : 'border-white/15 bg-stone-950/60 hover:border-amber-400/50 hover:bg-stone-950'
              "
            >
              <input
                ref="usdzInputRef"
                type="file"
                accept=".usdz,model/vnd.usdz+zip"
                class="hidden"
                @change="handleUsdzFileChange"
              />
              <span class="text-2xl">{{ draftUsdzUrl ? '🍎' : '📱' }}</span>
              <div class="space-y-0.5">
                <p class="text-xs font-black text-white">
                  {{ draftUsdzFileName || 'Fichier iPhone (.USDZ) — Optionnel' }}
                </p>
                <p class="text-[11px] text-stone-400">
                  {{ draftUsdzSizeLabel ? `${draftUsdzSizeLabel} • ARKit iPhone natif` : 'Si vide, conversion auto depuis le .GLB' }}
                </p>
              </div>
              <span class="px-3 py-1 rounded-full bg-amber-500/15 text-amber-300 text-[10px] font-bold border border-amber-400/30">
                Choisir un fichier .usdz
              </span>
            </label>
          </div>

          <!-- MODE B: DIRECT URL OR PUBLIC /models/ FILE -->
          <div v-else class="space-y-3">
            <div>
              <label class="block text-[11px] font-bold text-stone-300 mb-1">
                URL du modèle 3D (.GLB) — recommandé pour tous les clients :
              </label>
              <div class="flex gap-2">
                <input
                  v-model="manualGlbUrl"
                  type="text"
                  placeholder="/models/tajine-poulet.glb ou https://.../plat.glb"
                  class="flex-1 px-3.5 py-2.5 rounded-xl bg-stone-950 border border-white/10 text-xs text-white placeholder:text-stone-600 focus:outline-none focus:border-cyan-400 font-mono"
                />
                <button
                  @click="applyManualGlbUrl"
                  class="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-stone-950 font-black text-xs cursor-pointer active:scale-95 shrink-0"
                >
                  Charger
                </button>
              </div>
            </div>

            <div>
              <label class="block text-[11px] font-bold text-stone-300 mb-1">
                URL iPhone ARKit (.USDZ) — optionnel :
              </label>
              <input
                v-model="manualUsdzUrl"
                type="text"
                placeholder="/models/tajine-poulet.usdz ou https://.../plat.usdz"
                class="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-white/10 text-xs text-white placeholder:text-stone-600 focus:outline-none focus:border-amber-400 font-mono"
              />
            </div>

            <p class="text-[11px] text-stone-400 leading-relaxed">
              💡 Astuce production : placez vos fichiers scannés dans <code class="text-cyan-300">public/models/</code> (ex: <code class="text-cyan-300">/models/burger.glb</code>) ou sur un hébergement HTTPS (Supabase / Cloudflare R2) pour que tous les clients voient le plat en 3D sur leur téléphone.
            </p>
          </div>

          <!-- 4. REAL-WORLD DIAMETER CALIBRATION -->
          <div class="pt-3 border-t border-white/10 space-y-2.5">
            <div class="flex items-center justify-between flex-wrap gap-2">
              <span class="text-xs font-bold text-stone-300">
                📏 Taille réelle sur la table : <strong class="text-cyan-300 font-mono">{{ Math.round(selectedDiameterMeters * 100) }} cm</strong>
              </span>
              <div class="flex items-center gap-1 p-1 rounded-xl bg-stone-950 border border-white/10">
                <button
                  v-for="size in PRESET_SIZES"
                  :key="size.label"
                  @click="setDiameter(size.meters)"
                  class="px-2.5 py-1 rounded-lg text-[11px] font-black transition-all cursor-pointer"
                  :class="
                    Math.abs(selectedDiameterMeters - size.meters) < 0.005
                      ? 'bg-cyan-500 text-stone-950'
                      : 'text-stone-300 hover:text-white'
                  "
                >
                  {{ size.label }}
                </button>
              </div>
            </div>
            <input
              type="range"
              min="0.12"
              max="0.45"
              step="0.01"
              :value="selectedDiameterMeters"
              @input="onSliderDiameterInput"
              class="w-full accent-cyan-400 cursor-pointer"
            />
          </div>
        </div>

        <!-- 5. HOW TO SCAN REAL DISHES IN 2 MINUTES (COMPACT GUIDE) -->
        <div class="p-4 rounded-2xl bg-cyan-950/25 border border-cyan-500/25 space-y-2">
          <p class="text-xs font-black text-cyan-300">
            📲 Comment scanner un vrai plat en 3D (sans qu’il soit plat) :
          </p>
          <ol class="text-[11px] text-stone-300 space-y-1 list-decimal list-inside leading-relaxed">
            <li>Installez gratuitement <strong>Polycam</strong>, <strong>KIRI Engine</strong> ou <strong>Scaniverse</strong> sur iPhone ou Android.</li>
            <li>Faites le tour du plat réel (40 à 60 photos, bon éclairage) → l’app génère un vrai maillage 3D volumétrique.</li>
            <li>Exportez en <strong>.GLB</strong> (et optionnellement <strong>.USDZ</strong> pour iPhone) puis importez-le ici !</li>
          </ol>
        </div>
      </div>
    </div>

    <!-- Bottom Sticky Action Footer -->
    <footer class="relative z-30 p-3.5 sm:p-4 bg-stone-950/95 backdrop-blur-xl border-t border-white/10 shadow-2xl">
      <div class="max-w-3xl mx-auto flex items-center justify-between gap-2.5">
        <button
          @click="handleClose"
          class="py-3 px-4 rounded-full bg-stone-800 hover:bg-stone-700 text-stone-200 font-bold text-xs active:scale-95 transition-all cursor-pointer shrink-0"
        >
          Annuler
        </button>

        <div class="flex items-center gap-2.5 flex-1 justify-end">
          <button
            @click="saveAndTestInAR"
            :disabled="isSaving"
            class="py-3 px-4 rounded-full bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-400/40 font-black text-xs active:scale-95 transition-all cursor-pointer shrink-0 disabled:opacity-50"
          >
            👁️ Enregistrer & Tester AR
          </button>

          <button
            @click="saveAndDeploy"
            :disabled="isSaving"
            class="py-3 px-5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-stone-950 font-black text-xs sm:text-sm shadow-xl active:scale-95 transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
          >
            <span>{{ isSaving ? 'Sauvegarde...' : '✓ Enregistrer Modèle 3D' }}</span>
          </button>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import * as THREE from 'three'
import confetti from 'canvas-confetti'
import type { Product } from '@/types/menu'
import { useMenu } from '@/composables/useMenu'
import { useAR } from '@/composables/useAR'
import { useSound } from '@/composables/useSound'
import { buildDishForViewer, type BuiltDishResult } from '@/utils/arDishBuilder'
import {
  saveModelFileToStorage,
  deleteModelFromStorage,
  getModelRecordFromStorage,
  isIndexedDbModelUrl,
  formatFileSizeMB
} from '@/utils/modelStorage'

const props = defineProps<{
  targetProduct?: Product | null
}>()

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'saved', product: Product): void
}>()

const { products: allProducts } = useMenu()
const { openArViewer } = useAR()
const { playClick, playAddToCart } = useSound()

const PRESET_SIZES = [
  { label: '18 cm', meters: 0.18 },
  { label: '22 cm', meters: 0.22 },
  { label: '28 cm', meters: 0.28 },
  { label: '34 cm', meters: 0.34 }
]

const previewCanvasRef = ref<HTMLDivElement | null>(null)
const glbInputRef = ref<HTMLInputElement | null>(null)
const usdzInputRef = ref<HTMLInputElement | null>(null)

const selectedProductId = ref<string>(
  props.targetProduct?.id || allProducts.value[0]?.id || ''
)

const activeProduct = computed<Product | null>(() => {
  if (selectedProductId.value) {
    return allProducts.value.find((p) => p.id === selectedProductId.value) || props.targetProduct || null
  }
  return props.targetProduct || allProducts.value[0] || null
})

// Draft state for currently selected product
const importMode = ref<'upload' | 'url'>('upload')
const selectedDiameterMeters = ref<number>(0.28)
const draftGlbUrl = ref<string>('')
const draftGlbFileName = ref<string>('')
const draftGlbSizeLabel = ref<string>('')
const draftUsdzUrl = ref<string>('')
const draftUsdzFileName = ref<string>('')
const draftUsdzSizeLabel = ref<string>('')
const draftThumbnailImage = ref<string>('')

// Temporary file objects staged before saving (so user gets instant preview)
const pendingGlbFile = ref<File | null>(null)
const pendingUsdzFile = ref<File | null>(null)
let pendingGlbPreviewBlobUrl: string | null = null

// Manual URL inputs
const manualGlbUrl = ref<string>('')
const manualUsdzUrl = ref<string>('')

// UI state
const isDraggingGlb = ref(false)
const isDraggingUsdz = ref(false)
const isLoadingPreview = ref(false)
const previewIsReal3D = ref(false)
const isSaving = ref(false)
const errorMessage = ref('')
const statusNotice = ref('')

const hasDraftGlb = computed(() => Boolean(pendingGlbFile.value || draftGlbUrl.value.trim()))

// =========================================================================
// 1. THREE.JS LIVE STUDIO PREVIEW STAGE
// =========================================================================
let renderer: THREE.WebGLRenderer | null = null
let scene: THREE.Scene | null = null
let camera: THREE.PerspectiveCamera | null = null
let dishResult: BuiltDishResult | null = null
let referenceRing: THREE.Mesh | null = null
let animId = 0

let yaw = 0.35
let pitch = 0.52
let camDistance = 0.58
let targetY = 0.04
let isDraggingPreview = false
let lastPointer = { x: 0, y: 0 }

function initPreviewStage() {
  if (!previewCanvasRef.value) return
  disposePreviewStage()

  const width = previewCanvasRef.value.clientWidth || 400
  const height = previewCanvasRef.value.clientHeight || 300

  scene = new THREE.Scene()
  camera = new THREE.PerspectiveCamera(40, width / height, 0.01, 25)

  renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true })
  renderer.setSize(width, height)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.1

  previewCanvasRef.value.innerHTML = ''
  previewCanvasRef.value.appendChild(renderer.domElement)

  const hemi = new THREE.HemisphereLight(0xfffaf0, 0x44403c, 1.45)
  scene.add(hemi)

  const keyLight = new THREE.DirectionalLight(0xfff5e4, 1.85)
  keyLight.position.set(0.65, 1.4, 0.9)
  scene.add(keyLight)

  const fillLight = new THREE.DirectionalLight(0x38bdf8, 0.55)
  fillLight.position.set(-0.8, 0.7, -0.7)
  scene.add(fillLight)

  // Subtle floor grid + scale ring so admin sees physical calibration
  const grid = new THREE.GridHelper(0.6, 12, 0x22d3ee, 0x1c1917)
  ;(grid.material as THREE.Material).transparent = true
  ;(grid.material as THREE.Material).opacity = 0.25
  grid.position.y = -0.0005
  scene.add(grid)

  updateReferenceRing()
  updateCamera()

  const loop = () => {
    animId = requestAnimationFrame(loop)
    if (!isDraggingPreview && dishResult) {
      yaw += 0.006
      updateCamera()
    }
    if (renderer && scene && camera) {
      renderer.render(scene, camera)
    }
  }
  loop()

  window.addEventListener('resize', handleResize)
}

function updateReferenceRing() {
  if (!scene) return
  if (referenceRing) {
    scene.remove(referenceRing)
    referenceRing.geometry.dispose()
    ;(referenceRing.material as THREE.Material).dispose()
    referenceRing = null
  }
  const r = selectedDiameterMeters.value / 2
  const ringGeo = new THREE.RingGeometry(r, r + 0.004, 64)
  ringGeo.rotateX(-Math.PI / 2)
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0x22d3ee,
    transparent: true,
    opacity: 0.45,
    side: THREE.DoubleSide
  })
  referenceRing = new THREE.Mesh(ringGeo, ringMat)
  referenceRing.position.y = 0.0008
  scene.add(referenceRing)
}

async function refreshPreviewModel() {
  if (!scene) return
  isLoadingPreview.value = true
  errorMessage.value = ''

  if (dishResult) {
    scene.remove(dishResult.group)
    dishResult.cleanup()
    dishResult = null
  }

  const previewUrl = pendingGlbPreviewBlobUrl || draftGlbUrl.value.trim() || null

  const built = await buildDishForViewer(activeProduct.value, {
    includeShadow: true,
    diameterMeters: selectedDiameterMeters.value,
    overrideModelUrl: previewUrl
  })

  if (!scene) {
    built.cleanup()
    return
  }

  dishResult = built
  previewIsReal3D.value = built.isReal3D
  if (built.errorMessage) {
    errorMessage.value = built.errorMessage
  }

  targetY = Math.max(0.02, built.heightMeters * 0.42)
  camDistance = Math.max(0.45, Math.max(built.radiusMeters * 3.6, built.heightMeters * 2.8))
  updateReferenceRing()
  updateCamera()
  scene.add(built.group)
  isLoadingPreview.value = false
}

function updateCamera() {
  if (!camera) return
  const clampedPitch = THREE.MathUtils.clamp(pitch, 0.08, 1.42)
  camera.position.set(
    camDistance * Math.cos(clampedPitch) * Math.sin(yaw),
    targetY + camDistance * Math.sin(clampedPitch),
    camDistance * Math.cos(clampedPitch) * Math.cos(yaw)
  )
  camera.lookAt(0, targetY, 0)
}

function handleResize() {
  if (!previewCanvasRef.value || !renderer || !camera) return
  const w = previewCanvasRef.value.clientWidth
  const h = previewCanvasRef.value.clientHeight
  if (w > 0 && h > 0) {
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    renderer.setSize(w, h)
  }
}

function handlePreviewPointerDown(e: PointerEvent) {
  isDraggingPreview = true
  lastPointer = { x: e.clientX, y: e.clientY }
}

function handlePreviewPointerMove(e: PointerEvent) {
  if (!isDraggingPreview) return
  yaw -= (e.clientX - lastPointer.x) * 0.009
  pitch = THREE.MathUtils.clamp(pitch + (e.clientY - lastPointer.y) * 0.006, 0.08, 1.42)
  lastPointer = { x: e.clientX, y: e.clientY }
  updateCamera()
}

function handlePreviewPointerUp() {
  isDraggingPreview = false
}

function handlePreviewWheel(e: WheelEvent) {
  camDistance = THREE.MathUtils.clamp(camDistance + e.deltaY * 0.0005, 0.24, 1.25)
  updateCamera()
}

function disposePreviewStage() {
  if (animId) cancelAnimationFrame(animId)
  animId = 0
  window.removeEventListener('resize', handleResize)
  if (dishResult) {
    dishResult.cleanup()
    dishResult = null
  }
  if (renderer) {
    renderer.dispose()
    renderer = null
  }
  scene = null
  camera = null
  referenceRing = null
}

// =========================================================================
// 2. LOAD SELECTED PRODUCT DRAFT & FILE HANDLERS
// =========================================================================
function clearPendingBlobUrls() {
  if (pendingGlbPreviewBlobUrl) {
    URL.revokeObjectURL(pendingGlbPreviewBlobUrl)
    pendingGlbPreviewBlobUrl = null
  }
}

async function syncDraftFromActiveProduct() {
  clearPendingBlobUrls()
  pendingGlbFile.value = null
  pendingUsdzFile.value = null
  errorMessage.value = ''
  statusNotice.value = ''

  const prod = activeProduct.value
  selectedDiameterMeters.value = prod?.scannedDiameterMeters || 0.28
  draftGlbUrl.value = prod?.model3dUrl || ''
  draftGlbFileName.value = prod?.modelFileName || ''
  draftGlbSizeLabel.value = ''
  draftUsdzUrl.value = prod?.modelUsdzUrl || ''
  draftUsdzFileName.value = prod?.modelUsdzFileName || ''
  draftUsdzSizeLabel.value = ''
  draftThumbnailImage.value = ''

  // Populate manual URL tab if product uses HTTP / public path
  if (draftGlbUrl.value && !isIndexedDbModelUrl(draftGlbUrl.value)) {
    manualGlbUrl.value = draftGlbUrl.value
    importMode.value = 'url'
  } else {
    manualGlbUrl.value = ''
    importMode.value = 'upload'
  }
  manualUsdzUrl.value =
    draftUsdzUrl.value && !isIndexedDbModelUrl(draftUsdzUrl.value) ? draftUsdzUrl.value : ''

  // Look up stored file sizes from IndexedDB if applicable
  if (isIndexedDbModelUrl(draftGlbUrl.value)) {
    const rec = await getModelRecordFromStorage(draftGlbUrl.value).catch(() => null)
    if (rec) {
      draftGlbFileName.value = rec.fileName
      draftGlbSizeLabel.value = formatFileSizeMB(rec.sizeBytes)
    }
  }
  if (isIndexedDbModelUrl(draftUsdzUrl.value)) {
    const rec = await getModelRecordFromStorage(draftUsdzUrl.value).catch(() => null)
    if (rec) {
      draftUsdzFileName.value = rec.fileName
      draftUsdzSizeLabel.value = formatFileSizeMB(rec.sizeBytes)
    }
  }

  await refreshPreviewModel()
}

function handleGlbFile(file: File) {
  const lower = file.name.toLowerCase()
  if (!lower.endsWith('.glb') && !lower.endsWith('.gltf')) {
    errorMessage.value = 'Format non reconnu. Veuillez choisir un fichier .glb ou .gltf.'
    return
  }
  playClick()
  errorMessage.value = ''
  clearPendingBlobUrls()
  pendingGlbFile.value = file
  pendingGlbPreviewBlobUrl = URL.createObjectURL(file)
  draftGlbFileName.value = file.name
  draftGlbSizeLabel.value = formatFileSizeMB(file.size)
  statusNotice.value = `Fichier « ${file.name} » prêt — inspectez le 3D puis cliquez sur Enregistrer.`
  refreshPreviewModel()
}

function handleGlbFileChange(e: Event) {
  const input = e.target as HTMLInputElement
  const file = input.files?.[0]
  if (file) handleGlbFile(file)
  input.value = ''
}

function handleGlbDrop(e: DragEvent) {
  isDraggingGlb.value = false
  const file = e.dataTransfer?.files?.[0]
  if (file) handleGlbFile(file)
}

function handleUsdzFile(file: File) {
  if (!file.name.toLowerCase().endsWith('.usdz')) {
    errorMessage.value = 'Format non reconnu. Veuillez choisir un fichier .usdz (pour iPhone ARKit).'
    return
  }
  playClick()
  errorMessage.value = ''
  pendingUsdzFile.value = file
  draftUsdzUrl.value = 'pending-usdz'
  draftUsdzFileName.value = file.name
  draftUsdzSizeLabel.value = formatFileSizeMB(file.size)
  statusNotice.value = `Fichier iPhone ARKit « ${file.name} » ajouté !`
}

function handleUsdzFileChange(e: Event) {
  const input = e.target as HTMLInputElement
  const file = input.files?.[0]
  if (file) handleUsdzFile(file)
  input.value = ''
}

function handleUsdzDrop(e: DragEvent) {
  isDraggingUsdz.value = false
  const file = e.dataTransfer?.files?.[0]
  if (file) handleUsdzFile(file)
}

function applyManualGlbUrl() {
  playClick()
  clearPendingBlobUrls()
  pendingGlbFile.value = null
  const url = manualGlbUrl.value.trim()
  draftGlbUrl.value = url
  draftGlbFileName.value = url ? url.split('/').pop() || url : ''
  draftGlbSizeLabel.value = url ? 'Lien externe / serveur' : ''
  if (manualUsdzUrl.value.trim()) {
    draftUsdzUrl.value = manualUsdzUrl.value.trim()
    draftUsdzFileName.value = draftUsdzUrl.value.split('/').pop() || draftUsdzUrl.value
  }
  refreshPreviewModel()
}

function setDiameter(meters: number) {
  playClick()
  selectedDiameterMeters.value = meters
  refreshPreviewModel()
}

let sliderDebounce: ReturnType<typeof setTimeout> | null = null
function onSliderDiameterInput(e: Event) {
  const val = Number((e.target as HTMLInputElement).value)
  selectedDiameterMeters.value = val
  updateReferenceRing()
  if (sliderDebounce) clearTimeout(sliderDebounce)
  sliderDebounce = setTimeout(() => {
    refreshPreviewModel()
  }, 120)
}

function captureThumbnailFrom3D() {
  if (!renderer || !scene || !camera) return
  playClick()
  renderer.render(scene, camera)
  const dataUrl = renderer.domElement.toDataURL('image/webp', 0.88)
  draftThumbnailImage.value = dataUrl
  statusNotice.value = 'Photo capturée depuis le modèle 3D ! Elle sera appliquée à l’enregistrement.'
}

async function handleRemove3DModel() {
  if (!activeProduct.value) return
  playClick()
  clearPendingBlobUrls()
  pendingGlbFile.value = null
  pendingUsdzFile.value = null

  if (isIndexedDbModelUrl(activeProduct.value.model3dUrl)) {
    await deleteModelFromStorage(activeProduct.value.model3dUrl)
  }
  if (isIndexedDbModelUrl(activeProduct.value.modelUsdzUrl)) {
    await deleteModelFromStorage(activeProduct.value.modelUsdzUrl)
  }

  draftGlbUrl.value = ''
  draftGlbFileName.value = ''
  draftGlbSizeLabel.value = ''
  draftUsdzUrl.value = ''
  draftUsdzFileName.value = ''
  draftUsdzSizeLabel.value = ''
  manualGlbUrl.value = ''
  manualUsdzUrl.value = ''

  const updated: Product = {
    ...activeProduct.value,
    has3DModel: false,
    model3dUrl: undefined,
    modelUsdzUrl: undefined,
    modelFileName: undefined,
    modelUsdzFileName: undefined,
    modelSource: 'fallback'
  }
  emit('saved', updated)
  statusNotice.value = 'Modèle 3D retiré pour ce plat.'
  await refreshPreviewModel()
}

// =========================================================================
// 3. SAVE & PUBLISH
// =========================================================================
async function persistDraftProduct(): Promise<Product | null> {
  if (!activeProduct.value) return null
  isSaving.value = true
  errorMessage.value = ''

  try {
    let finalGlbUrl =
      importMode.value === 'url' ? manualGlbUrl.value.trim() : draftGlbUrl.value.trim()
    let finalGlbName = draftGlbFileName.value
    let finalUsdzUrl =
      importMode.value === 'url' ? manualUsdzUrl.value.trim() : draftUsdzUrl.value.trim()
    let finalUsdzName = draftUsdzFileName.value

    if (pendingGlbFile.value) {
      const saved = await saveModelFileToStorage(
        'glb',
        activeProduct.value.id,
        pendingGlbFile.value,
        pendingGlbFile.value.name
      )
      finalGlbUrl = saved.url
      finalGlbName = saved.fileName
    }

    if (pendingUsdzFile.value) {
      const saved = await saveModelFileToStorage(
        'usdz',
        activeProduct.value.id,
        pendingUsdzFile.value,
        pendingUsdzFile.value.name
      )
      finalUsdzUrl = saved.url
      finalUsdzName = saved.fileName
    } else if (finalUsdzUrl === 'pending-usdz') {
      finalUsdzUrl = ''
    }

    const updated: Product = {
      ...activeProduct.value,
      image: draftThumbnailImage.value || activeProduct.value.image,
      has3DModel: Boolean(finalGlbUrl),
      model3dUrl: finalGlbUrl || undefined,
      modelUsdzUrl: finalUsdzUrl || undefined,
      modelFileName: finalGlbUrl ? finalGlbName || finalGlbUrl.split('/').pop() : undefined,
      modelUsdzFileName: finalUsdzUrl ? finalUsdzName || finalUsdzUrl.split('/').pop() : undefined,
      modelSource: finalGlbUrl ? 'scan-3d' : 'fallback',
      scannedDiameterMeters: selectedDiameterMeters.value
    }

    return updated
  } catch (err) {
    errorMessage.value =
      err instanceof Error ? err.message : 'Impossible de sauvegarder le fichier 3D.'
    return null
  } finally {
    isSaving.value = false
  }
}

async function saveAndDeploy() {
  const updated = await persistDraftProduct()
  if (!updated) return
  playAddToCart()
  confetti({
    particleCount: 70,
    spread: 75,
    origin: { y: 0.65 }
  })
  emit('saved', updated)
  emit('close')
}

async function saveAndTestInAR() {
  const updated = await persistDraftProduct()
  if (!updated) return
  playAddToCart()
  emit('saved', updated)
  emit('close')
  setTimeout(() => {
    openArViewer(updated)
  }, 120)
}

function handleClose() {
  playClick()
  emit('close')
}

watch(selectedProductId, () => {
  syncDraftFromActiveProduct()
})

onMounted(() => {
  initPreviewStage()
  syncDraftFromActiveProduct()
})

onUnmounted(() => {
  if (sliderDebounce) clearTimeout(sliderDebounce)
  clearPendingBlobUrls()
  disposePreviewStage()
})
</script>
