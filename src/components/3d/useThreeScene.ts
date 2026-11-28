import * as THREE from 'three'
import gsap from 'gsap'
import { ProceduralFoodFactory } from '@/components/3d/ProceduralFoodFactory'
import type { CategoryId, CategoryTheme, CountryWorld } from '@/types/menu'

export class ThreeSceneManager {
  private container: HTMLElement
  private scene: THREE.Scene
  private camera: THREE.PerspectiveCamera
  private renderer: THREE.WebGLRenderer
  private currentFoodMesh: THREE.Group | null = null
  private particlesMesh: THREE.Points | null = null
  private ambientLight: THREE.AmbientLight
  private dirLight: THREE.DirectionalLight
  private spotLight: THREE.SpotLight
  private rimLight: THREE.PointLight
  private floor: THREE.Mesh
  private reqId: number | null = null
  private isDestroyed = false

  // Interaction & inertia
  public isUserInteracting = false
  private targetRotationY = 0
  private currentRotationY = 0
  private previousMouseX = 0
  private autoRotateSpeed = 0.005

  constructor(container: HTMLElement) {
    this.container = container

    // Scene
    this.scene = new THREE.Scene()
    this.scene.background = new THREE.Color(0x0c0a09)
    this.scene.fog = new THREE.FogExp2(0x0c0a09, 0.12)

    // Camera
    const width = container.clientWidth || window.innerWidth
    const height = container.clientHeight || window.innerHeight
    this.camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 50)
    this.camera.position.set(0, 2.6, 4.2)
    this.camera.lookAt(0, 0.4, 0)

