'use client'

import Link from 'next/link'
import { useLanguage } from '../../context/LanguageContext'

export default function CheckoutSuccessModal({
  isOpen,
  onClose,
  orderNumber = '',
  paymentStatus = 'Pending',
  orderItems = [],
  pricing = null,
  trackEmail = '',
  totalAmount = 'QAR 0',
  estimatedDelivery = '',
  shippingAddress = null,
}) {
  const { isArabic } = useLanguage()
  if (!isOpen) return null

  const trackHref = orderNumber
    ? `/track-order?id=${encodeURIComponent(orderNumber)}&email=${encodeURIComponent(trackEmail)}`
    : '/track-order'

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4">
      <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto p-6 text-center shadow-sm border">
        <div className="w-16 h-16 rounded-full bg-green-100 text-green-700 flex items-center justify-center mx-auto mb-4">
          <span className="text-3xl">✓</span>
        </div>
        <h3 className="text-[22px] font-black text-gray-900">
          {isArabic ? 'تم استلام طلبك' : 'Order received'}
        </h3>
        <p className="mt-2 text-sm text-gray-600">
          {isArabic ? 'سيتم تأكيد المخزون والتوصيل والدفع من فريق المتجر.' : 'The store team will confirm stock, fulfilment and payment.'}
        </p>

        <div className="mt-5 rounded-2xl border bg-slate-50 p-4 text-left text-xs space-y-2">
          <div className="flex justify-between gap-3"><span>{isArabic ? 'رقم الطلب' : 'Order number'}</span><strong>#{orderNumber}</strong></div>
          <div className="flex justify-between gap-3"><span>{isArabic ? 'حالة الدفع' : 'Payment status'}</span><strong>{paymentStatus}</strong></div>
          <div className="flex justify-between gap-3"><span>{isArabic ? 'الإجمالي' : 'Total'}</span><strong className="text-red-600">{totalAmount}</strong></div>
          {estimatedDelivery && <div className="flex justify-between gap-3"><span>{isArabic ? 'التوقيت المتوقع' : 'Est. fulfilment'}</span><strong>{estimatedDelivery}</strong></div>}
        </div>

        {orderItems.length > 0 && (
          <div className="mt-4 rounded-2xl border p-4 text-left text-xs">
            <strong>{isArabic ? 'المنتجات' : 'Items'}</strong>
            <div className="mt-2 space-y-2">
              {orderItems.map((item, index) => (
                <div key={`${item.productId || item.name}-${index}`} className="flex justify-between gap-3">
                  <span className="break-words">{item.name} × {item.quantity}</span>
                  <span className="shrink-0">{`QAR ${Number(item.price * item.quantity).toLocaleString()}`}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {pricing && (
          <div className="mt-3 text-xs space-y-1">
            <div className="flex justify-between"><span>{isArabic ? 'المجموع الفرعي' : 'Subtotal'}</span><span>QAR {Number(pricing.itemsPrice || 0).toLocaleString()}</span></div>
            <div className="flex justify-between"><span>{isArabic ? 'الخصم' : 'Discount'}</span><span>- QAR {Number(pricing.discountPrice || 0).toLocaleString()}</span></div>
            <div className="flex justify-between"><span>{isArabic ? 'التوصيل' : 'Delivery'}</span><span>QAR {Number(pricing.shippingPrice || 0).toLocaleString()}</span></div>
          </div>
        )}

        {shippingAddress && (
          <p className="mt-4 text-xs text-gray-600 break-words">
            {shippingAddress.street}, {shippingAddress.city}, {shippingAddress.country || 'Qatar'}
          </p>
        )}

        <div className="mt-5 flex flex-col sm:flex-row gap-2.5">
          <Link href="/" onClick={onClose} className="flex-1 py-3 rounded-xl border font-bold text-sm">
            {isArabic ? 'متابعة التسوق' : 'Continue shopping'}
          </Link>
          <Link href={trackHref} onClick={onClose} className="flex-1 py-3 rounded-xl bg-red-600 text-white font-bold text-sm">
            {isArabic ? 'تتبع الطلب' : 'Track order'}
          </Link>
        </div>
      </div>
    </div>
  )
}
