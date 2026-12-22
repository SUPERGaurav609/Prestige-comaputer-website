'use client'

import { useLanguage } from '../../context/LanguageContext'

export default function PaymentMethodSection({ selectedPayment = 'cod', onSelectPayment, deliveryMethod = 'standard' }) {
  const { isArabic } = useLanguage()
  const methods = deliveryMethod === 'pickup'
    ? [{ id: 'pickup', label: isArabic ? 'الدفع نقدًا أو بالبطاقة عند الاستلام من المعرض' : 'Pay at showroom pickup (cash or card)' }]
    : [
        { id: 'cod', label: isArabic ? 'الدفع نقدًا عند التوصيل' : 'Cash on delivery' },
        { id: 'pos', label: isArabic ? 'الدفع بالبطاقة عبر جهاز نقاط البيع عند التوصيل' : 'Card via POS terminal on delivery' },
      ]

  return (
    <section className="bg-white rounded-2xl border border-border p-5 sm:p-6 shadow-2xs">
      <div className="flex items-center gap-2.5 mb-4">
        <span className="w-6 h-6 rounded-full bg-action-red text-white font-bold text-[13px] flex items-center justify-center">3</span>
        <h2 className="text-[17px] sm:text-[18px] font-bold text-charcoal">
          {isArabic ? 'طريقة الدفع' : 'Payment at fulfilment'}
        </h2>
      </div>
      <div className="space-y-2">
        {methods.map((method) => (
          <label key={method.id} className={`flex items-center gap-3 rounded-xl border p-4 cursor-pointer ${selectedPayment === method.id ? 'border-action-red bg-red-50' : 'border-gray-200'}`}>
            <input type="radio" name="payment-method" value={method.id} checked={selectedPayment === method.id}
              onChange={() => onSelectPayment(method.id)} className="accent-action-red" />
            <span className="text-sm font-semibold text-gray-800">{method.label}</span>
          </label>
        ))}
      </div>
      <p className="mt-3 text-xs leading-5 text-gray-600">
        {isArabic
          ? 'لن يتم تحصيل أي مبلغ عبر هذا الموقع. يتم الدفع عند التوصيل أو الاستلام بعد تأكيد الطلب.'
          : 'No payment is collected on this website. Payment is due at delivery or pickup after order confirmation.'}
      </p>
    </section>
  )
}
