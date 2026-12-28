'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { getToken, removeToken, getWishlist, syncWishlistToDb, toggleWishlistItemApi, logoutUser } from '../services/authApi'
import { getUnreadNotificationCount } from '../services/notificationApi'

const DEFAULT_WISHLIST = []
const DEFAULT_CART_ITEMS = []

const StoreContext = createContext({
  wishlistIds: DEFAULT_WISHLIST,
  cartCount: 0,
  cartItems: DEFAULT_CART_ITEMS,
  unreadNotificationCount: 0,
  currentUser: null,
  isLoggingOut: false,
  cartToast: { show: false, product: null, message: '' },
  undoToast: { show: false, type: null, label: '' },
  showCartToast: () => {},
  hideCartToast: () => {},
  undoLastAction: () => {},
  dismissUndoToast: () => {},
  toggleWishlist: () => {},
  removeFromWishlist: () => {},
  clearWishlist: () => {},
  addToCart: () => {},
  updateCartItemQuantity: () => {},
  removeFromCart: () => {},
  clearCart: () => {},
  buyNow: () => false,
  toggleCartItemSelection: () => {},
  selectAllCartItems: () => {},
  moveAllToWishlist: () => {},
  setCurrentUser: () => {},
  setUnreadNotificationCount: () => {},
  refreshUnreadNotifications: async () => 0,
  logout: () => {},
})

