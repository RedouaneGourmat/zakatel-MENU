import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js'
import { USDZExporter } from 'three/examples/jsm/exporters/USDZExporter.js'
import type { Product } from '@/types/menu'
import { resolveModelUrl } from '@/utils/modelStorage'

export interface DishBuildOptions {
  /** Include baked soft contact shadow plane (use true for WebXR/3D preview, false for iOS USDZ where ARKit casts real shadows) */
  includeShadow?: boolean
  /** Physical dish footprint diameter in meters (default: 0.28m = 28cm standard restaurant dinner plate) */
  diameterMeters?: number
  /** Override model URL (useful in Admin live preview before saving) */
  overrideModelUrl?: string | null
}

export interface BuiltDishResult {
  group: THREE.Group
  isReal3D: boolean
  heightMeters: number
  radiusMeters: number
  errorMessage?: string
  cleanup: () => void
}

let sharedDracoLoader: DRACOLoader | null = null

function getGltfLoader(): GLTFLoader {
  const loader = new GLTFLoader()
  if (!sharedDracoLoader) {
    sharedDracoLoader = new DRACOLoader()
    // Used only if a .glb is Draco-compressed (common with Polycam / KIRI Engine exports)
    sharedDracoLoader.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.7/')
  }
  loader.setDRACOLoader(sharedDracoLoader)
  return loader
}

/**
 * Safely disposes all geometries, materials, and textures inside a Three.js Object3D hierarchy.
 */
export function disposeThreeObject(root: THREE.Object3D | null | undefined) {
  if (!root) return
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh
    if (!mesh.isMesh) return
    mesh.geometry?.dispose()
    const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material]
    for (const mat of materials) {
      if (!mat) continue
      const stdMat = mat as THREE.MeshStandardMaterial
      stdMat.map?.dispose()
      stdMat.normalMap?.dispose()
      stdMat.roughnessMap?.dispose()
      stdMat.metalnessMap?.dispose()
      stdMat.aoMap?.dispose()
      stdMat.emissiveMap?.dispose()
      mat.dispose()
    }
  })
}

/**
 * Adds a subtle realistic contact shadow plane resting at y = 0.0004m under the dish.
 */
function addContactShadow(group: THREE.Group, diameterMeters: number) {
  const shadowCanvas = document.createElement('canvas')
  shadowCanvas.width = 256
  shadowCanvas.height = 256
  const sCtx = shadowCanvas.getContext('2d')!
  const grad = sCtx.createRadialGradient(128, 128, 28, 128, 128, 126)
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.52)')
  grad.addColorStop(0.55, 'rgba(0, 0, 0, 0.24)')
  grad.addColorStop(0.82, 'rgba(0, 0, 0, 0.06)')
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)')
  sCtx.fillStyle = grad
  sCtx.fillRect(0, 0, 256, 256)

  const shadowTex = new THREE.CanvasTexture(shadowCanvas)
  const shadowSize = diameterMeters * 1.32
  const shadowGeo = new THREE.PlaneGeometry(shadowSize, shadowSize)
  shadowGeo.rotateX(-Math.PI / 2)
  const shadowMat = new THREE.MeshBasicMaterial({
    map: shadowTex,
    transparent: true,
    depthWrite: false
  })
  const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat)
  shadowMesh.name = 'TableContactShadow'
  shadowMesh.position.y = 0.0004
  group.add(shadowMesh)
}

/**
 * Loads a REAL 3D scanned model (.glb / .gltf from Polycam, KIRI Engine, Scaniverse, etc.),
 * normalizes its real-world diameter to `diameterMeters`, centers it on XZ,
 * and grounds its lowest point flush onto the table at Y = 0.
 */
