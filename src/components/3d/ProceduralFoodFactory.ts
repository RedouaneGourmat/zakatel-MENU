import * as THREE from 'three'
import type { CategoryId, CountryId } from '@/types/menu'

export class ProceduralFoodFactory {
  /**
   * Creates an entire thematic 3D world (Landmark + Food + Atmosphere) based on Country or Category.
   */
  static createCountryWorld(countryId: CountryId, variant = 'default'): THREE.Group {
    switch (countryId) {
      case 'maroc':
        return this.createMoroccanRiadWorld('specials', variant)
      case 'france':
        return this.createFrenchParisWorld(variant)
      case 'italie':
        return this.createItalianTrattoriaWorld(variant)
      case 'usa':
        return this.createAmericanDinerWorld(variant)
      case 'mexique':
        return this.createMexicanFiestaWorld(variant)
      case 'belgique':
        return this.createBelgianWaffleWorld(variant)
      case 'canada':
        return this.createCanadianPoutineWorld(variant)
      case 'oasis':
        return this.createTropicalOasisWorld('mojitos', variant)
      default:
        return this.createMoroccanRiadWorld('specials', variant)
    }
  }

  static createFoodModel(categoryId: CategoryId, variant = 'default'): THREE.Group {
    const group = new THREE.Group()
    group.name = `world-${categoryId}-${variant}`

    switch (categoryId) {
      case 'crepes':
        return this.createFrenchParisWorld(variant)
      case 'pizza':
        return this.createItalianTrattoriaWorld(variant)
      case 'pates':
        return this.createItalianPastaWorld(variant)
      case 'hamburger':
        return this.createAmericanDinerWorld(variant)
      case 'tacos':
        return this.createMexicanFiestaWorld(variant)
      case 'specials':
      case 'boissons-chaudes':
      case 'supplements':
        return this.createMoroccanRiadWorld(categoryId, variant)
      case 'gaufres':
        return this.createBelgianWaffleWorld(variant)
      case 'jus':
      case 'smoothies':
      case 'mojitos':
        return this.createTropicalOasisWorld(categoryId, variant)
      case 'poutine':
        return this.createCanadianPoutineWorld(variant)
      case 'gratins':
        return this.createGratinWorld(variant)
      case 'salades':
        return this.createSaladWorld(variant)
      case 'plats':
        return this.createSteakhouseWorld(variant)
      case 'desserts':
        return this.createDessertWorld(variant)
      default:
        return this.createItalianTrattoriaWorld(variant)
    }
  }

