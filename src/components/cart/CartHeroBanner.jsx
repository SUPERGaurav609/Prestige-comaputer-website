'use client'

import { useLanguage } from '../../context/LanguageContext'

export default function CartHeroBanner() {
  const { isRtl } = useLanguage()

  return (
    <section className="relative w-full overflow-hidden bg-charcoal">
      {/* Background Banner with Fallback Gradient */}
      <div
        className="relative w-full min-h-[190px] sm:min-h-[220px] md:min-h-[250px] bg-cover bg-center bg-no-repeat flex items-center"
        style={{
          backgroundImage: isRtl
            ? "linear-gradient(270deg, rgba(10,10,12,0.92) 0%, rgba(10,10,12,0.68) 45%, rgba(10,10,12,0.2) 100%), url('/banner/cart.png')"
            : "linear-gradient(90deg, rgba(10,10,12,0.92) 0%, rgba(10,10,12,0.68) 45%, rgba(10,10,12,0.2) 100%), url('/banner/cart.png')",
        }}
      >
        <div className="w-full max-w-[1450px] mx-auto px-4 lg:px-6 py-8 sm:py-10">
          {/* Heading */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black italic tracking-tight text-white">
            {isRtl ? (
              <>سلة <span className="text-action-red">المشتريات</span></>
            ) : (
              <>My <span className="text-action-red">Cart</span></>
            )}
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base text-gray-200 mt-2 font-normal">
            {isRtl
              ? 'راجع منتجاتك، حدث الكميات وتابع لإتمام الطلب بأمان وسرعة.'
              : 'Review your items, update quantity and proceed to checkout.'}
          </p>
        </div>
      </div>
    </section>
  )
}
