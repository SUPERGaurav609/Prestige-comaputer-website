'use client'

import { useLanguage } from '../../context/LanguageContext'

export default function DeliveryMethodSection({
  deliveryMethod = 'standard',
  onSelectDeliveryMethod,
}) {
  const { isArabic } = useLanguage()

  const methods = [
    {
      id: 'standard',
      name: isArabic ? 'التوصيل العادي' : 'Standard Delivery',
      desc: isArabic ? 'يقوم فريق المتجر بترتيب التوصيل وتحديث حالة الطلب' : 'Store team arranges delivery to your saved address and updates status',
      price: isArabic ? 'توصيل المتجر' : 'Store arranged',
      badge: isArabic ? 'توصيل مباشر من المتجر' : 'Direct Store Delivery',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4.5 h-4.5">
          <rect x="1" y="3" width="15" height="13" />
          <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
          <circle cx="5.5" cy="18.5" r="2.5" />
          <circle cx="18.5" cy="18.5" r="2.5" />
        </svg>
      ),
    },
    {
      id: 'pickup',
      name: isArabic ? 'الاستلام من المعرض (المرقاب مول)' : 'Showroom Pickup (Al-Mirqab Mall)',
      desc: isArabic ? 'يتم تأكيد جاهزية الاستلام من فريق المتجر' : 'Pickup readiness is confirmed by the store team',
      price: isArabic ? 'بدون رسوم توصيل' : 'No delivery fee',
      badge: isArabic ? 'حسب التأكيد' : 'Subject to confirmation',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4.5 h-4.5">
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      ),
    },
  ]

  return (
    <div className="bg-white rounded-2xl border border-border p-5 sm:p-6 shadow-2xs">
      {/* Header */}
      <div className="flex items-center gap-2.5 mb-4">
        <span className="w-6 h-6 rounded-full bg-action-red text-white font-bold text-[13px] flex items-center justify-center shrink-0">
          2
        </span>
        <h2 className="text-[17px] sm:text-[18px] font-bold text-charcoal">
          {isArabic ? 'طريقة التوصيل والاستلام' : 'Delivery Method'}
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {methods.map((method) => {
          const isSelected = deliveryMethod === method.id

          return (
            <button
              type="button"
              key={method.id}
              onClick={() => onSelectDeliveryMethod(method.id)}
              aria-pressed={isSelected}
              className={`w-full text-start rounded-2xl p-4 flex flex-col justify-between gap-3 transition-colors cursor-pointer relative focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action-red ${
                isSelected
                  ? 'bg-soft-grey/60 border-2 border-action-red shadow-xs'
                  : 'bg-white border border-border hover:border-[#9ca3af]'
              }`}
            >
              {/* Top: Radio + Icon + Badge */}
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div
                    className={`w-4.5 h-4.5 rounded-full border flex items-center justify-center transition-all ${
                      isSelected
                        ? 'border-action-red bg-white'
                        : 'border-border bg-white'
                    }`}
                  >
                    {isSelected && (
                      <div className="w-2.5 h-2.5 rounded-full bg-action-red" />
                    )}
                  </div>
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                      isSelected
                        ? 'bg-soft-grey text-action-red'
                        : 'bg-soft-grey text-charcoal'
                    }`}
                  >
                    {method.icon}
                  </div>
                </div>

                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                    isSelected
                      ? 'bg-soft-grey text-action-red'
                      : 'bg-soft-grey text-muted-text'
                  }`}
                >
                  {method.badge}
                </span>
              </div>

              {/* Text */}
              <div>
                <h3 className="text-[13.5px] font-bold text-charcoal">
                  {method.name}
                </h3>
                <p className="text-[11.5px] text-muted-text mt-1 leading-snug">
                  {method.desc}
                </p>
              </div>

              {/* Bottom Price */}
              <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
                <span className="text-[11px] text-gray-500">
                  {isArabic ? 'الرسوم:' : 'Cost:'}
                </span>
                <span
                  className="text-[13.5px] font-extrabold text-charcoal"
                >
                  {method.price}
                </span>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