  // ==========================================================
  // 🇫🇷 1. FRENCH PARIS & CRÊPERIE WORLD (TOUR EIFFEL + CRÊPE)
  // ==========================================================
  static createFrenchParisWorld(variant: string): THREE.Group {
    const group = new THREE.Group()

    // 🗼 3D Tour Eiffel (Eiffel Tower) in the background
    const eiffelGroup = new THREE.Group()
    eiffelGroup.position.set(0, 0.4, -1.8)
    eiffelGroup.scale.set(0.65, 0.65, 0.65)

    const ironMat = new THREE.MeshStandardMaterial({
      color: 0xc4a482, // Metallic French bronze
      metalness: 0.85,
      roughness: 0.3
    })

    const goldGlowMat = new THREE.MeshBasicMaterial({
      color: 0xffd700
    })

    // Eiffel Base Legs (4 arch pillars)
    const legGeo = new THREE.CylinderGeometry(0.08, 0.16, 1.8, 8)
    const legPositions = [
      { x: -0.7, z: -0.7, rotZ: 0.25, rotX: -0.25 },
      { x: 0.7, z: -0.7, rotZ: -0.25, rotX: -0.25 },
      { x: -0.7, z: 0.7, rotZ: 0.25, rotX: 0.25 },
      { x: 0.7, z: 0.7, rotZ: -0.25, rotX: 0.25 }
    ]

    legPositions.forEach(p => {
      const leg = new THREE.Mesh(legGeo, ironMat)
      leg.position.set(p.x, 0.8, p.z)
      leg.rotation.set(p.rotX, 0, p.rotZ)
      eiffelGroup.add(leg)
    })

    // 1st Floor Platform
    const plat1 = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.1, 1.2), ironMat)
    plat1.position.y = 1.6
    eiffelGroup.add(plat1)

    // Lower Arch
    const arch = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.05, 8, 24, Math.PI), ironMat)
    arch.position.set(0, 0.8, 0)
    eiffelGroup.add(arch)

    // 2nd Tier Pillars
    const tier2Geo = new THREE.CylinderGeometry(0.06, 0.1, 1.4, 8)
    const tier2Pos = [
      { x: -0.35, z: -0.35, rotZ: 0.15, rotX: -0.15 },
      { x: 0.35, z: -0.35, rotZ: -0.15, rotX: -0.15 },
      { x: -0.35, z: 0.35, rotZ: 0.15, rotX: 0.15 },
      { x: 0.35, z: 0.35, rotZ: -0.15, rotX: 0.15 }
    ]
    tier2Pos.forEach(p => {
      const p2 = new THREE.Mesh(tier2Geo, ironMat)
      p2.position.set(p.x, 2.3, p.z)
      p2.rotation.set(p.rotX, 0, p.rotZ)
      eiffelGroup.add(p2)
    })

    // 2nd Floor Platform
    const plat2 = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.08, 0.7), ironMat)
    plat2.position.y = 3.0
    eiffelGroup.add(plat2)

    // Spire (Top Dome & Beacon)
    const spire = new THREE.Mesh(new THREE.ConeGeometry(0.25, 2.2, 8), ironMat)
    spire.position.y = 4.1
    eiffelGroup.add(spire)

    // Beacon Light at tip
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 12), goldGlowMat)
    beacon.position.y = 5.25
    eiffelGroup.add(beacon)

    group.add(eiffelGroup)

    // 🥞 Foreground Parisian Bistro Crêpe Platter
    const plateMat = new THREE.MeshStandardMaterial({ color: 0xfdfbf7, roughness: 0.2 })
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.1, 0.08, 48), plateMat)
    plate.position.set(0, 0.04, 0.3)
    plate.receiveShadow = true
    plate.castShadow = true
    group.add(plate)

    // Folded Golden Crêpe Triangle
    const crepeMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.65 })
    const crepe = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, 0.06, 3), crepeMat)
    crepe.position.set(0, 0.11, 0.3)
    crepe.rotation.y = Math.PI / 6
    crepe.castShadow = true
    group.add(crepe)

    // Nutella Chocolate Swirls
    const chocoMat = new THREE.MeshStandardMaterial({ color: 0x3d1d07, roughness: 0.25 })
    const swirl = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.04, 12, 36), chocoMat)
    swirl.rotation.x = Math.PI / 2
    swirl.position.set(0, 0.16, 0.3)
    group.add(swirl)

    // Strawberry slices & sugar sparkles
    const berryMat = new THREE.MeshStandardMaterial({ color: 0xe11d48, roughness: 0.3 })
    const berry1 = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.22, 16), berryMat)
    berry1.position.set(0.45, 0.2, 0.6)
    berry1.rotation.x = Math.PI / 4
    group.add(berry1)

    const berry2 = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.2, 16), berryMat)
    berry2.position.set(-0.35, 0.18, 0.5)
    berry2.rotation.z = -Math.PI / 4
    group.add(berry2)

    return group
  }

  // ==========================================================
  // 🇮🇹 2. ITALIAN PIZZA WORLD (COLOSSEUM ARCHES & PIZZA PEEL)
  // ==========================================================
  static createItalianTrattoriaWorld(variant: string): THREE.Group {
    const group = new THREE.Group()

    // 🏛️ Roman Colosseum Arches in background
    const romanArchGroup = new THREE.Group()
    romanArchGroup.position.set(0, 0.6, -1.9)
    romanArchGroup.scale.set(0.8, 0.8, 0.8)

    const stoneMat = new THREE.MeshStandardMaterial({
      color: 0xd4a373, // Warm Roman travertine stone
      roughness: 0.85
    })

    for (let i = -2; i <= 2; i++) {
      // Column
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 2.2, 16), stoneMat)
      col.position.set(i * 1.1, 1.1, 0)
      romanArchGroup.add(col)

      // Arch atop
      if (i < 2) {
        const topArch = new THREE.Mesh(
          new THREE.TorusGeometry(0.55, 0.1, 12, 24, Math.PI),
          stoneMat
        )
        topArch.position.set(i * 1.1 + 0.55, 2.2, 0)
        romanArchGroup.add(topArch)
      }
    }

    const cornice = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.18, 0.4), stoneMat)
    cornice.position.set(0, 2.8, 0)
    romanArchGroup.add(cornice)
    group.add(romanArchGroup)

    // 🍕 Foreground Wood Pizza Peel & Fresh Pizza
    const boardMat = new THREE.MeshStandardMaterial({ color: 0x3d2314, roughness: 0.85 })
    const boardPlate = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.45, 0.06, 48), boardMat)
    boardPlate.position.set(0, 0, 0.2)
    boardPlate.receiveShadow = true
    group.add(boardPlate)

    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.05, 0.9), boardMat)
    handle.position.set(0, 0, 1.9)
    group.add(handle)

    // Pizza Crust & Dough
    const crustMat = new THREE.MeshStandardMaterial({ color: 0xd9822b, roughness: 0.75 })
    const crust = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.14, 24, 64), crustMat)
    crust.rotation.x = Math.PI / 2
    crust.position.set(0, 0.07, 0.2)
    crust.castShadow = true
    group.add(crust)

    const sauceMat = new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.35 })
    const sauceBed = new THREE.Mesh(new THREE.CylinderGeometry(1.08, 1.08, 0.03, 48), sauceMat)
    sauceBed.position.set(0, 0.05, 0.2)
    group.add(sauceBed)

    // Mozzarella Patches
    const cheeseMat = new THREE.MeshStandardMaterial({ color: 0xfef08a, roughness: 0.45 })
    for (let i = 0; i < 12; i++) {
      const radius = 0.16 + Math.random() * 0.18
      const angle = (i / 12) * Math.PI * 2 + Math.random() * 0.3
      const dist = 0.2 + Math.random() * 0.6
      const patch = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius * 1.1, 0.025, 24), cheeseMat)
      patch.position.set(Math.cos(angle) * dist, 0.07, Math.sin(angle) * dist + 0.2)
      group.add(patch)
    }

    // Basil Leaves
    const basilMat = new THREE.MeshStandardMaterial({ color: 0x15803d, side: THREE.DoubleSide })
    const basilPositions = [
      { x: 0.2, z: 0.4 }, { x: -0.3, z: 0.1 }, { x: 0.4, z: 0.0 }, { x: -0.1, z: 0.6 }
    ]
    basilPositions.forEach(p => {
      const leaf = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.12), basilMat)
      leaf.position.set(p.x, 0.1, p.z)
      leaf.rotation.x = Math.PI / 2 + 0.2
      group.add(leaf)
    })

    return group
  }

  // ==========================================================
  // 🇮🇹 3. ITALIAN PASTA TRATTORIA WORLD
  // ==========================================================
  static createItalianPastaWorld(variant: string): THREE.Group {
    const group = this.createItalianTrattoriaWorld('trattoria')

    // Replace center with Porcelain Pasta Bowl & Fork with wrapped pasta
    const bowlMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.15 })
    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 0.7, 0.55, 36), bowlMat)
    bowl.position.set(0, 0.28, 0.2)
    group.add(bowl)

    // Tagliatelle Mound
    const pastaMat = new THREE.MeshStandardMaterial({ color: 0xfde047, roughness: 0.5 })
    const pasta = new THREE.Mesh(new THREE.SphereGeometry(0.95, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2), pastaMat)
    pasta.scale.set(1, 0.45, 1)
    pasta.position.set(0, 0.25, 0.2)
    group.add(pasta)

    return group
  }

  // ==========================================================
  // 🇺🇸 4. AMERICAN DINER WORLD (NEON SIGNS + GOURMET BURGER)
  // ==========================================================
  static createAmericanDinerWorld(variant: string): THREE.Group {
    const group = new THREE.Group()

    // 💡 Diner Glowing Neon Sign in background
    const neonGroup = new THREE.Group()
    neonGroup.position.set(0, 1.8, -1.8)

    const signBoard = new THREE.Mesh(
      new THREE.BoxGeometry(3.2, 1.1, 0.1),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.6 })
    )
    neonGroup.add(signBoard)

    const neonRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.2, 0.05, 16, 32),
      new THREE.MeshBasicMaterial({ color: 0xef4444 }) // Glowing Red Neon
    )
    neonRing.position.z = 0.06
    neonGroup.add(neonRing)

    const innerNeon = new THREE.Mesh(
      new THREE.BoxGeometry(2.6, 0.6, 0.04),
      new THREE.MeshBasicMaterial({ color: 0xf59e0b }) // Glowing Yellow Neon
    )
    innerNeon.position.z = 0.08
    neonGroup.add(innerNeon)
    group.add(neonGroup)

    // 🍔 Gourmet Tower Burger
    const bunMat = new THREE.MeshStandardMaterial({ color: 0xc87d32, roughness: 0.6 })
    const pattyMat = new THREE.MeshStandardMaterial({ color: 0x3f1d0b, roughness: 0.9 })
    const cheeseMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.4 })
    const lettuceMat = new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.5, side: THREE.DoubleSide })

    const bottomBun = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.75, 0.35, 36), bunMat)
    bottomBun.position.set(0, 0.175, 0.2)
    group.add(bottomBun)

    const patty1 = new THREE.Mesh(new THREE.CylinderGeometry(0.88, 0.88, 0.26, 36), pattyMat)
    patty1.position.set(0, 0.45, 0.2)
    group.add(patty1)

    const cheese = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.06, 1.2), cheeseMat)
    cheese.rotation.y = Math.PI / 4
    cheese.position.set(0, 0.6, 0.2)
    group.add(cheese)

    const patty2 = new THREE.Mesh(new THREE.CylinderGeometry(0.88, 0.88, 0.24, 36), pattyMat)
    patty2.position.set(0, 0.78, 0.2)
    group.add(patty2)

    // Lettuce ruffle
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2
      const lettuce = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.03, 0.45), lettuceMat)
      lettuce.position.set(Math.cos(angle) * 0.7, 0.92, Math.sin(angle) * 0.7 + 0.2)
      group.add(lettuce)
    }

    const topBun = new THREE.Mesh(new THREE.SphereGeometry(0.88, 36, 24, 0, Math.PI * 2, 0, Math.PI / 2), bunMat)
    topBun.position.set(0, 0.96, 0.2)
    topBun.scale.set(1, 0.65, 1)
    group.add(topBun)

    return group
  }

  // ==========================================================
  // 🇲🇦 5. MOROCCAN RIAD WORLD (BARAD ATAY, LANTERNS & ZELLIGE)
  // ==========================================================
  static createMoroccanRiadWorld(categoryId: string, variant: string): THREE.Group {
    const group = new THREE.Group()

    // 🏮 Traditional Moroccan Brass Lantern (Fanoos) in background
    const lanternGroup = new THREE.Group()
    lanternGroup.position.set(-0.8, 1.4, -1.4)
    lanternGroup.scale.set(0.7, 0.7, 0.7)

    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37, // Moroccan gold brass
      metalness: 0.92,
      roughness: 0.25
    })

    const lanternBody = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.55, 1.2, 8), brassMat)
    lanternGroup.add(lanternBody)

    const lanternCap = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.8, 8), brassMat)
    lanternCap.position.y = 0.95
    lanternGroup.add(lanternCap)

    const lanternRing = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.03, 12, 24), brassMat)
    lanternRing.position.y = 1.4
    lanternGroup.add(lanternRing)

    group.add(lanternGroup)

    // 🫖 Authentic Silver Barad Atay (Teapot) & Glasses
    const silverMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.95, roughness: 0.1 })
    const tray = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.45, 0.06, 48), silverMat)
    tray.position.set(0, 0.03, 0.2)
    group.add(tray)

    const potBody = new THREE.Mesh(new THREE.SphereGeometry(0.55, 32, 24), silverMat)
    potBody.scale.set(1, 0.8, 1)
    potBody.position.set(-0.35, 0.5, 0.2)
    group.add(potBody)

    const potLid = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.35, 24), silverMat)
    potLid.position.set(-0.35, 0.98, 0.2)
    group.add(potLid)

    const spout = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.05, 12, 24, Math.PI / 1.5), silverMat)
    spout.position.set(0.05, 0.65, 0.2)
    spout.rotation.z = -Math.PI / 3
    group.add(spout)

    // Moroccan Tea Glass (Kass Atay) with mint
    const glassMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, transmission: 0.9, roughness: 0.1, transparent: true })
    const teaGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.18, 0.6, 24), glassMat)
    teaGlass.position.set(0.55, 0.34, 0.4)
    group.add(teaGlass)

    const teaLiquid = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.17, 0.5, 24), new THREE.MeshStandardMaterial({ color: 0xb45309, transparent: true, opacity: 0.85 }))
    teaLiquid.position.set(0.55, 0.3, 0.4)
    group.add(teaLiquid)

    const mint = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.3, 0.06), new THREE.MeshStandardMaterial({ color: 0x15803d }))
    mint.position.set(0.55, 0.5, 0.4)
    mint.rotation.z = 0.2
    group.add(mint)

    // 🏺 Authentic Moroccan Terracotta Tagine (Marrakech Table)
    const tagineGroup = new THREE.Group()
    tagineGroup.position.set(0.2, 0.05, -0.4)
    tagineGroup.scale.set(0.85, 0.85, 0.85)

    const terracottaMat = new THREE.MeshStandardMaterial({
      color: 0xc25e3e, // Warm Marrakech Terracotta
      roughness: 0.85,
      metalness: 0.05
    })

    const tagineBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.85, 0.65, 0.22, 32),
      terracottaMat
    )
    tagineBase.position.y = 0.11
    tagineBase.receiveShadow = true
    tagineGroup.add(tagineBase)

    // Conical Lid
    const tagineLid = new THREE.Mesh(
      new THREE.ConeGeometry(0.82, 0.85, 32),
      terracottaMat
    )
    tagineLid.position.y = 0.64
    tagineLid.castShadow = true
    tagineGroup.add(tagineLid)

    // Top knob
    const knob = new THREE.Mesh(
      new THREE.SphereGeometry(0.1, 16, 16),
      terracottaMat
    )
    knob.position.y = 1.1
    tagineGroup.add(knob)

    group.add(tagineGroup)

    return group
  }

  // ==========================================================
  // 🇲🇽 6. MEXICAN FIESTA WORLD (TACOS & SPICY LANTERNS)
  // ==========================================================
  static createMexicanFiestaWorld(variant: string): THREE.Group {
    const group = new THREE.Group()

    const tortillaMat = new THREE.MeshStandardMaterial({ color: 0xdeb887, roughness: 0.8 })
    const tacoBody = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.5, 0.9), tortillaMat)
    tacoBody.position.set(0, 0.28, 0.2)
    group.add(tacoBody)

    // Grill marks
    const grillMat = new THREE.MeshStandardMaterial({ color: 0x5c2b0c, roughness: 0.9 })
    for (let i = -3; i <= 3; i++) {
      const mark = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.01, 0.95), grillMat)
      mark.position.set(i * 0.22, 0.535, 0.2)
      mark.rotation.y = 0.25
      group.add(mark)
    }

    // Foil wrap
    const foilMat = new THREE.MeshStandardMaterial({ color: 0xeeeeee, roughness: 0.3, metalness: 0.85 })
    const foil = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.54, 0.94), foilMat)
    foil.position.set(0.48, 0.28, 0.2)
    group.add(foil)

    return group
  }

  // ==========================================================
  // 🌴 7. TROPICAL OASIS WORLD (JUS, MOJITOS & SMOOTHIES)
  // ==========================================================
  static createTropicalOasisWorld(type: string, variant: string): THREE.Group {
    const group = new THREE.Group()

    const glassMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, transmission: 0.92, transparent: true, roughness: 0.05 })
    const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.5, 1.6, 32, 1, true), glassMat)
    glass.position.set(0, 0.8, 0.2)
    group.add(glass)

    let liquidColor = 0xf97316
    if (type === 'mojitos') liquidColor = 0x06b6d4
    else if (type === 'smoothies') liquidColor = 0xf43f5e

    const liquid = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.48, 1.4, 32), new THREE.MeshStandardMaterial({ color: liquidColor, transparent: true, opacity: 0.88 }))
    liquid.position.set(0, 0.72, 0.2)
    group.add(liquid)

    // Lime wheel
    const lime = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.04, 24), new THREE.MeshStandardMaterial({ color: 0x84cc16 }))
    lime.position.set(0.6, 1.6, 0.2)
    lime.rotation.z = Math.PI / 3
    group.add(lime)

    // Straw
    const straw = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 2.1, 16), new THREE.MeshStandardMaterial({ color: 0x1e293b }))
    straw.position.set(0.2, 1.1, 0.3)
    straw.rotation.z = -0.2
    group.add(straw)

    return group
  }

  // ==========================================================
  // 🇧🇪 8. BELGIAN WAFFLE WORLD
  // ==========================================================
  static createBelgianWaffleWorld(variant: string): THREE.Group {
    const group = new THREE.Group()

    const plateMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.2 })
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.0, 0.08, 48), plateMat)
    plate.position.set(0, 0.04, 0.2)
    group.add(plate)

    const waffleMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.65 })
    const waffle = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.18, 1.1), waffleMat)
    waffle.position.set(0, 0.16, 0.2)
    group.add(waffle)

    // Chocolate Drizzle
    const chocoMat = new THREE.MeshStandardMaterial({ color: 0x3b1d0a, roughness: 0.25 })
    for (let i = -3; i <= 3; i++) {
      const drizzle = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.04, 0.06), chocoMat)
      drizzle.position.set(0, 0.27, i * 0.14 + 0.2)
      group.add(drizzle)
    }

    return group
  }

  // ==========================================================
  // 🇨🇦 9. CANADIAN POUTINE WORLD
  // ==========================================================
  static createCanadianPoutineWorld(variant: string): THREE.Group {
    const group = new THREE.Group()

    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 0.7, 0.55, 36), new THREE.MeshStandardMaterial({ color: 0x1e293b }))
    bowl.position.set(0, 0.28, 0.2)
    group.add(bowl)

    const friesMound = new THREE.Mesh(new THREE.SphereGeometry(0.95, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xf59e0b }))
    friesMound.scale.set(1, 0.45, 1)
    friesMound.position.set(0, 0.25, 0.2)
    group.add(friesMound)

    return group
  }

  // ==========================================================
  // 🍲 10. GRATIN WORLD
  // ==========================================================
  static createGratinWorld(variant: string): THREE.Group {
    const group = new THREE.Group()
    const dish = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.5, 1.1), new THREE.MeshStandardMaterial({ color: 0xe2e8f0 }))
    dish.position.set(0, 0.25, 0.2)
    group.add(dish)

    const crust = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.08, 0.98), new THREE.MeshStandardMaterial({ color: 0xd97706 }))
    crust.position.set(0, 0.48, 0.2)
    group.add(crust)
    return group
  }

  // ==========================================================
  // 🥗 11. SALAD WORLD
  // ==========================================================
  static createSaladWorld(variant: string): THREE.Group {
    const group = new THREE.Group()
    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 0.6, 0.6, 32), new THREE.MeshStandardMaterial({ color: 0x334155 }))
    bowl.position.set(0, 0.3, 0.2)
    group.add(bowl)

    for (let i = 0; i < 14; i++) {
      const leaf = new THREE.Mesh(new THREE.DodecahedronGeometry(0.18), new THREE.MeshStandardMaterial({ color: 0x22c55e }))
      leaf.position.set((Math.random() - 0.5) * 1.2, 0.45 + Math.random() * 0.2, (Math.random() - 0.5) * 1.2 + 0.2)
      group.add(leaf)
    }
    return group
  }

  // ==========================================================
  // 🔥 12. STEAKHOUSE GRILL WORLD
  // ==========================================================
  static createSteakhouseWorld(variant: string): THREE.Group {
    const group = new THREE.Group()
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.3, 0.08, 36), new THREE.MeshStandardMaterial({ color: 0x18181b }))
    plate.position.set(0, 0.04, 0.2)
    group.add(plate)

    const meat = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.2, 0.7), new THREE.MeshStandardMaterial({ color: 0x450a0a }))
    meat.position.set(-0.2, 0.15, 0.2)
    group.add(meat)
    return group
  }

  // ==========================================================
  // 🍮 13. DESSERT WORLD
  // ==========================================================
  static createDessertWorld(variant: string): THREE.Group {
    const group = new THREE.Group()
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.1, 0.08, 36), new THREE.MeshStandardMaterial({ color: 0xf8fafc }))
    plate.position.set(0, 0.04, 0.2)
    group.add(plate)

    const flan = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.85, 0.5, 32), new THREE.MeshStandardMaterial({ color: 0xfef08a }))
    flan.position.set(0, 0.29, 0.2)
    group.add(flan)

    const caramel = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.66, 0.06, 32), new THREE.MeshStandardMaterial({ color: 0xb45309 }))
    caramel.position.set(0, 0.54, 0.2)
    group.add(caramel)
    return group
  }
}
