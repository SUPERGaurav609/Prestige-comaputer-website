'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { getActiveCategories, getCategoryImageUrl } from '../../services/categoryApi'
import { useLanguage } from '../../context/LanguageContext'

const CATEGORY_TRANSLATIONS = {
  all: 'جميع المنتجات',
  gaming: 'قسم الألعاب',
  'gaming-pcs': 'قسم الألعاب',
  business: 'أجهزة الأعمال',
  'pre-owned': 'مستعمل مضمون',
  'genuine-pre-owned': 'مستعمل مضمون',
}

export default function CategoryFilterBar({
  selectedCategory = 'all',
  onSelectCategory,
}) {
  const { isRtl } = useLanguage()
  const scrollRef = useRef(null)
  const tabRefs = useRef({})
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0, opacity: 0 })
  const [categories, setCategories] = useState([
    {
      id: 'all',
      label: 'All Products',
      count: 12,
    },
    {
      id: 'gaming',
      label: 'Gaming',
      count: 4,
    },
    {
      id: 'business',
      label: 'Business',
      count: 4,
    },
    {
      id: 'pre-owned',
      label: 'Genuine Pre-Owned',
      count: 4,
    },
  ])

  useEffect(() => {
    let isMounted = true
    getActiveCategories().then((liveData) => {
      if (isMounted && Array.isArray(liveData) && liveData.length > 0) {
        const visibleData = liveData.filter(
          (c) => !/^desktops?$/i.test(String(c.slug || c.name || '').trim())
        )
        const totalCount = liveData.reduce((acc, c) => acc + (c.productCount || 0), 0)
        const mapped = [
          {
            id: 'all',
            label: 'All Products',
            image: '',
            count: totalCount || 0,
          },
          ...visibleData.map((c) => ({
            id: c.slug,
            label: c.name,
            image: c.image ? getCategoryImageUrl(c.image) : '',
            count: c.productCount || 0,
          })),
        ]
        setCategories(mapped)
      }
    })
    return () => {
      isMounted = false
    }
  }, [])

  const updateIndicator = () => {
    const activeEl = tabRefs.current[selectedCategory]
    const containerEl = scrollRef.current
    if (!containerEl) return
    if (!activeEl) {
      setIndicatorStyle((prev) => ({ ...prev, opacity: 0 }))
      return
    }
    setIndicatorStyle({
      left: activeEl.offsetLeft,
      width: activeEl.offsetWidth,
      opacity: 1,
    })
  }

  useLayoutEffect(() => {
    updateIndicator()
    const containerEl = scrollRef.current
    if (!containerEl || typeof ResizeObserver === 'undefined') return undefined
    const ro = new ResizeObserver(() => updateIndicator())
    ro.observe(containerEl)
    return () => ro.disconnect()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCategory, categories, isRtl])

  const handleStepCategory = (delta) => {
    if (!categories.length) return
    const currentIndex = categories.findIndex((cat) => cat.id === selectedCategory)
    const baseIndex = currentIndex === -1 ? 0 : currentIndex
    const nextIndex = (baseIndex + delta + categories.length) % categories.length
    const nextCat = categories[nextIndex]
    if (!nextCat) return
    onSelectCategory?.(nextCat.id)
    const nextEl = tabRefs.current[nextCat.id]
    if (nextEl && typeof nextEl.scrollIntoView === 'function') {
      nextEl.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' })
    }
  }

  return (
    <div className="w-full max-w-full overflow-hidden [contain:layout_paint] py-4 relative" aria-label="Category Navigation">
      <div className="max-w-[1450px] mx-auto px-4 lg:px-6 relative flex min-w-0 items-center gap-2 sm:gap-3">
        {/* Left Arrow Button */}
        <button
          type="button"
          onClick={() => handleStepCategory(-1)}
          aria-label="Previous categories"
          className="shrink-0 w-9 h-9 rounded-full bg-white border border-border hover:border-action-red hover:text-action-red text-muted-text shadow-sm flex items-center justify-center transition-all cursor-pointer z-10 "
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4 rtl:rotate-180" aria-hidden="true">
            <path d="m15 18-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        {/* Scrollable Categories Strip (Text-only clean tabs, sliding indicator) */}
        <div
          ref={scrollRef}
          dir="ltr"
          className="relative flex-1 min-w-0 flex items-center gap-2 sm:gap-2.5 overflow-x-auto no-scrollbar py-1 scroll-smooth"
        >
          <span
            aria-hidden="true"
            style={{
              transform: `translate3d(${indicatorStyle.left}px, 0, 0)`,
              width: `${indicatorStyle.width}px`,
              opacity: indicatorStyle.opacity,
              transition:
                'transform 280ms cubic-bezier(0.22, 1, 0.36, 1), width 280ms cubic-bezier(0.22, 1, 0.36, 1), opacity 150ms ease',
            }}
            className="pointer-events-none absolute top-1 bottom-1 left-0 rounded-full bg-action-red shadow-sm z-0"
          />
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id
            const displayLabel = isRtl ? (CATEGORY_TRANSLATIONS[cat.id] || cat.label) : cat.label
            return (
              <button
                key={cat.id}
                ref={(el) => {
                  if (el) tabRefs.current[cat.id] = el
                }}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={[
                  'relative z-10 shrink-0 min-h-10 px-4 sm:px-5 py-2 rounded-full flex items-center justify-center transition-colors duration-200 cursor-pointer text-center select-none whitespace-nowrap',
                  isActive
                    ? 'text-white'
                    : 'bg-white/90 text-charcoal hover:bg-slate-100 shadow-2xs',
                ].join(' ')}
              >
                <span className={`text-[13px] font-semibold leading-tight transition-colors duration-200 ${isActive ? 'text-white' : 'text-charcoal'}`}>
                  {displayLabel}
                </span>
              </button>
            )
          })}
        </div>

        {/* Right Arrow Button (Solid Red Circle as in screenshot) */}
        <button
          type="button"
          onClick={() => handleStepCategory(1)}
          aria-label="Next categories"
          className="shrink-0 w-9 h-9 rounded-full bg-action-red hover:bg-charcoal text-white shadow-sm flex items-center justify-center transition-all cursor-pointer z-10 "
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4 rtl:rotate-180" aria-hidden="true">
            <path d="m9 18 6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </div>
  )
}