export async function loadRealGlbDishGroup(
  modelUrl: string,
  options: DishBuildOptions = {}
): Promise<BuiltDishResult> {
  const { includeShadow = true, diameterMeters = 0.28 } = options

  const resolved = await resolveModelUrl(modelUrl)
  if (!resolved) {
    throw new Error('Fichier 3D introuvable dans le stockage.')
  }

  const loader = getGltfLoader()
  let gltfScene: THREE.Group
  try {
    const gltf = await loader.loadAsync(resolved.resolvedUrl)
    gltfScene = gltf.scene
  } finally {
    // Once GLTFLoader finishes parsing and decoding textures, object URL can be safely revoked
    resolved.revoke()
  }

  const root = new THREE.Group()
  root.name = 'RealScanned3DDishRoot'

  // Enable shadows and ensure crisp PBR materials
  gltfScene.traverse((child) => {
    const mesh = child as THREE.Mesh
    if (!mesh.isMesh) return
    mesh.castShadow = true
    mesh.receiveShadow = true
    if (mesh.geometry && !mesh.geometry.attributes.normal) {
      mesh.geometry.computeVertexNormals()
    }
    const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material]
    for (const mat of mats) {
      if (!mat) continue
      const stdMat = mat as THREE.MeshStandardMaterial
      if (stdMat.map) {
        stdMat.map.colorSpace = THREE.SRGBColorSpace
        stdMat.map.anisotropy = 4
      }
      mat.needsUpdate = true
    }
  })

  // Measure raw bounds
  gltfScene.updateMatrixWorld(true)
  const rawBox = new THREE.Box3().setFromObject(gltfScene)
  const rawSize = new THREE.Vector3()
  rawBox.getSize(rawSize)

  const horizontalSpan = Math.max(rawSize.x, rawSize.z, 0.0001)
  const scaleFactor = diameterMeters / horizontalSpan
  gltfScene.scale.multiplyScalar(scaleFactor)

  // Re-measure after scaling so we center horizontally and rest bottom flush on table (y = 0)
  gltfScene.updateMatrixWorld(true)
  const scaledBox = new THREE.Box3().setFromObject(gltfScene)
  const scaledCenter = new THREE.Vector3()
  const scaledSize = new THREE.Vector3()
  scaledBox.getCenter(scaledCenter)
  scaledBox.getSize(scaledSize)

  gltfScene.position.x -= scaledCenter.x
  gltfScene.position.z -= scaledCenter.z
  gltfScene.position.y -= scaledBox.min.y

  root.add(gltfScene)

  if (includeShadow) {
    addContactShadow(root, Math.max(scaledSize.x, scaledSize.z, diameterMeters))
  }

  root.updateMatrixWorld(true)

  return {
    group: root,
    isReal3D: true,
    heightMeters: Math.max(scaledSize.y, 0.04),
    radiusMeters: Math.max(scaledSize.x, scaledSize.z, diameterMeters) / 2,
    cleanup: () => disposeThreeObject(root)
  }
}

/**
 * Loads an image cleanly as an HTMLImageElement with crossOrigin support.
 */
function loadImageElement(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => resolve(img)
    img.onerror = (err) => reject(err)
    img.src = url
  })
}

function createDishCanvasAndHeightMap(img: HTMLImageElement, size = 1024) {
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')!

  ctx.fillStyle = '#faf8f5'
  ctx.fillRect(0, 0, size, size)

  const minDim = Math.min(img.naturalWidth || img.width, img.naturalHeight || img.height)
  const sx = ((img.naturalWidth || img.width) - minDim) / 2
  const sy = ((img.naturalHeight || img.height) - minDim) / 2

  ctx.drawImage(img, sx, sy, minDim, minDim, 0, 0, size, size)

  const hmSize = 64
  const hmCanvas = document.createElement('canvas')
  hmCanvas.width = hmSize
  hmCanvas.height = hmSize
  const hmCtx = hmCanvas.getContext('2d')!
  hmCtx.filter = 'blur(2px)'
  hmCtx.drawImage(canvas, 0, 0, hmSize, hmSize)
  const hmData = hmCtx.getImageData(0, 0, hmSize, hmSize).data

  const sampleHeight = (u: number, v: number): number => {
    const px = Math.max(0, Math.min(hmSize - 1, Math.floor(u * (hmSize - 1))))
    const py = Math.max(0, Math.min(hmSize - 1, Math.floor((1 - v) * (hmSize - 1))))
    const idx = (py * hmSize + px) * 4
    const r = hmData[idx] / 255
    const g = hmData[idx + 1] / 255
    const b = hmData[idx + 2] / 255
    const luma = 0.299 * r + 0.587 * g + 0.114 * b
    const maxC = Math.max(r, g, b)
    const minC = Math.min(r, g, b)
    const saturation = maxC > 0 ? (maxC - minC) / maxC : 0
    const isLikelyPlateBg = luma > 0.91 && saturation < 0.08
    if (isLikelyPlateBg) return 0
    return 0.45 + 0.35 * saturation + 0.2 * (1 - Math.abs(luma - 0.55))
  }

  return { canvas, sampleHeight }
}

