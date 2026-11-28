import { ref, computed } from 'vue'

const is3DEnabled = ref(true)
const isWebGLSupported = ref(true)
const isLowPowerMode = ref(false)
const deviceQuality = ref<'high' | 'medium' | 'low'>('high')

export function useDevicePerformance() {
  function checkCapabilities() {
    try {
      const canvas = document.createElement('canvas')
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl')
      
      if (!gl) {
        isWebGLSupported.value = false
        is3DEnabled.value = false
        deviceQuality.value = 'low'
        return
      }

      // Check hardware concurrency and device memory if available
      const cores = navigator.hardwareConcurrency || 4
      const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      if (prefersReducedMotion) {
        isLowPowerMode.value = true
        deviceQuality.value = 'low'
      } else if (isMobile && cores <= 4) {
        deviceQuality.value = 'medium'
      } else {
        deviceQuality.value = 'high'
      }
    } catch (e) {
      isWebGLSupported.value = false
      is3DEnabled.value = false
      deviceQuality.value = 'low'
    }
  }

  function toggle3D(enabled?: boolean) {
    if (enabled !== undefined) {
      is3DEnabled.value = enabled
    } else {
      is3DEnabled.value = !is3DEnabled.value
    }
  }

  return {
    is3DEnabled,
    isWebGLSupported,
    isLowPowerMode,
    deviceQuality,
    checkCapabilities,
    toggle3D
  }
}
