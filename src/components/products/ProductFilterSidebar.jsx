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
      className="w-full lg:sticky lg:top-24 bg-white rounded-2xl border border-slate-200/85 p-4 sm:p-5 shadow-[0_6px_24px_rgba(16,19,24,0.05)]"
      aria-label="Filter products"
    >
      {/* Header: Funnel + Title + Mobile Toggle + Clear All */}
      <div className={`flex items-center justify-between gap-2 ${mobileOpen ? 'pb-3.5 border-b border-slate-100' : 'lg:pb-3.5 lg:border-b lg:border-slate-100'}`}>
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          className="lg:pointer-events-none flex items-center gap-2.5 text-left rtl:text-right cursor-pointer lg:cursor-default min-h-9"
        >
          <span className="w-8 h-8 rounded-xl bg-red-50 text-action-red flex items-center justify-center shrink-0">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              className="w-4 h-4"
              aria-hidden="true"
            >
              <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
            </svg>
          </span>
          <div className="flex items-center gap-2">
            <h2 className="text-[15.5px] font-extrabold text-charcoal tracking-tight">
              {isRtl ? 'تصفية النتائج' : 'Filters'}
            </h2>
            {activeFilterCount > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-action-red text-white text-[10.5px] font-bold">
                {activeFilterCount}
              </span>
            )}
          </div>
          <span className="lg:hidden inline-flex items-center gap-1 text-[12px] font-semibold text-muted-text ms-1">
            <span>{mobileOpen ? (isRtl ? 'إخفاء' : 'Hide') : (isRtl ? 'عرض' : 'Show')}</span>
            <ChevronIcon isOpen={mobileOpen} />
          </span>
        </button>

        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={onClearAll}
            className="min-h-8 px-2.5 py-1 rounded-lg bg-red-50 hover:bg-red-100 text-[11.5px] font-bold text-action-red cursor-pointer transition-colors shrink-0"
          >
            {isRtl ? 'مسح الكل' : 'Reset'}
          </button>
        )}
      </div>

      <div className={`${mobileOpen ? 'block' : 'hidden'} lg:block divide-y divide-slate-100`}>
        {/* SECTION 1: Condition */}
        <div className="py-3.5">
          <button
            type="button"
            onClick={() => toggleSection('condition')}
            className="w-full min-h-8 flex items-center justify-between text-left rtl:text-right cursor-pointer group"
          >
            <span className="text-[13px] font-bold uppercase tracking-wide text-charcoal/90 group-hover:text-action-red transition-colors">
              {isRtl ? 'حالة الجهاز' : 'Condition'}
            </span>
            <ChevronIcon isOpen={openSections.condition} />
          </button>

          {openSections.condition && (
            <div className="mt-2.5 flex flex-wrap gap-1.5">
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
                    className={`min-h-8 px-3 py-1.5 rounded-xl text-[12px] font-semibold transition-all cursor-pointer border ${
                      isSelected
                        ? 'bg-charcoal border-charcoal text-white shadow-xs'
                        : 'bg-[#F7F8FA] border-slate-200/80 text-charcoal hover:border-slate-300 hover:bg-slate-100'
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
            className="w-full min-h-8 flex items-center justify-between text-left rtl:text-right cursor-pointer group"
          >
            <span className="text-[13px] font-bold uppercase tracking-wide text-charcoal/90 group-hover:text-action-red transition-colors">
              {isRtl ? 'نطاق السعر' : 'Price Range'}
            </span>
            <ChevronIcon isOpen={openSections.price} />
          </button>

          {openSections.price && (
            <div className="mt-3">
              {/* Interactive Dual Range Slider */}
              <div className="relative w-full h-5 flex items-center my-2.5">
                <div className="w-full h-1.5 bg-slate-200/90 rounded-full relative">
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
              <div className="flex items-center gap-2 mt-2">
                <div className="flex-1 bg-[#F7F8FA] border border-slate-200/80 rounded-xl px-2.5 py-1.5 text-[12px] font-semibold text-charcoal flex items-center focus-within:border-action-red/60 focus-within:bg-white transition-colors">
                  <span className="text-[10.5px] font-bold text-muted-text uppercase mr-1">{isRtl ? 'ر.ق' : 'QAR'}</span>
                  <input
                    type="number"
                    min={0}
                    max={safeMax}
                    value={safeMin}
                    onChange={(e) => {
                      const val = Math.max(0, Math.min(Number(e.target.value) || 0, safeMax))
                      onChangePriceRange([val, safeMax])
                    }}
                    className="w-full min-h-7 bg-transparent focus:outline-none text-[12px] font-bold"
                  />
                </div>

                <span className="text-muted-text text-[12px] font-bold">–</span>

                <div className="flex-1 bg-[#F7F8FA] border border-slate-200/80 rounded-xl px-2.5 py-1.5 text-[12px] font-semibold text-charcoal flex items-center focus-within:border-action-red/60 focus-within:bg-white transition-colors">
                  <span className="text-[10.5px] font-bold text-muted-text uppercase mr-1">{isRtl ? 'ر.ق' : 'QAR'}</span>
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
                    className="w-full min-h-7 bg-transparent focus:outline-none text-[12px] font-bold"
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
            className="w-full min-h-8 flex items-center justify-between text-left rtl:text-right cursor-pointer group"
          >
            <span className="text-[13px] font-bold uppercase tracking-wide text-charcoal/90 group-hover:text-action-red transition-colors">
              {isRtl ? 'الماركة' : 'Brand'}
            </span>
            <ChevronIcon isOpen={openSections.brand} />
          </button>

          {openSections.brand && (
            <div className="mt-2.5 space-y-1">
              {BRAND_FILTERS.map((brand) => {
                const isChecked = selectedBrands.includes(brand.id)
                return (
                  <label
                    key={brand.id}
                    className={`min-h-9 flex items-center justify-between px-2.5 py-1.5 -mx-1 rounded-xl text-[12.5px] cursor-pointer select-none transition-colors ${
                      isChecked
                        ? 'bg-red-50/80 text-charcoal font-semibold'
                        : 'text-charcoal hover:bg-[#F7F8FA]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => onToggleBrand(brand.id)}
                        className="w-4 h-4 rounded border-slate-300 text-action-red focus:ring-action-red cursor-pointer accent-action-red"
                      />
                      <span>{brand.label}</span>
                    </div>
                    <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                      isChecked
                        ? 'bg-action-red text-white'
                        : 'bg-slate-100 text-muted-text'
                    }`}>
                      {brand.count}
                    </span>
                  </label>
                )
              })}
            </div>
          )}
        </div>

        {/* Collapsible Sections for Storage Type, Screen Size, Operating System (Clean Filter Chips) */}
        {[
          { key: 'storage', title: 'Storage', titleAr: 'سعة التخزين' },
          { key: 'screen', title: 'Screen Size', titleAr: 'حجم الشاشة' },
          { key: 'os', title: 'Operating System', titleAr: 'نظام التشغيل' },
        ].map(({ key, title, titleAr }) => {
          return (
            <div key={key} className="py-3.5">
              <button
                type="button"
                onClick={() => toggleSection(key)}
                className="w-full min-h-8 flex items-center justify-between text-left rtl:text-right cursor-pointer group"
              >
                <span className="text-[13px] font-bold uppercase tracking-wide text-charcoal/90 group-hover:text-action-red transition-colors">
                  {isRtl ? titleAr : title}
                </span>
                <ChevronIcon isOpen={openSections[key]} />
              </button>

              {openSections[key] && (
                <div className="mt-2.5 flex flex-wrap gap-1.5">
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
                    <button
                      key={opt.val}
                      type="button"
                      onClick={opt.onToggle}
                      className={`min-h-8 px-3 py-1.5 rounded-xl text-[12px] font-semibold transition-all cursor-pointer border ${
                        opt.checked
                          ? 'bg-action-red border-action-red text-white shadow-xs'
                          : 'bg-[#F7F8FA] border-slate-200/80 text-charcoal hover:border-slate-300 hover:bg-slate-100'
                      }`}
                    >
                      {opt.val}
                    </button>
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