function getCategoryFoodHeightMeters(categoryId?: string): number {
  const tallCategories = ['burgers', 'hamburger', 'tajines', 'crepes', 'gaufres', 'glaces', 'desserts', 'jus', 'cocktails', 'boissons-chaudes']
  const mediumCategories = ['tacos', 'paninis', 'pates', 'grillades', 'plats', 'entrees-froides', 'entrees-chaudes']
  if (categoryId && tallCategories.includes(categoryId)) return 0.042
  if (categoryId && mediumCategories.includes(categoryId)) return 0.030
  return 0.020
}

/**
 * Fallback procedural plate preview used ONLY when a product does not yet have a real `.glb` 3D scan.
 */
async function buildFallbackPlateGroup(
  product: Product | null,
  options: DishBuildOptions = {}
): Promise<BuiltDishResult> {
  const { includeShadow = true, diameterMeters = product?.scannedDiameterMeters || 0.28 } = options
  const radius = diameterMeters / 2

  const group = new THREE.Group()
  group.name = 'FallbackDishPlateRoot'

  const platePoints = [
    new THREE.Vector2(0.0, 0.002),
    new THREE.Vector2(radius * 0.58, 0.002),
    new THREE.Vector2(radius * 0.62, 0.0),
    new THREE.Vector2(radius * 0.66, 0.0),
    new THREE.Vector2(radius * 0.72, 0.005),
    new THREE.Vector2(radius * 0.88, 0.013),
    new THREE.Vector2(radius * 0.99, 0.020),
    new THREE.Vector2(radius * 1.00, 0.023),
    new THREE.Vector2(radius * 0.985, 0.0245),
    new THREE.Vector2(radius * 0.94, 0.0235),
    new THREE.Vector2(radius * 0.84, 0.018),
    new THREE.Vector2(radius * 0.76, 0.011),
    new THREE.Vector2(radius * 0.70, 0.008),
    new THREE.Vector2(0.0, 0.0075)
  ]

  const plateGeo = new THREE.LatheGeometry(platePoints, 64)
  plateGeo.computeVertexNormals()
  const porcelainMat = new THREE.MeshStandardMaterial({
    color: 0xfdfcf9,
    roughness: 0.16,
    metalness: 0.02
  })
  const plateMesh = new THREE.Mesh(plateGeo, porcelainMat)
  plateMesh.name = 'PorcelainPlate'
  plateMesh.castShadow = true
  plateMesh.receiveShadow = true
  group.add(plateMesh)

  const ringGeo = new THREE.TorusGeometry(radius * 0.955, 0.0012, 10, 64)
  ringGeo.rotateX(Math.PI / 2)
  const ringMat = new THREE.MeshStandardMaterial({
    color: 0xd6c7b2,
    roughness: 0.35,
    metalness: 0.3
  })
  const ringMesh = new THREE.Mesh(ringGeo, ringMat)
  ringMesh.position.y = 0.0242
  group.add(ringMesh)

  const imageUrl = product?.image || '/images/dishes/pizza_margherita.webp'
  let dishTexture: THREE.Texture | null = null
  let sampleHeight: ((u: number, v: number) => number) | null = null

  try {
    const img = await loadImageElement(imageUrl)
    const processed = createDishCanvasAndHeightMap(img, 1024)
    sampleHeight = processed.sampleHeight
    dishTexture = new THREE.CanvasTexture(processed.canvas)
    dishTexture.colorSpace = THREE.SRGBColorSpace
    dishTexture.anisotropy = 4
    dishTexture.needsUpdate = true
  } catch (err) {
    console.warn('Could not load dish texture, using fallback material:', err)
  }

  const foodRadius = radius * 0.85
  const radialSegments = 48
  const ringSegments = 20
  const maxFoodHeight = getCategoryFoodHeightMeters(product?.categoryId)

  const positions: number[] = []
  const uvs: number[] = []
  const indices: number[] = []

  const centerSample = sampleHeight ? sampleHeight(0.5, 0.5) : 0.75
  positions.push(0, 0.010 + maxFoodHeight * centerSample, 0)
  uvs.push(0.5, 0.5)

  for (let rIdx = 1; rIdx <= ringSegments; rIdx++) {
    const t = rIdx / ringSegments
    const r = t * foodRadius
    const domeEnvelope = Math.cos(t * Math.PI * 0.5)
    const edgeTaper = Math.pow(Math.max(0, 1 - Math.pow(t, 3.2)), 1.3)

    for (let aIdx = 0; aIdx <= radialSegments; aIdx++) {
      const angle = (aIdx / radialSegments) * Math.PI * 2
      const x = Math.cos(angle) * r
      const z = Math.sin(angle) * r
      const u = 0.5 + (x / (foodRadius * 2)) * 0.94
      const v = 0.5 - (z / (foodRadius * 2)) * 0.94
      const photoRelief = sampleHeight ? sampleHeight(u, v) : 0.7
      const baseWellY = 0.0085 + t * t * 0.009
      const foodY = baseWellY + maxFoodHeight * (0.55 * domeEnvelope + 0.45 * photoRelief) * edgeTaper
      positions.push(x, foodY, z)
      uvs.push(u, v)
    }
  }

  const vertsPerRing = radialSegments + 1
  for (let aIdx = 0; aIdx < radialSegments; aIdx++) {
    indices.push(0, 1 + aIdx + 1, 1 + aIdx)
  }
  for (let rIdx = 1; rIdx < ringSegments; rIdx++) {
    const ringStart = 1 + (rIdx - 1) * vertsPerRing
    const nextRingStart = 1 + rIdx * vertsPerRing
    for (let aIdx = 0; aIdx < radialSegments; aIdx++) {
      const a = ringStart + aIdx
      const b = ringStart + aIdx + 1
      const c = nextRingStart + aIdx
      const d = nextRingStart + aIdx + 1
      indices.push(a, b, c)
      indices.push(b, d, c)
    }
  }

  const foodGeo = new THREE.BufferGeometry()
  foodGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  foodGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2))
  foodGeo.setIndex(indices)
  foodGeo.computeVertexNormals()

  const foodMat = new THREE.MeshStandardMaterial({
    map: dishTexture || undefined,
    color: dishTexture ? 0xffffff : 0xd97706,
    roughness: 0.42,
    metalness: 0.04
  })

  const foodMesh = new THREE.Mesh(foodGeo, foodMat)
  foodMesh.name = 'FallbackFoodSurface'
  foodMesh.castShadow = true
  foodMesh.receiveShadow = true
  group.add(foodMesh)

  if (includeShadow) {
    addContactShadow(group, diameterMeters)
  }

  group.updateMatrixWorld(true)

  return {
    group,
    isReal3D: false,
    heightMeters: 0.025 + maxFoodHeight,
    radiusMeters: radius,
    cleanup: () => disposeThreeObject(group)
  }
}

