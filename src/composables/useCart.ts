import { ref, computed, watch } from 'vue'
import type { CartItem, Product } from '@/types/menu'
import { restaurantInfo } from '@/data/restaurant'

const CART_STORAGE_KEY = 'dar_annassim_cart'
const TABLE_STORAGE_KEY = 'dar_annassim_table'

const items = ref<CartItem[]>([])
const tableNumber = ref<string>('Table 1')
const customerNotes = ref<string>('')

// Load initial state
if (typeof window !== 'undefined') {
  try {
    const savedCart = localStorage.getItem(CART_STORAGE_KEY)
    if (savedCart) {
      items.value = JSON.parse(savedCart)
    }
    const savedTable = localStorage.getItem(TABLE_STORAGE_KEY)
    if (savedTable) {
      tableNumber.value = savedTable
    }
  } catch (e) {
    // Ignore storage parse errors
  }
}

// Watch changes to persist
watch(items, (newItems) => {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(newItems))
  } catch (e) {}
}, { deep: true })

watch(tableNumber, (newTable) => {
  try {
    localStorage.setItem(TABLE_STORAGE_KEY, newTable)
  } catch (e) {}
})

export function useCart() {
  const totalAmount = computed(() => {
    return items.value.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  })

  const totalCount = computed(() => {
    return items.value.reduce((sum, item) => sum + item.quantity, 0)
  })

  function addToCart(product: Product, quantity = 1, notes?: string) {
    const existingIndex = items.value.findIndex(item => item.product.id === product.id)
    if (existingIndex > -1) {
      items.value[existingIndex].quantity += quantity
      if (notes) {
        items.value[existingIndex].notes = notes
      }
    } else {
      items.value.push({
        product,
        quantity,
        notes
      })
    }
  }

  function removeFromCart(productId: string) {
    items.value = items.value.filter(item => item.product.id !== productId)
  }

  function updateQuantity(productId: string, quantity: number) {
    if (quantity <= 0) {
      removeFromCart(productId)
      return
    }
    const item = items.value.find(i => i.product.id === productId)
    if (item) {
      item.quantity = quantity
    }
  }

  function clearCart() {
    items.value = []
    customerNotes.value = ''
  }

  function generateWhatsAppOrderUrl(): string {
    const phone = '212661263759' // Espace Zakatel Reservation / WhatsApp
    let msg = `🍽️ *NOUVELLE COMMANDE - ${restaurantInfo.name.toUpperCase()}*\n`
    msg += `📍 *${tableNumber.value}*\n`
    msg += `─────────────────────────\n`

    items.value.forEach((item, idx) => {
      msg += `${idx + 1}. *${item.product.name}* (x${item.quantity})\n`
      msg += `   └ Prix: ${item.product.price * item.quantity} DH\n`
      if (item.notes) {
        msg += `   └ Note: _${item.notes}_\n`
      }
    })

    msg += `─────────────────────────\n`
    msg += `💰 *TOTAL: ${totalAmount.value} DH*\n`
    if (customerNotes.value.trim()) {
      msg += `📝 Remarque: ${customerNotes.value.trim()}\n`
    }
    msg += `\n_Envoyé depuis le menu digital Espace Zakatel_ ✨`

    return `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`
  }

  return {
    items,
    tableNumber,
    customerNotes,
    totalAmount,
    totalCount,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    generateWhatsAppOrderUrl
  }
}