export function StoreProvider({ children }) {
  const router = useRouter()
  const [wishlistIds, setWishlistIds] = useState(DEFAULT_WISHLIST)
  const [cartItems, setCartItems] = useState(DEFAULT_CART_ITEMS)
  const [cartCount, setCartCount] = useState(0)
  const [unreadNotificationCount, setUnreadNotificationCount] = useState(0)
  const [currentUser, setCurrentUser] = useState(null)
  const [isLoggingOut, setIsLoggingOut] = useState(false)
  const [cartToast, setCartToast] = useState({ show: false, product: null, message: '' })
  const [undoToast, setUndoToast] = useState({ show: false, type: null, label: '', id: 0 })
  const lastAddTapRef = useRef(new Map())
  const undoPayloadRef = useRef(null)
  const cartItemsRef = useRef(DEFAULT_CART_ITEMS)
  const wishlistIdsRef = useRef(DEFAULT_WISHLIST)

  const isAuthenticated = () => Boolean(currentUser || getToken())

  const redirectToRegister = () => {
    if (typeof window === 'undefined') return
    const currentPath = `${window.location.pathname || '/'}${window.location.search || ''}`
    const target =
      currentPath && !currentPath.startsWith('/register') && !currentPath.startsWith('/login')
        ? `/register?next=${encodeURIComponent(currentPath)}`
        : '/register'
    router.push(target)
  }

  const commitWishlistIds = (nextIds) => {
    wishlistIdsRef.current = nextIds
    setWishlistIds(nextIds)
    try {
      localStorage.setItem('pcs_website_wishlist', JSON.stringify(nextIds))
    } catch { /* ignore */ }
  }

  const dismissUndoToast = useCallback(() => {
    undoPayloadRef.current = null
    setUndoToast({ show: false, type: null, label: '', id: 0 })
  }, [])

  const hideCartToast = () => {
    setCartToast((prev) => ({ ...prev, show: false }))
  }

  const showCartToast = (product, message = 'Product added to your cart!') => {
    if (!isAuthenticated()) return
    setCartToast({
      show: true,
      product,
      message,
    })
  }

  // Load persisted user and session cart/wishlist on mount
  useEffect(() => {
    const init = async () => {
      try {
        const savedUserStr = localStorage.getItem('pcs_website_user')
        const token = getToken()

        if (savedUserStr && token) {
          try {
            const parsedUser = JSON.parse(savedUserStr)
            setCurrentUser(parsedUser)

            // Load wishlist from MongoDB database (source of truth)
            try {
              const dbWishlist = await getWishlist()
              if (Array.isArray(dbWishlist) && dbWishlist.length > 0) {
                commitWishlistIds(dbWishlist.map(String))
              } else {
                // Fallback to localStorage if DB returns empty
                const savedWishlist = localStorage.getItem('pcs_website_wishlist')
                if (savedWishlist) {
                  const parsed = JSON.parse(savedWishlist)
                  if (Array.isArray(parsed) && parsed.length > 0) {
                    commitWishlistIds(parsed)
                    // Sync localStorage wishlist up to DB
                    await syncWishlistToDb(parsed)
                  }
                }
              }
            } catch {
              // DB fetch failed, use localStorage
              const savedWishlist = localStorage.getItem('pcs_website_wishlist')
              if (savedWishlist) {
                const parsed = JSON.parse(savedWishlist)
                if (Array.isArray(parsed)) commitWishlistIds(parsed)
              }
            }

            // Load user's saved cart
            const savedCartItems = localStorage.getItem('pcs_website_cart_items')
            if (savedCartItems) {
              const parsed = JSON.parse(savedCartItems)
              if (Array.isArray(parsed)) {
                cartItemsRef.current = parsed
                setCartItems(parsed)
                const total = parsed.reduce((acc, it) => acc + (it.quantity || 1), 0)
                setCartCount(total)
              }
            }
          } catch {
            // ignore
          }
        } else {
          const savedWishlist = localStorage.getItem('pcs_website_wishlist')
          const parsedWishlist = savedWishlist ? JSON.parse(savedWishlist) : []
          commitWishlistIds(Array.isArray(parsedWishlist) ? parsedWishlist : [])
          const savedCartItems = localStorage.getItem('pcs_website_cart_items')
          const parsedCart = savedCartItems ? JSON.parse(savedCartItems) : []
          if (Array.isArray(parsedCart)) {
            cartItemsRef.current = parsedCart
            setCartItems(parsedCart)
            setCartCount(parsedCart.reduce((acc, item) => acc + (item.quantity || 1), 0))
          }
        }
      } catch {
        // ignore
      }
    }
    init()
  }, [])

  // ================= WISHLIST =================
  const toggleWishlist = async (productId) => {
    if (!isAuthenticated()) {
      redirectToRegister()
      return false
    }

    const idStr = String(productId)
    const prevIds = wishlistIdsRef.current
    const nextIds = prevIds.includes(idStr)
      ? prevIds.filter((id) => id !== idStr)
      : [...prevIds, idStr]
    commitWishlistIds(nextIds)

    if (!currentUser) return true

    // Sync to MongoDB in background for legacy signed-in sessions.
    try {
      await toggleWishlistItemApi(productId)
    } catch {
      const current = wishlistIdsRef.current
      const reverted = current.includes(idStr)
        ? current.filter((id) => id !== idStr)
        : [...current, idStr]
      commitWishlistIds(reverted)
    }
    return true
  }

  const removeFromWishlist = (productId, label = '') => {
    const idStr = String(productId)
    const prev = wishlistIdsRef.current
    const removedIndex = prev.findIndex((id) => String(id) === idStr)
    if (removedIndex === -1) return
    const next = prev.filter((id) => String(id) !== idStr)
    commitWishlistIds(next)

    undoPayloadRef.current = { type: 'wishlist', productId: idStr, index: removedIndex }
    setUndoToast({
      show: true,
      type: 'wishlist',
      label: label || 'Wishlist item',
      id: Date.now(),
    })

    if (currentUser) syncWishlistToDb(next).catch(() => {})
  }

  const clearWishlist = () => {
    commitWishlistIds([])
    if (currentUser) syncWishlistToDb([]).catch(() => {})
  }

  // ================= CART =================
  const syncCart = (nextItems) => {
    cartItemsRef.current = nextItems
    setCartItems(nextItems)
    const count = nextItems.reduce((acc, it) => acc + (it.quantity || 1), 0)
    setCartCount(count)
    try {
      localStorage.setItem('pcs_website_cart_items', JSON.stringify(nextItems))
      localStorage.setItem('pcs_website_cart_count', String(count))
    } catch {
      // ignore
    }
  }

  const addToCart = (productOrId) => {
    if (!isAuthenticated()) {
      redirectToRegister()
      return false
    }
    if (!productOrId) return false

    const isObj = typeof productOrId === 'object' && productOrId !== null
    const id = isObj
      ? productOrId.id || productOrId.slug || productOrId._id || `item-${Date.now()}`
      : productOrId

    // Block rapid duplicate double-taps on the same item within 450ms
    const key = String(id)
    const now = Date.now()
    const prevTap = lastAddTapRef.current.get(key) || 0
    if (now - prevTap < 450) {
      return false
    }
    lastAddTapRef.current.set(key, now)

    const currentList = Array.isArray(cartItemsRef.current) ? cartItemsRef.current : []
    const existingIndex = currentList.findIndex((it) => it.id === id)
    let next
    if (existingIndex > -1) {
      next = currentList.map((it, idx) =>
        idx === existingIndex
          ? {
              ...it,
              ...(isObj ? productOrId : {}),
              id,
              quantity:
                (it.quantity || 1) +
                (isObj && productOrId.quantity ? productOrId.quantity : 1),
            }
          : it
      )
    } else {
      const newObj = isObj
        ? {
            ...productOrId,
            id,
            quantity: productOrId.quantity || 1,
            selected: true,
          }
        : { id, quantity: 1, selected: true }
      next = [...currentList, newObj]
    }
    syncCart(next)

    // Trigger feedback notification
    const toastProduct = isObj
      ? {
          id,
          name: productOrId.name || productOrId.title || 'Product',
          price: productOrId.price,
          image: productOrId.image || (Array.isArray(productOrId.images) ? productOrId.images[0] : ''),
        }
      : { id, name: 'Product' }

    setCartToast({
      show: true,
      product: toastProduct,
      message: 'Product added to your cart successfully!',
    })

    return true
  }

  const buyNow = (product) => {
    if (!isAuthenticated()) {
      redirectToRegister()
      return false
    }
    if (!product || typeof product !== 'object') return false
    const id = product.id || product.slug || product._id
    if (!id) return false

    const quantity = Math.max(1, Number(product.quantity) || 1)
    const item = { ...product, id, quantity, selected: true }
    const currentList = Array.isArray(cartItemsRef.current) ? cartItemsRef.current : []
    const next = [
      ...currentList
        .filter((cartItem) => cartItem.id !== id && cartItem.slug !== id && cartItem._id !== id)
        .map((cartItem) => ({ ...cartItem, selected: false })),
      item,
    ]
    syncCart(next)
    return true
  }

  const updateCartItemQuantity = (productId, newQty) => {
    if (newQty <= 0) {
      removeFromCart(productId)
      return
    }
    const next = (Array.isArray(cartItemsRef.current) ? cartItemsRef.current : []).map((it) =>
      it.id === productId ? { ...it, quantity: newQty } : it
    )
    syncCart(next)
  }

  const removeFromCart = (productId) => {
    const currentList = Array.isArray(cartItemsRef.current) ? cartItemsRef.current : []
    const removedIndex = currentList.findIndex(
      (it) => it.id === productId || it._id === productId || it.slug === productId
    )
    if (removedIndex === -1) return

    const removedItem = currentList[removedIndex]
    const next = currentList.filter((_, idx) => idx !== removedIndex)
    syncCart(next)

    undoPayloadRef.current = {
      type: 'cart',
      item: removedItem,
      index: removedIndex,
    }
    setUndoToast({
      show: true,
      type: 'cart',
      label: removedItem.name || removedItem.title || 'Cart item',
      id: Date.now(),
    })
  }

  const undoLastAction = () => {
    const payload = undoPayloadRef.current
    if (!payload) {
      dismissUndoToast()
      return
    }
    undoPayloadRef.current = null
    setUndoToast({ show: false, type: null, label: '', id: 0 })

    if (payload.type === 'cart' && payload.item) {
      const currentList = Array.isArray(cartItemsRef.current) ? cartItemsRef.current : []
      const itemId = payload.item.id || payload.item._id || payload.item.slug
      const existsIdx = currentList.findIndex(
        (it) => it.id === itemId || it._id === itemId || it.slug === itemId
      )
      let restored
      if (existsIdx > -1) {
        restored = currentList.map((it, idx) =>
          idx === existsIdx
            ? { ...payload.item, quantity: (it.quantity || 1) + (payload.item.quantity || 1) }
            : it
        )
      } else {
        const insertAt = Math.min(Math.max(0, payload.index), currentList.length)
        restored = [
          ...currentList.slice(0, insertAt),
          payload.item,
          ...currentList.slice(insertAt),
        ]
      }
      syncCart(restored)
      return
    }

    if (payload.type === 'wishlist' && payload.productId) {
      const prev = wishlistIdsRef.current
      if (prev.includes(payload.productId)) return
      const insertAt = Math.min(Math.max(0, payload.index), prev.length)
      const restored = [
        ...prev.slice(0, insertAt),
        payload.productId,
        ...prev.slice(insertAt),
      ]
      commitWishlistIds(restored)
      if (currentUser) syncWishlistToDb(restored).catch(() => {})
    }
  }

  const clearCart = () => {
    syncCart([])
  }

  const toggleCartItemSelection = (productId) => {
    const next = (Array.isArray(cartItemsRef.current) ? cartItemsRef.current : []).map((it) =>
      it.id === productId ? { ...it, selected: !it.selected } : it
    )
    syncCart(next)
  }

  const selectAllCartItems = (selected = true) => {
    const next = (Array.isArray(cartItemsRef.current) ? cartItemsRef.current : []).map((it) => ({
      ...it,
      selected,
    }))
    syncCart(next)
  }

  const moveAllToWishlist = () => {
    const newIds = cartItems
      .map((it) => String(it.id))
      .filter((id) => !wishlistIds.includes(id))

    if (newIds.length > 0) {
      setWishlistIds((prev) => {
        const next = [...prev, ...newIds]
        try {
          localStorage.setItem('pcs_website_wishlist', JSON.stringify(next))
        } catch {
          // Keep the in-memory guest wishlist if browser storage is unavailable.
        }
        return next
      })
    }
    clearCart()
  }

  const handleSetCurrentUser = (user) => {
    if (user) {
      setIsLoggingOut(false)
    }
    setCurrentUser(user)
    try {
      if (user) {
        localStorage.setItem('pcs_website_user', JSON.stringify(user))
        // Load wishlist from DB after login
        getWishlist().then((dbWishlist) => {
          if (Array.isArray(dbWishlist)) {
            const ids = dbWishlist.map(String)
            setWishlistIds(ids)
            localStorage.setItem('pcs_website_wishlist', JSON.stringify(ids))
          }
        }).catch(() => {})
      } else {
        localStorage.removeItem('pcs_website_user')
        removeToken()
      }
    } catch {
      // ignore
    }
  }

  const refreshUnreadNotifications = useCallback(async () => {
    if (!getToken()) {
      setUnreadNotificationCount(0)
      return 0
    }
    try {
      const count = await getUnreadNotificationCount()
      setUnreadNotificationCount(count)
      return count
    } catch {
      return 0
    }
  }, [])

  useEffect(() => {
    if (!currentUser && !getToken()) {
      setUnreadNotificationCount(0)
      return undefined
    }
    refreshUnreadNotifications()
    const timer = setInterval(refreshUnreadNotifications, 45000)
    const onFocus = () => refreshUnreadNotifications()
    window.addEventListener('focus', onFocus)
    return () => {
      clearInterval(timer)
      window.removeEventListener('focus', onFocus)
    }
  }, [currentUser, refreshUnreadNotifications])

  const logout = (redirectPath = '/') => {
    setIsLoggingOut(true)
    setCurrentUser(null)
    cartItemsRef.current = []
    wishlistIdsRef.current = []
    lastAddTapRef.current.clear()
    undoPayloadRef.current = null
    setCartItems([])
    setCartCount(0)
    setWishlistIds([])
    setUnreadNotificationCount(0)
    setCartToast({ show: false, product: null, message: '' })
    setUndoToast({ show: false, type: null, label: '', id: 0 })
    try {
      localStorage.removeItem('pcs_website_user')
      localStorage.removeItem('pcs_website_cart_items')
      localStorage.removeItem('pcs_website_cart_count')
      localStorage.removeItem('pcs_website_wishlist')
      sessionStorage.removeItem('pcs_applied_coupon')
      sessionStorage.removeItem('pcs_checkout_idempotency')
      removeToken()
    } catch {
      // ignore
    }
    logoutUser()
    if (redirectPath) {
      router.replace(redirectPath)
    }
    setTimeout(() => setIsLoggingOut(false), 400)
  }

  const contextValue = useMemo(
    () => ({
      wishlistIds,
      cartCount,
      cartItems,
      unreadNotificationCount,
      currentUser,
      isLoggingOut,
      cartToast,
      undoToast,
      showCartToast,
      hideCartToast,
      undoLastAction,
      dismissUndoToast,
      toggleWishlist,
      removeFromWishlist,
      clearWishlist,
      addToCart,
      updateCartItemQuantity,
      removeFromCart,
      clearCart,
      buyNow,
      toggleCartItemSelection,
      selectAllCartItems,
      moveAllToWishlist,
      setCurrentUser: handleSetCurrentUser,
      setUnreadNotificationCount,
      refreshUnreadNotifications,
      logout,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      wishlistIds,
      cartCount,
      cartItems,
      unreadNotificationCount,
      currentUser,
      isLoggingOut,
      cartToast,
      undoToast,
    ]
  )

  return (
    <StoreContext.Provider value={contextValue}>
      {children}
    </StoreContext.Provider>
  )
}

export function useStore() {
  const context = useContext(StoreContext)
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider')
  }
  return context
}