/**
 * Unified entry point for 3D Studio & ARCore WebXR:
 * - Loads the REAL `.glb` 3D scan when present (`product.model3dUrl` or `options.overrideModelUrl`)
 * - Falls back cleanly to the porcelain preview when no `.glb` has been imported yet
 */
export async function buildDishForViewer(
  product: Product | null,
  options: DishBuildOptions = {}
): Promise<BuiltDishResult> {
  const diameterMeters = options.diameterMeters || product?.scannedDiameterMeters || 0.28
  const targetModelUrl =
    options.overrideModelUrl !== undefined ? options.overrideModelUrl : product?.model3dUrl

  if (targetModelUrl && targetModelUrl.trim()) {
    try {
      return await loadRealGlbDishGroup(targetModelUrl.trim(), {
        ...options,
        diameterMeters
      })
    } catch (err) {
      console.warn('Real .glb load failed, falling back to photo preview:', err)
      const fallback = await buildFallbackPlateGroup(product, { ...options, diameterMeters })
      fallback.errorMessage =
        err instanceof Error
          ? `Impossible de charger le modèle 3D (${err.message}).`
          : 'Impossible de charger le fichier 3D (.glb).'
      return fallback
    }
  }

  return buildFallbackPlateGroup(product, { ...options, diameterMeters })
}