    // Renderer
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    })
    this.renderer.setSize(width, height)
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping
    this.renderer.toneMappingExposure = 1.15

    this.container.appendChild(this.renderer.domElement)

    // Floor / Pedestal Table
    const floorGeo = new THREE.CylinderGeometry(2.4, 2.6, 0.2, 48)
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x1c1917,
      roughness: 0.8,
      metalness: 0.2
    })
    this.floor = new THREE.Mesh(floorGeo, floorMat)
    this.floor.position.y = -0.15
    this.floor.receiveShadow = true
    this.scene.add(this.floor)

    // Lighting setup
    this.ambientLight = new THREE.AmbientLight(0xffffff, 0.8)
    this.scene.add(this.ambientLight)

    this.dirLight = new THREE.DirectionalLight(0xffeedd, 1.8)
    this.dirLight.position.set(3, 5, 4)
    this.dirLight.castShadow = true
    this.dirLight.shadow.mapSize.width = 1024
    this.dirLight.shadow.mapSize.height = 1024
    this.dirLight.shadow.camera.near = 0.5
    this.dirLight.shadow.camera.far = 15
    this.dirLight.shadow.bias = -0.001
    this.scene.add(this.dirLight)

    this.spotLight = new THREE.SpotLight(0xf59e0b, 2.5, 10, Math.PI / 4, 0.4, 1)
    this.spotLight.position.set(-2, 4, 2)
    this.spotLight.castShadow = true
    this.scene.add(this.spotLight)

    this.rimLight = new THREE.PointLight(0xf97316, 1.5, 8)
    this.rimLight.position.set(0, 1.5, -2.5)
    this.scene.add(this.rimLight)

    // Events
    this.bindEvents()
    this.createAtmosphereParticles('embers', '#f97316')
    this.animate()
  }

  public setCountryTheme(country: CountryWorld, variant = 'default') {
    // 1. Transition Lights and Background
    const targetBg = new THREE.Color(country.bgColorStart)
    const targetAccent = new THREE.Color(country.accentColor)
    const targetAmbient = new THREE.Color(country.ambientColor)

    gsap.to(this.scene.background as THREE.Color, {
      r: targetBg.r,
      g: targetBg.g,
      b: targetBg.b,
      duration: 0.8,
      ease: 'power2.out'
    })

    if (this.scene.fog) {
      gsap.to(this.scene.fog.color, {
        r: targetBg.r,
        g: targetBg.g,
        b: targetBg.b,
        duration: 0.8
      })
    }

    gsap.to(this.spotLight.color, {
      r: targetAccent.r,
      g: targetAccent.g,
      b: targetAccent.b,
      duration: 0.6
    })

    gsap.to(this.rimLight.color, {
      r: targetAccent.r,
      g: targetAccent.g,
      b: targetAccent.b,
      duration: 0.6
    })

    gsap.to(this.ambientLight.color, {
      r: targetAmbient.r,
      g: targetAmbient.g,
      b: targetAmbient.b,
      duration: 0.6
    })

    // 2. Transition Food/Landmark Mesh
    if (this.currentFoodMesh) {
      const oldMesh = this.currentFoodMesh
      gsap.to(oldMesh.scale, {
        x: 0.001,
        y: 0.001,
        z: 0.001,
        duration: 0.35,
        ease: 'back.in(1.5)',
        onComplete: () => {
          this.scene.remove(oldMesh)
        }
      })
    }

    // Spawn new Country 3D world
    const newMesh = ProceduralFoodFactory.createCountryWorld(country.id, variant)
    newMesh.scale.set(0.001, 0.001, 0.001)
    newMesh.position.set(0, 0, 0)
    newMesh.rotation.y = this.currentRotationY

    this.scene.add(newMesh)
    this.currentFoodMesh = newMesh

    gsap.to(newMesh.scale, {
      x: 1,
      y: 1,
      z: 1,
      duration: 0.6,
      delay: 0.2,
      ease: 'back.out(1.4)'
    })

    // Atmosphere particles
    this.createAtmosphereParticles('golden-dust', country.accentColor)
  }

  public setCategoryTheme(theme: CategoryTheme, variant = 'default') {
    // 1. Transition Lights and Background
    const targetBg = new THREE.Color(theme.backgroundGradient?.start || '#1c1917')
    const targetAccent = new THREE.Color(theme.accentColor || '#f59e0b')
    const targetAmbient = new THREE.Color(theme.ambientColor || '#78350f')

    gsap.to(this.scene.background as THREE.Color, {
      r: targetBg.r,
      g: targetBg.g,
      b: targetBg.b,
      duration: 0.8,
      ease: 'power2.out'
    })

    if (this.scene.fog) {
      gsap.to(this.scene.fog.color, {
        r: targetBg.r,
        g: targetBg.g,
        b: targetBg.b,
        duration: 0.8
      })
    }

    gsap.to(this.spotLight.color, {
      r: targetAccent.r,
      g: targetAccent.g,
      b: targetAccent.b,
      duration: 0.6
    })

    gsap.to(this.rimLight.color, {
      r: targetAccent.r,
      g: targetAccent.g,
      b: targetAccent.b,
      duration: 0.6
    })

    gsap.to(this.ambientLight.color, {
      r: targetAmbient.r,
      g: targetAmbient.g,
      b: targetAmbient.b,
      duration: 0.6
    })

    // 2. Transition Food Mesh
    if (this.currentFoodMesh) {
      const oldMesh = this.currentFoodMesh
      gsap.to(oldMesh.scale, {
        x: 0.001,
        y: 0.001,
        z: 0.001,
        duration: 0.35,
        ease: 'back.in(1.5)',
        onComplete: () => {
          this.scene.remove(oldMesh)
        }
      })
    }

    // Spawn new food model
    const newMesh = ProceduralFoodFactory.createFoodModel(theme.id, variant)
    newMesh.scale.set(0.001, 0.001, 0.001)
    newMesh.position.set(0, 0, 0)
    newMesh.rotation.y = this.currentRotationY

    this.scene.add(newMesh)
    this.currentFoodMesh = newMesh

    gsap.to(newMesh.scale, {
      x: 1,
      y: 1,
      z: 1,
      duration: 0.6,
      delay: 0.2,
      ease: 'back.out(1.4)'
    })

    // 3. Update Atmosphere Particles
    this.createAtmosphereParticles(theme.particlesType || 'golden-dust', theme.accentColor || '#f59e0b')

    // 4. Subtle camera wobble / dynamic transition
    gsap.to(this.camera.position, {
      y: 2.6 + (Math.random() * 0.2 - 0.1),
      duration: 0.7,
      ease: 'power2.out'
    })
  }

  public zoomToProduct(isZoomed: boolean) {
    if (isZoomed) {
      gsap.to(this.camera.position, {
        x: 0,
        y: 1.8,
        z: 2.9,
        duration: 0.8,
        ease: 'power3.out'
      })
      gsap.to(this.camera, {
        fov: 38,
        duration: 0.8,
        ease: 'power3.out',
        onUpdate: () => this.camera.updateProjectionMatrix()
      })
    } else {
      gsap.to(this.camera.position, {
        x: 0,
        y: 2.6,
        z: 4.2,
        duration: 0.8,
        ease: 'power3.out'
      })
      gsap.to(this.camera, {
        fov: 45,
        duration: 0.8,
        ease: 'power3.out',
        onUpdate: () => this.camera.updateProjectionMatrix()
      })
    }
  }

  private createAtmosphereParticles(type: string, colorHex: string) {
    if (this.particlesMesh) {
      this.scene.remove(this.particlesMesh)
      this.particlesMesh.geometry.dispose()
    }

    const count = 75
    const positions = new Float32Array(count * 3)
    const scales = new Float32Array(count)

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 6
      positions[i * 3 + 1] = Math.random() * 4
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6
      scales[i] = Math.random() * 0.8 + 0.2
    }

    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geo.setAttribute('scale', new THREE.BufferAttribute(scales, 1))

    const mat = new THREE.PointsMaterial({
      color: new THREE.Color(colorHex),
      size: 0.08,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending
    })

    this.particlesMesh = new THREE.Points(geo, mat)
    this.scene.add(this.particlesMesh)
  }

  private bindEvents() {
    let touchStartX = 0
    let isDragging = false

    const onPointerDown = (e: MouseEvent | TouchEvent) => {
      isDragging = true
      this.isUserInteracting = true
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX
      touchStartX = clientX
      this.previousMouseX = clientX
    }

    const onPointerMove = (e: MouseEvent | TouchEvent) => {
      if (!isDragging) return
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX
      const deltaX = clientX - this.previousMouseX
      this.previousMouseX = clientX

      this.targetRotationY += deltaX * 0.008
    }

    const onPointerUp = () => {
      isDragging = false
      setTimeout(() => {
        this.isUserInteracting = false
      }, 1000)
    }

    this.container.addEventListener('mousedown', onPointerDown)
    window.addEventListener('mousemove', onPointerMove)
    window.addEventListener('mouseup', onPointerUp)

    this.container.addEventListener('touchstart', onPointerDown, { passive: true })
    window.addEventListener('touchmove', onPointerMove, { passive: true })
    window.addEventListener('touchend', onPointerUp, { passive: true })

    window.addEventListener('resize', this.onResize)
  }

  public onResize = () => {
    if (!this.container || this.isDestroyed) return
    const width = this.container.clientWidth || window.innerWidth
    const height = this.container.clientHeight || window.innerHeight

    this.camera.aspect = width / height
    this.camera.updateProjectionMatrix()
    this.renderer.setSize(width, height)
  }

  private animate = () => {
    if (this.isDestroyed) return
    this.reqId = requestAnimationFrame(this.animate)

    // Smooth inertia interpolation
    this.currentRotationY += (this.targetRotationY - this.currentRotationY) * 0.08

    if (!this.isUserInteracting) {
      this.targetRotationY += this.autoRotateSpeed
    }

    if (this.currentFoodMesh) {
      this.currentFoodMesh.rotation.y = this.currentRotationY
      // Subtle hovering breathing
      this.currentFoodMesh.position.y = Math.sin(Date.now() * 0.002) * 0.03
    }

    // Particles slow upward drift
    if (this.particlesMesh) {
      const posAttr = this.particlesMesh.geometry.attributes.position as THREE.BufferAttribute
      for (let i = 0; i < posAttr.count; i++) {
        let y = posAttr.getY(i) + 0.005
        if (y > 4) y = 0
        posAttr.setY(i, y)
      }
      posAttr.needsUpdate = true
      this.particlesMesh.rotation.y += 0.001
    }

    this.renderer.render(this.scene, this.camera)
  }

  public destroy() {
    this.isDestroyed = true
    if (this.reqId) cancelAnimationFrame(this.reqId)
    window.removeEventListener('resize', this.onResize)
    if (this.renderer.domElement.parentElement) {
      this.renderer.domElement.parentElement.removeChild(this.renderer.domElement)
    }
    this.renderer.dispose()
  }
}
