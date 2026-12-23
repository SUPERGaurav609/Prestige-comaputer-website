'use client'

import { useEffect, useMemo, useState } from 'react'
import { getActiveCategories } from '../../services/categoryApi'
import { useLanguage } from '../../context/LanguageContext'

const CATEGORY_TRANSLATIONS = {
  all: 'جميع المعروضات',
  gaming: 'قسم الألعاب (جيمنج)',
  'gaming-pcs': 'قسم الألعاب (جيمنج)',
  business: 'أجهزة الأعمال والشركات',
  'pre-owned': 'مستعمل مضمون (فحص كامل)',
  'genuine-pre-owned': 'مستعمل مضمون (فحص كامل)',
}

function ChevronIcon({ isOpen }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      className={`w-4 h-4 text-muted-text transition-transform duration-200 ${
        isOpen ? 'rotate-180' : ''
      }`}
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function ProductFilterSidebar({
  products = [],
  selectedCategory,
  onSelectCategory,
  selectedCondition = 'all',
  onSelectCondition,
  selectedBrands = [],
  onToggleBrand,
  priceRange = [0, 25000],
  maxCatalogPrice = 25000,
  onChangePriceRange,
  selectedStorage = [],
  onToggleStorage,
  selectedScreen = [],
  onToggleScreen,
  selectedOs = [],
  onToggleOs,
  onClearAll,
}) {
  const { isRtl } = useLanguage()
  const [openSections, setOpenSections] = useState({
    condition: true,
    category: true,
    price: true,
    brand: true,
    processor: false,
    ram: false,
    storage: false,
    screen: false,
    os: false,
  })

  const [showMoreCategories, setShowMoreCategories] = useState(false)
  const [liveCategories, setLiveCategories] = useState(null)

  useEffect(() => {
    let isMounted = true
    getActiveCategories().then((data) => {
      if (isMounted && Array.isArray(data) && data.length > 0) {
        setLiveCategories(data)
      }
    })
    return () => {
      isMounted = false
    }
  }, [])

  const toggleSection = (key) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const CATEGORY_FILTERS = liveCategories && liveCategories.length > 0
    ? liveCategories.map((c) => ({
        id: c.slug,
        label: c.name,
        count: c.productCount || 0,
      }))
    : [
        { id: 'gaming', label: 'Gaming', count: 4 },
        { id: 'business', label: 'Business', count: 4 },
        { id: 'pre-owned', label: 'Genuine Pre-Owned', count: 4 },
      ]

  const brandCounts = useMemo(() => {
    const counts = {}
    if (Array.isArray(products)) {
      products.forEach((p) => {
        if (p.brand) {
          counts[p.brand] = (counts[p.brand] || 0) + 1
        }
      })
    }
    return counts
  }, [products])

  const BRAND_FILTERS = useMemo(() => {
    const entries = Object.entries(brandCounts)
    if (entries.length > 0) {
      return entries
        .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
        .map(([name, count]) => ({ id: name, label: name, count }))
    }
    return [
      { id: 'Dell', label: 'Dell', count: 0 },
      { id: 'HP', label: 'HP', count: 0 },
      { id: 'ASUS', label: 'ASUS', count: 0 },
      { id: 'Lenovo', label: 'Lenovo', count: 0 },
      { id: 'Apple', label: 'Apple', count: 0 },
      { id: 'PCS Custom', label: 'PCS Custom', count: 0 },
    ]
  }, [brandCounts])

  const STORAGE_FILTERS = ['256 GB', '512 GB', '1 TB', '2 TB']
  const SCREEN_FILTERS = ['13.6"', '14"', '15.6"', '16"', '24"', '27"']
  const OS_FILTERS = ['Windows 11', 'macOS', 'Linux', 'DOS']

  const safeMin = Math.max(0, Math.min(Number(priceRange[0]) || 0, maxCatalogPrice))
  const safeMax = Math.max(safeMin, Math.min(Number(priceRange[1]) || maxCatalogPrice, maxCatalogPrice))
  const leftPct = maxCatalogPrice > 0 ? (safeMin / maxCatalogPrice) * 100 : 0
  const rightPct = maxCatalogPrice > 0 ? 100 - (safeMax / maxCatalogPrice) * 100 : 0

  const visibleCategories = CATEGORY_FILTERS

  return (
    <aside
      className="w-full bg-white rounded-2xl border border-border p-4 sm:p-5 shadow-sm"
      aria-label="Filter products"
    >
      {/* Header: Funnel + Title + Clear All */}
      <div className="flex items-center justify-between pb-3.5 border-b border-border">
        <div className="flex items-center gap-2">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            className="w-4 h-4 text-action-red"
            aria-hidden="true"
          >
            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
          </svg>
          <h2 className="text-[16px] font-bold text-charcoal">{isRtl ? 'تصفية النتائج' : 'Filters'}</h2>
        </div>

        <button
          type="button"
          onClick={onClearAll}
          className="text-[12.5px] font-semibold text-action-red hover:text-action-red hover:underline cursor-pointer transition-colors"
        >
          {isRtl ? 'مسح الكل' : 'Clear All'}
        </button>
      </div>

      <div className="divide-y divide-[#f3f4f6]">
                {/* SECTION 0: Core Business Pillars / Condition (Gaming, Business, Pre-Owned) */}
        <div className="py-3.5">
          <button
            type="button"
            onClick={() => toggleSection('condition')}
            className="w-full flex items-center justify-between text-left rtl:text-right cursor-pointer group"
          >
            <span className="text-[13.5px] font-bold text-charcoal group-hover:text-action-red transition-colors flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-action-red "></span>
              {isRtl ? 'أقسام ومنتجات المتجر' : 'Store Division / Condition'}
            </span>
            <ChevronIcon isOpen={openSections.condition} />
          </button>

          {openSections.condition && (
            <div className="mt-3 space-y-1.5">
              {[
                { id: 'all', label: 'All Catalog', labelAr: 'جميع المعروضات', badge: null },
                { id: 'gaming', label: 'Gaming Division', labelAr: 'قسم الألعاب (جيمنج)', badge: null, color: 'bg-soft-grey text-muted-text' },
                { id: 'business', label: 'Business & Enterprise', labelAr: 'أجهزة الأعمال والشركات', badge: 'PRO', color: 'bg-blue-100 text-blue-700' },
                { id: 'pre-owned', label: 'Genuine Pre-Owned', labelAr: 'مستعمل مضمون (فحص كامل)', badge: 'SAVE', color: 'bg-emerald-100 text-emerald-700' },
                { id: 'brand-new', label: 'Brand New In-Box', labelAr: 'أجهزة جديدة بالكرتون', badge: 'NEW', color: 'bg-red-100 text-red-700' },
              ].map((pill) => {
                const isSelected = selectedCondition === pill.id
                return (
                  <button
                    key={pill.id}
                    type="button"
                    onClick={() => onSelectCondition && onSelectCondition(pill.id)}
                    className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-[12.5px] font-medium transition-all text-left rtl:text-right cursor-pointer ${
                      isSelected
                        ? 'bg-action-red text-white shadow-xs font-semibold'
                        : 'bg-gray-50/80 text-charcoal hover:bg-gray-100 hover:text-black'
                    }`}
                  >
                    <span>{isRtl ? pill.labelAr : pill.label}</span>
                    {pill.badge && (
                      <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-bold ${isSelected ? 'bg-white/20 text-white' : pill.color}`}>
                        {pill.badge}
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
          )}
        </div>

{/* SECTION 1: Category */}
        <div className="py-3.5">
          <button
            type="button"
            onClick={() => toggleSection('category')}
            className="w-full flex items-center justify-between text-left rtl:text-right cursor-pointer group"
          >
            <span className="text-[13.5px] font-bold text-charcoal group-hover:text-action-red transition-colors">
              {isRtl ? 'التصنيف' : 'Category'}
            </span>
            <ChevronIcon isOpen={openSections.category} />
          </button>

          {openSections.category && (
            <div className="mt-3 space-y-2">
              {visibleCategories.map((cat) => {
                const isChecked = selectedCategory === cat.id
                const catLabel = isRtl ? (CATEGORY_TRANSLATIONS[cat.id] || cat.label) : cat.label
                return (
                  <label
                    key={cat.id}
                    className="min-h-11 flex items-center justify-between text-[12.5px] text-charcoal hover:text-charcoal cursor-pointer group select-none"
                  >
                    <div className="flex items-center gap-2.5">
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() =>
                          onSelectCategory(isChecked ? 'all' : cat.id)
                        }
                        className="w-4 h-4 rounded border-border text-action-red focus:ring-action-red cursor-pointer accent-action-red"
                      />
                      <span>{catLabel}</span>
                    </div>
                    <span className="text-muted-text text-[11.5px]">
                      ({cat.count})
                    </span>
                  </label>
                )
              })}

              {CATEGORY_FILTERS.length > 5 && (
                <button
                  type="button"
                  onClick={() => setShowMoreCategories((prev) => !prev)}
                  className="mt-1.5 text-[12px] font-semibold text-action-red hover:underline cursor-pointer block"
                >
                  {showMoreCategories ? (isRtl ? '- عرض أقل' : '- Show Less') : (isRtl ? '+ عرض المزيد' : '+ Show More')}
                </button>
              )}
            </div>
          )}
        </div>

        {/* SECTION 2: Price Range */}
        <div className="py-3.5">
          <button
            type="button"
            onClick={() => toggleSection('price')}
            className="w-full flex items-center justify-between text-left rtl:text-right cursor-pointer group"
          >
            <span className="text-[13.5px] font-bold text-charcoal group-hover:text-action-red transition-colors">
              {isRtl ? 'نطاق السعر' : 'Price Range'}
            </span>
            <ChevronIcon isOpen={openSections.price} />
          </button>

          {openSections.price && (
            <div className="mt-3">
              {/* Interactive Dual Range Slider */}
              <div className="relative w-full h-5 flex items-center my-3">
                <div className="w-full h-1.5 bg-soft-grey rounded-full relative">
                  <div
                    className="absolute top-0 bottom-0 bg-action-red rounded-full"
                    style={{
                      left: `${leftPct}%`,
                      right: `${rightPct}%`,
                    }}
                  />
                </div>
                <input
                  type="range"
                  min={0}
                  max={maxCatalogPrice}
                  step={100}
                  value={safeMin}
                  aria-label="Minimum price"
                  onChange={(e) => {
                    const nextMin = Math.min(Number(e.target.value), safeMax)
                    onChangePriceRange([nextMin, safeMax])
                  }}
                  className="absolute left-0 right-0 top-1/2 -translate-y-1/2 w-full h-4 m-0 appearance-none bg-transparent pointer-events-none [&::-webkit-slider-runnable-track]:h-4 [&::-webkit-slider-runnable-track]:bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:mt-0 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-action-red [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:shadow-sm [&::-webkit-slider-thumb]:cursor-pointer [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-action-red [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:cursor-pointer z-20"
                />
                <input
                  type="range"
                  min={0}
                  max={maxCatalogPrice}
                  step={100}
                  value={safeMax}
                  aria-label="Maximum price"
                  onChange={(e) => {
                    const nextMax = Math.max(Number(e.target.value), safeMin)
                    onChangePriceRange([safeMin, nextMax])
                  }}
                  className="absolute left-0 right-0 top-1/2 -translate-y-1/2 w-full h-4 m-0 appearance-none bg-transparent pointer-events-none [&::-webkit-slider-runnable-track]:h-4 [&::-webkit-slider-runnable-track]:bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:mt-0 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-action-red [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:shadow-sm [&::-webkit-slider-thumb]:cursor-pointer [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-action-red [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:cursor-pointer z-30"
                />
              </div>

              {/* Price Input Boxes Row */}
              <div className="flex items-center gap-2">
                <div className="flex-1 bg-soft-grey border border-border rounded-lg px-2.5 py-1.5 text-[12px] font-medium text-charcoal flex items-center">
                  <span>{isRtl ? 'ر.ق' : 'QAR'}</span>
                  <input
                    type="number"
                    min={0}
                    max={safeMax}
                    value={safeMin}
                    onChange={(e) => {
                      const val = Math.max(0, Math.min(Number(e.target.value) || 0, safeMax))
                      onChangePriceRange([val, safeMax])
                    }}
                    className="w-full bg-transparent pl-1 focus:outline-none text-[12px]"
                  />
                </div>

                <span className="text-muted-text text-[12px]">—</span>

                <div className="flex-1 bg-soft-grey border border-border rounded-lg px-2.5 py-1.5 text-[12px] font-medium text-charcoal flex items-center">
                  <span>{isRtl ? 'ر.ق' : 'QAR'}</span>
                  <input
                    type="number"
                    min={safeMin}
                    max={maxCatalogPrice}
                    value={safeMax}
                    onChange={(e) => {
                      const raw = e.target.value === '' ? maxCatalogPrice : Number(e.target.value)
                      const val = Math.max(safeMin, Number.isFinite(raw) ? raw : maxCatalogPrice)
                      onChangePriceRange([safeMin, val])
                    }}
                    className="w-full bg-transparent pl-1 focus:outline-none text-[12px]"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* SECTION 3: Brand */}
        <div className="py-3.5">
          <button
            type="button"
            onClick={() => toggleSection('brand')}
            className="w-full flex items-center justify-between text-left rtl:text-right cursor-pointer group"
          >
            <span className="text-[13.5px] font-bold text-charcoal group-hover:text-action-red transition-colors">
              {isRtl ? 'الماركة' : 'Brand'}
            </span>
            <ChevronIcon isOpen={openSections.brand} />
          </button>

          {openSections.brand && (
            <div className="mt-3 space-y-2">
              {BRAND_FILTERS.map((brand) => {
                const isChecked = selectedBrands.includes(brand.id)
                return (
                  <label
                    key={brand.id}
                    className="min-h-11 flex items-center justify-between text-[12.5px] text-charcoal hover:text-charcoal cursor-pointer select-none"
                  >
                    <div className="flex items-center gap-2.5">
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => onToggleBrand(brand.id)}
                        className="w-4 h-4 rounded border-border text-action-red focus:ring-action-red cursor-pointer accent-action-red"
                      />
                      <span>{brand.label}</span>
                    </div>
                    <span className="text-muted-text text-[11.5px]">
                      ({brand.count})
                    </span>
                  </label>
                )
              })}
            </div>
          )}
        </div>

        {/* Collapsible Sections for Storage Type, Screen Size, Operating System */}
        {[
          { key: 'storage', title: 'Storage Type', titleAr: 'سعة ونوع التخزين' },
          { key: 'screen', title: 'Screen Size', titleAr: 'حجم ونوع الشاشة' },
          { key: 'os', title: 'Operating System', titleAr: 'نظام التشغيل' },
        ].map(({ key, title, titleAr }) => {
          return (
            <div key={key} className="py-3.5">
              <button
                type="button"
                onClick={() => toggleSection(key)}
                className="w-full flex items-center justify-between text-left rtl:text-right cursor-pointer group"
              >
                <span className="text-[13.5px] font-bold text-charcoal group-hover:text-action-red transition-colors">
                  {isRtl ? titleAr : title}
                </span>
                <ChevronIcon isOpen={openSections[key]} />
              </button>

              {openSections[key] && (
                <div className="mt-2.5 space-y-1.5">
                  {(key === 'storage'
                    ? STORAGE_FILTERS.map((val) => ({
                        val,
                        checked: selectedStorage.includes(val),
                        onToggle: () => onToggleStorage?.(val),
                      }))
                    : key === 'screen'
                      ? SCREEN_FILTERS.map((val) => ({
                          val,
                          checked: selectedScreen.includes(val),
                          onToggle: () => onToggleScreen?.(val),
                        }))
                      : OS_FILTERS.map((val) => ({
                          val,
                          checked: selectedOs.includes(val),
                          onToggle: () => onToggleOs?.(val),
                        }))
                  ).map((opt) => (
                    <label
                      key={opt.val}
                      className="min-h-9 flex items-center gap-2.5 text-[12.5px] text-charcoal cursor-pointer select-none"
                    >
                      <input
                        type="checkbox"
                        checked={opt.checked}
                        onChange={opt.onToggle}
                        className="w-4 h-4 rounded border-border text-action-red focus:ring-action-red cursor-pointer accent-action-red"
                      />
                      <span>{opt.val}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </aside>
  )
}
