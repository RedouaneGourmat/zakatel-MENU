import gsap from 'gsap'

export function useFlyToCart() {
  function animateFlyToCart(
    source: HTMLElement | MouseEvent,
    imageSrc?: string,
    onComplete?: () => void
  ) {
    if (typeof window === 'undefined') return

    // Target cart button in top navigation
    const cartBtn = document.getElementById('header-cart-button')
    if (!cartBtn) {
      onComplete?.()
      return
    }

    const targetRect = cartBtn.getBoundingClientRect()
    let startX = 0
    let startY = 0

    if (source instanceof MouseEvent) {
      startX = source.clientX - 28
      startY = source.clientY - 28
    } else if (source instanceof HTMLElement) {
      const rect = source.getBoundingClientRect()
      startX = rect.left + rect.width / 2 - 28
      startY = rect.top + rect.height / 2 - 28
    }

    // Create flyer badge
    const flyer = document.createElement('div')
    flyer.style.position = 'fixed'
    flyer.style.left = `${startX}px`
    flyer.style.top = `${startY}px`
    flyer.style.width = '56px'
    flyer.style.height = '56px'
    flyer.style.borderRadius = '9999px'
    flyer.style.overflow = 'hidden'
    flyer.style.zIndex = '99999'
    flyer.style.pointerEvents = 'none'
    flyer.style.boxShadow = '0 12px 30px rgba(190, 18, 60, 0.4), 0 0 0 3px #be123c'
    flyer.style.backgroundColor = '#ffffff'
    flyer.style.transformOrigin = 'center center'

    if (imageSrc) {
      const img = document.createElement('img')
      img.src = imageSrc
      img.style.width = '100%'
      img.style.height = '100%'
      img.style.objectFit = 'cover'
      flyer.appendChild(img)
    } else {
      flyer.innerHTML = `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:24px;background:#ffe4e6;">🍽️</div>`
    }

    document.body.appendChild(flyer)

    const endX = targetRect.left + targetRect.width / 2 - 28
    const endY = targetRect.top + targetRect.height / 2 - 28

    const tl = gsap.timeline({
      onComplete: () => {
        flyer.remove()

        // Cart button landing bump reaction
        gsap.timeline()
          .to(cartBtn, {
            scale: 1.3,
            duration: 0.12,
            ease: 'back.out(2)'
          })
          .to(cartBtn, {
            scale: 1,
            duration: 0.15,
            ease: 'power2.out',
            onComplete: () => {
              onComplete?.()
            }
          })
      }
    })

    // Step 1: Pop up slightly
    tl.to(flyer, {
      scale: 1.25,
      y: -15,
      duration: 0.15,
      ease: 'power1.out'
    })
    // Step 2: Swoop into cart icon, shrinking and spinning
    .to(flyer, {
      x: endX - startX,
      y: endY - startY,
      scale: 0.2,
      opacity: 0.9,
      rotation: 360,
      duration: 0.6,
      ease: 'power3.in'
    })
  }

  return {
    animateFlyToCart
  }
}
