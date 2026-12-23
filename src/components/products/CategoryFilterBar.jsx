'use client'

import { useEffect, useRef, useState } from 'react'
import { getActiveCategories } from '../../services/categoryApi'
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
        const totalCount = liveData.reduce((acc, c) => acc + (c.productCount || 0), 0)
        const mapped = [
          {
            id: 'all',
            label: 'All Products',
            image: '',
            count: totalCount || 0,
          },
          ...liveData.map((c) => ({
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

  const handleScroll = (direction) => {
    if (!scrollRef.current) return
    const offset = direction === 'left' ? -280 : 280
    scrollRef.current.scrollBy({ left: offset, behavior: 'smooth' })
  }

  return (
    <div className="w-full max-w-full overflow-hidden [contain:layout_paint] py-4 relative" aria-label="Category Navigation">
      <div className="max-w-[1380px] mx-auto px-4 lg:px-6 relative flex min-w-0 items-center gap-2 sm:gap-3">
        {/* Left Arrow Button */}
        <button
          type="button"
          onClick={() => handleScroll('left')}
          aria-label="Previous categories"
          className="shrink-0 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white border border-border hover:border-action-red hover:text-action-red text-muted-text shadow-sm flex items-center justify-center transition-all cursor-pointer z-10 "
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4" aria-hidden="true">
            <path d="m15 18-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        {/* Scrollable Categories Strip (Text-only clean tabs, no icons) */}
        <div
          ref={scrollRef}
          dir="ltr"
          className="flex-1 min-w-0 flex items-center gap-2 sm:gap-2.5 overflow-x-auto no-scrollbar py-1 scroll-smooth"
        >
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id
            const displayLabel = isRtl ? (CATEGORY_TRANSLATIONS[cat.id] || cat.label) : cat.label
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={[
                  'shrink-0 min-h-10 px-4 sm:px-5 py-2 rounded-full flex items-center justify-center transition-all cursor-pointer text-center select-none whitespace-nowrap',
                  isActive
                    ? 'bg-action-red text-white shadow-sm'
                    : 'bg-white text-charcoal hover:bg-slate-100 shadow-2xs',
                ].join(' ')}
              >
                <span className={`text-[13px] font-semibold leading-tight ${isActive ? 'text-white' : 'text-charcoal'}`}>
                  {displayLabel}
                </span>
              </button>
            )
          })}
        </div>

        {/* Right Arrow Button (Solid Red Circle as in screenshot) */}
        <button
          type="button"
          onClick={() => handleScroll('right')}
          aria-label="Next categories"
          className="shrink-0 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-action-red hover:bg-charcoal text-white shadow-sm flex items-center justify-center transition-all cursor-pointer z-10 "
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4" aria-hidden="true">
            <path d="m9 18 6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </div>
  )
}
