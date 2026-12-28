'use client'

import { useLanguage } from '../../context/LanguageContext'

export default function ProductsHeroBanner() {
  const { isRtl } = useLanguage()

  return (
    <section className="relative w-full overflow-hidden bg-charcoal" aria-label="Products Catalog Banner">
      <div
        className="relative w-full overflow-hidden min-h-[220px] sm:min-h-[240px] lg:min-h-[260px] flex items-center"
        style={{
          backgroundImage: "url('/banner/product.png')",
          backgroundSize: 'cover',
          backgroundPosition: isRtl ? 'center left' : 'center right',
        }}
      >
        {/* Deep gradient overlay so foreground heading never collides with banner art */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: isRtl
              ? 'linear-gradient(270deg, rgba(8,8,11,0.98) 0%, rgba(12,10,14,0.94) 48%, rgba(130,10,18,0.45) 75%, rgba(0,0,0,0.2) 100%)'
              : 'linear-gradient(90deg, rgba(8,8,11,0.98) 0%, rgba(12,10,14,0.94) 48%, rgba(130,10,18,0.45) 75%, rgba(0,0,0,0.2) 100%)',
          }}
        />

        {/* Text & Badges Content */}
        <div className="relative z-10 w-full max-w-[1450px] mx-auto px-4 lg:px-6 py-7 sm:py-8">
          <div className="max-w-[680px]">
            {/* Eyebrow */}
            <div className="flex items-center gap-2.5">
              <span className="text-[11px] sm:text-[12px] font-bold text-white tracking-[0.16em] uppercase">
                {isRtl ? 'استكشف تشكيلتنا الكاملة' : 'EXPLORE OUR COMPLETE RANGE'}
              </span>
              <span className="h-[2px] w-7 bg-action-red rounded-full" aria-hidden="true" />
            </div>

            {/* Main Headline */}
            <h1 className="mt-2 text-[32px] sm:text-[42px] lg:text-[48px] font-extrabold text-white tracking-[-0.025em] leading-[1.08]">
              {isRtl ? (
                <>جميع <span className="text-action-red">المنتجات</span></>
              ) : (
                <>All <span className="text-action-red">Products</span></>
              )}
            </h1>

            {/* Subtitle */}
            <p className="mt-2 text-[13px] sm:text-[14px] text-[#e2e8f0] font-normal leading-relaxed max-w-[500px]">
              {isRtl
                ? 'أجهزة لابتوب، كمبيوترات مكتبية، محطات عمل، ملحقات وقطع غيار بضمان بريستيج.'
                : 'Laptops, Desktops, Workstations, Accessories, Components and More.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