/**
 * Backwards-compatible helper returning only the Three.js Group.
 */
export async function buildRealScaleDishGroup(
  product: Product | null,
  options: DishBuildOptions = {}
): Promise<THREE.Group> {
  const built = await buildDishForViewer(product, options)
  return built.group
}

/**
 * Ensures all materials on a loaded GLTF scene are MeshStandardMaterial
 * so Three.js USDZExporter preserves textures without skipping meshes.
 */
function normalizeMaterialsForUsdz(root: THREE.Object3D) {
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh
    if (!mesh.isMesh) return
    const convert = (mat: THREE.Material): THREE.MeshStandardMaterial => {
      if ((mat as THREE.MeshStandardMaterial).isMeshStandardMaterial) {
        const std = mat as THREE.MeshStandardMaterial
        if (std.side === THREE.DoubleSide) {
          const cloned = std.clone()
          cloned.side = THREE.FrontSide
          return cloned
        }
        return std
      }
      const basic = mat as THREE.MeshBasicMaterial
      return new THREE.MeshStandardMaterial({
        color: basic.color ? basic.color.clone() : new THREE.Color(0xffffff),
        map: basic.map || null,
        roughness: 0.65,
        metalness: 0.05
      })
    }
    if (Array.isArray(mesh.material)) {
      mesh.material = mesh.material.map(convert)
    } else if (mesh.material) {
      mesh.material = convert(mesh.material)
    }
  })
}

/**
 * Prepares an Apple ARKit Quick Look (.usdz) URL for iPhone / iPad:
 * 1. If the product has a native `.usdz` file (exported directly from Polycam / KIRI / Scaniverse), uses it directly!
 * 2. Otherwise loads the real `.glb` 3D scan (or fallback plate) and converts it on the fly to `.usdz`.
 */
export async function prepareDishUsdzUrl(
  product: Product | null
): Promise<{ url: string; isNativeUsdz: boolean; revoke: () => void }> {
  // 1. Prefer native .usdz scan if uploaded or hosted
  if (product?.modelUsdzUrl && product.modelUsdzUrl.trim()) {
    const resolved = await resolveModelUrl(product.modelUsdzUrl)
    if (resolved) {
      return {
        url: resolved.resolvedUrl,
        isNativeUsdz: true,
        revoke: resolved.revoke
      }
    }
  }

  // 2. Otherwise export the real .glb (or fallback) to .usdz via Three.js USDZExporter
  const exportScene = new THREE.Scene()
  const built = await buildDishForViewer(product, {
    includeShadow: false,
    diameterMeters: product?.scannedDiameterMeters || 0.28
  })

  normalizeMaterialsForUsdz(built.group)
  exportScene.add(built.group)
  exportScene.updateMatrixWorld(true)

  const exporter = new USDZExporter()
  const arrayBuffer = await exporter.parseAsync(exportScene, {
    ar: {
      anchoring: { type: 'plane' },
      planeAnchoring: { alignment: 'horizontal' }
    },
    includeAnchoringProperties: true,
    quickLookCompatible: true,
    maxTextureSize: 1024
  })

  built.cleanup()

  const blob = new Blob([arrayBuffer], { type: 'model/vnd.usdz+zip' })
  const blobUrl = URL.createObjectURL(blob)
  return {
    url: blobUrl,
    isNativeUsdz: false,
    revoke: () => URL.revokeObjectURL(blobUrl)
  }
}

export async function generateDishUsdzBlobUrl(product: Product | null): Promise<string> {
  const result = await prepareDishUsdzUrl(product)
  return result.url
}
