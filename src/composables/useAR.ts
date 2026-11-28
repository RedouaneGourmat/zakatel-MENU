import { ref } from 'vue'
import type { Product } from '@/types/menu'

export type ARCapabilityStatus = 'checking' | 'webxr' | 'ios-quicklook' | 'unsupported'

const isArViewerOpen = ref<boolean>(false)
const arProduct = ref<Product | null>(null)

const isScannerOpen = ref<boolean>(false)
const scannerProduct = ref<Product | null>(null)

// Hardware AR Capability Detection State
const arCapability = ref<ARCapabilityStatus>('checking')
const isWebXRSupported = ref<boolean>(false)
const isIOSDevice = ref<boolean>(false)
const isAndroidDevice = ref<boolean>(false)
const isQuickLookSupported = ref<boolean>(false)
const isLocalPrivateIP = ref<boolean>(false)
const capabilityChecked = ref<boolean>(false)

async function detectARCapabilities() {
  if (typeof window === 'undefined') return

  const ua = navigator.userAgent || ''
  isIOSDevice.value =
    /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  isAndroidDevice.value = /Android/i.test(ua)

  const host = window.location.hostname
  isLocalPrivateIP.value =
    /^192\.168\./.test(host) ||
    /^10\./.test(host) ||
    /^172\.(1[6-9]|2\d|3[0-1])\./.test(host)

  // Check Apple AR Quick Look support (Safari iOS / iPadOS)
  const testAnchor = document.createElement('a')
  isQuickLookSupported.value = Boolean(
    testAnchor.relList &&
      typeof testAnchor.relList.supports === 'function' &&
      testAnchor.relList.supports('ar')
  )

  // Check Native WebXR immersive-ar support (Android Chrome ARCore)
  let webxrSupported = false
  try {
    const xr = (navigator as unknown as { xr?: { isSessionSupported?: (mode: string) => Promise<boolean> } }).xr
    if (xr && typeof xr.isSessionSupported === 'function') {
      webxrSupported = await xr.isSessionSupported('immersive-ar')
    }
  } catch (err) {
    console.warn('WebXR support check failed:', err)
    webxrSupported = false
  }

  isWebXRSupported.value = webxrSupported

  if (webxrSupported) {
    arCapability.value = 'webxr'
  } else if (isQuickLookSupported.value || isIOSDevice.value) {
    arCapability.value = 'ios-quicklook'
  } else {
    arCapability.value = 'unsupported'
  }

  capabilityChecked.value = true
}

// Run capability detection early on client boot
if (typeof window !== 'undefined') {
  detectARCapabilities()
}

export function useAR() {
  function openArViewer(product: Product) {
    arProduct.value = product
    isArViewerOpen.value = true
    if (!capabilityChecked.value) {
      detectARCapabilities()
    }
  }

  function closeArViewer() {
    isArViewerOpen.value = false
    arProduct.value = null
  }

  function openScanner(product?: Product | null) {
    scannerProduct.value = product || null
    isScannerOpen.value = true
  }

  function closeScanner() {
    isScannerOpen.value = false
    scannerProduct.value = null
  }

  return {
    isArViewerOpen,
    arProduct,
    openArViewer,
    closeArViewer,
    isScannerOpen,
    scannerProduct,
    openScanner,
    closeScanner,
    arCapability,
    isWebXRSupported,
    isIOSDevice,
    isAndroidDevice,
    isQuickLookSupported,
    isLocalPrivateIP,
    detectARCapabilities
  }
}
