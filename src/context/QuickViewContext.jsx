'use client'

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'

const QuickViewContext = createContext({
  activeProduct: null,
  sourceRect: null,
  openQuickView: () => {},
  closeQuickView: () => {},
})

export function QuickViewProvider({ children }) {
  const [activeProduct, setActiveProduct] = useState(null)
  const [sourceRect, setSourceRect] = useState(null)
  const triggerElRef = useRef(null)
  const savedScrollYRef = useRef(null)

  const openQuickView = useCallback((product, triggerEl = null) => {
    if (!product) return
    const target = triggerEl || (typeof document !== 'undefined' ? document.activeElement : null)
    triggerElRef.current = target && typeof target.focus === 'function' ? target : null

    if (typeof window !== 'undefined') {
      savedScrollYRef.current = window.scrollY
    }

    if (target && typeof target.getBoundingClientRect === 'function') {
      const card = target.closest('article') || target
      const rect = card.getBoundingClientRect()
      setSourceRect({
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height,
      })
    } else {
      setSourceRect(null)
    }

    setActiveProduct(product)
  }, [])

  const closeQuickView = useCallback(() => {
    setActiveProduct(null)
    const triggerEl = triggerElRef.current
    const scrollY = savedScrollYRef.current

    if (typeof window !== 'undefined') {
      window.requestAnimationFrame(() => {
        if (typeof scrollY === 'number') {
          window.scrollTo({ top: scrollY, behavior: 'auto' })
        }
        if (triggerEl && triggerEl.isConnected && typeof triggerEl.focus === 'function') {
          triggerEl.focus({ preventScroll: true })
        }
      })
    }
  }, [])

  useEffect(() => {
    if (!activeProduct) return undefined
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        closeQuickView()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeProduct, closeQuickView])

  return (
    <QuickViewContext.Provider
      value={{
        activeProduct,
        sourceRect,
        openQuickView,
        closeQuickView,
      }}
    >
      {children}
    </QuickViewContext.Provider>
  )
}

export function useQuickView() {
  return useContext(QuickViewContext)
}
