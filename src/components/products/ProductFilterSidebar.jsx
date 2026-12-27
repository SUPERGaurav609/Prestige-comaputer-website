'use client'

import { useMemo, useState } from 'react'
import { useLanguage } from '../../context/LanguageContext'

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
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openSections, setOpenSections] = useState({
    condition: true,
    price: true,
    brand: true,
    storage: false,
    screen: false,
    os: false,
  })

  const toggleSection = (key) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }))
  }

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

  const activeFilterCount =
    selectedBrands.length +
    selectedStorage.length +
    selectedScreen.length +
    selectedOs.length +
    (selectedCondition !== 'all' ? 1 : 0) +
    (safeMin > 0 || safeMax < maxCatalogPrice ? 1 : 0)

  return (
    <aside
      className="w-full bg-white rounded-2xl border border-border p-3.5 sm:p-5 shadow-sm"
      aria-label="Filter products"
    >
      {/* Header: Funnel + Title + Mobile Toggle + Clear All */}
      <div className={`flex items-center justify-between gap-2 ${mobileOpen ? 'pb-3.5 border-b border-border' : 'lg:pb-3.5 lg:border-b lg:border-border'}`}>
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          className="lg:pointer-events-none flex items-center gap-2 text-left rtl:text-right cursor-pointer lg:cursor-default"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            className="w-4 h-4 text-action-red shrink-0"
            aria-hidden="true"
          >
            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
          </svg>
          <h2 className="text-[15.5px] sm:text-[16px] font-bold text-charcoal">
            {isRtl ? 'تصفية النتائج' : 'Filters'}
          </h2>
          {activeFilterCount > 0 && (
            <span className="px-2 py-0.5 rounded-full bg-action-red/10 text-action-red text-[11px] font-bold">
              {activeFilterCount}
            </span>
          )}
          <span className="lg:hidden inline-flex items-center gap-1 text-[12px] font-semibold text-muted-text ms-1">
            <span>{mobileOpen ? (isRtl ? 'إخفاء' : 'Hide') : (isRtl ? 'عرض' : 'Show')}</span>
            <ChevronIcon isOpen={mobileOpen} />
          </span>
        </button>

        <button
          type="button"
          onClick={onClearAll}
          className="text-[12.5px] font-semibold text-action-red hover:underline cursor-pointer transition-colors shrink-0"
        >
          {isRtl ? 'مسح الكل' : 'Clear All'}
        </button>
      </div>

      <div className={`${mobileOpen ? 'block' : 'hidden'} lg:block divide-y divide-[#f3f4f6]`}>
        {/* SECTION 1: Condition only (no duplicate Gaming/Business category list) */}
        <div className="py-3.5">
          <button
            type="button"
            onClick={() => toggleSection('condition')}
            className="w-full flex items-center justify-between text-left rtl:text-right cursor-pointer group"
          >
            <span className="text-[13.5px] font-bold text-charcoal group-hover:text-action-red transition-colors">
              {isRtl ? 'حالة الجهاز' : 'Condition'}
            </span>
            <ChevronIcon isOpen={openSections.condition} />
          </button>

          {openSections.condition && (
            <div className="mt-2.5 flex flex-wrap gap-2">
              {[
                { id: 'all', label: 'All', labelAr: 'الكل' },
                { id: 'brand-new', label: 'Brand-New', labelAr: 'جديد' },
                { id: 'pre-owned', label: 'Pre-Owned', labelAr: 'مستعمل مضمون' },
              ].map((pill) => {
                const isSelected = selectedCondition === pill.id
                return (
                  <button
                    key={pill.id}
                    type="button"
                    onClick={() => onSelectCondition && onSelectCondition(pill.id)}
                    className={`min-h-9 px-3.5 py-1.5 rounded-full text-[12px] font-semibold transition-all cursor-pointer border ${
                      isSelected
                        ? 'bg-action-red border-action-red text-white shadow-2xs'
                        : 'bg-soft-grey border-border/70 text-charcoal hover:border-charcoal/30'
                    }`}
                  >
                    {isRtl ? pill.labelAr : pill.label}
                  </button>
                )
              })}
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
