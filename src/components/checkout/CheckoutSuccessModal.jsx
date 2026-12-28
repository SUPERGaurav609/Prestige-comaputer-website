'use client'

import Link from 'next/link'
import { useLanguage } from '../../context/LanguageContext'

export default function CheckoutSuccessModal({
  isOpen,
  onClose,
  orderNumber = '',
  paymentMethod = '',
  paymentStatus = 'Pending',
  orderItems = [],
  pricing = null,
  trackEmail = '',
  totalAmount = 'QAR 0',
  estimatedDelivery = '',
  shippingAddress = null,
}) {
  const { isArabic, isRtl } = useLanguage()
  if (!isOpen) return null

  const trackHref = orderNumber
    ? `/track-order?id=${encodeURIComponent(orderNumber)}&email=${encodeURIComponent(trackEmail)}`
    : '/track-order'

  const isPaid = String(paymentStatus || '').toLowerCase().includes('paid')

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-xs p-3 sm:p-5">
      <div
        role="dialog"
        aria-modal="true"
        aria-label={isArabic ? 'تم استلام طلبك' : 'Order received'}
        className="bg-white rounded-[5px] max-w-5xl w-full max-h-[92vh] overflow-y-auto shadow-[0_24px_64px_-12px_rgba(16,19,24,0.42)] border border-slate-200 text-charcoal"
      >
        {/* Top Header Bar */}
        <div className="bg-[#F8FAFC] border-b border-slate-200 px-5 sm:px-8 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-12 h-12 rounded-[5px] bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6" aria-hidden="true">
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-action-red block">
                {isArabic ? 'تأكيد الطلب' : 'Order Confirmation'}
              </span>
              <h3 className="text-xl sm:text-[24px] font-extrabold text-charcoal tracking-tight leading-tight">
                {isArabic ? 'تم استلام طلبك' : 'Order received'}
              </h3>
              <p className="mt-1 text-[13px] text-slate-600">
                {isArabic
                  ? 'سيتم تأكيد المخزون والتوصيل والدفع من فريق المتجر.'
                  : 'The store team will confirm stock, fulfilment and payment.'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 self-start sm:self-center shrink-0">
            {orderNumber && (
              <span className="px-3 py-1.5 rounded-[5px] bg-white border border-slate-200 text-xs font-extrabold text-charcoal font-mono shadow-2xs">
                #{orderNumber}
              </span>
            )}
            <span
              className={`px-3 py-1.5 rounded-[5px] text-xs font-bold border ${
                isPaid
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : 'bg-amber-50 text-amber-800 border-amber-200'
              }`}
            >
              {paymentStatus}
            </span>
          </div>
        </div>

        {/* Main 2-Column Body */}
        <div className="p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start text-left rtl:text-right">
          {/* Left Column: Ordered Items & Pricing Breakdown */}
          <div className="lg:col-span-7 rounded-[5px] border border-slate-200 bg-white overflow-hidden">
            <div className="px-5 py-3.5 bg-[#F8FAFC] border-b border-slate-200 flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider text-charcoal">
                {isArabic ? 'المنتجات المطلوبة' : 'Items'} ({orderItems.length})
              </span>
              <span className="text-xs font-semibold text-slate-500">
                {isArabic ? 'الكمية والسعر' : 'Qty & Amount'}
              </span>
            </div>

            {orderItems.length > 0 ? (
              <div className="divide-y divide-slate-100">
                {orderItems.map((item, index) => (
                  <div
                    key={`${item.productId || item.name}-${index}`}
                    className="px-5 py-3.5 flex items-start justify-between gap-4 hover:bg-slate-50/70 transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="text-[13.5px] font-bold text-charcoal leading-snug break-words">
                        {item.name}
                      </p>
                      <span className="mt-1 inline-flex items-center px-2 py-0.5 rounded-[5px] bg-[#F8FAFC] border border-slate-200 text-[11px] font-semibold text-slate-600">
                        {isArabic ? `الكمية: ${item.quantity}` : `Qty: × ${item.quantity}`}
                      </span>
                    </div>
                    <span className="text-[13.5px] font-extrabold text-charcoal shrink-0 tabular-nums">
                      {`QAR ${Number(item.price * item.quantity).toLocaleString()}`}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="px-5 py-6 text-xs text-slate-500">
                {isArabic ? 'تفاصيل المنتجات محفوظة في سجل الطلب.' : 'Item details recorded with your order.'}
              </div>
            )}

            {/* Pricing Breakdown Footer */}
            <div className="bg-[#F8FAFC] border-t border-slate-200 px-5 py-4 space-y-2 text-xs">
              {pricing && (
                <>
                  <div className="flex justify-between text-slate-600">
                    <span>{isArabic ? 'المجموع الفرعي' : 'Subtotal'}</span>
                    <span className="font-semibold text-charcoal tabular-nums">
                      QAR {Number(pricing.itemsPrice || 0).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>{isArabic ? 'الخصم' : 'Discount'}</span>
                    <span className="font-semibold text-emerald-700 tabular-nums">
                      - QAR {Number(pricing.discountPrice || 0).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>{isArabic ? 'التوصيل' : 'Delivery'}</span>
                    <span className="font-semibold text-charcoal tabular-nums">
                      QAR {Number(pricing.shippingPrice || 0).toLocaleString()}
                    </span>
                  </div>
                </>
              )}
              <div className="pt-2.5 border-t border-slate-200 flex items-center justify-between">
                <span className="text-sm font-extrabold text-charcoal">
                  {isArabic ? 'الإجمالي' : 'Total'}
                </span>
                <span className="text-lg font-black text-action-red tabular-nums">
                  {totalAmount}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Order Details, Address & Action Buttons */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {/* Summary Info Card */}
            <div className="rounded-[5px] border border-slate-200 bg-[#F8FAFC] p-5 space-y-3 text-xs">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-charcoal pb-2 border-b border-slate-200">
                {isArabic ? 'تفاصيل الطلب' : 'Order Summary'}
              </h4>
              <div className="flex justify-between gap-3">
                <span className="text-slate-500">{isArabic ? 'رقم الطلب' : 'Order number'}</span>
                <strong className="font-extrabold text-charcoal font-mono">#{orderNumber}</strong>
              </div>
              {paymentMethod && (
                <div className="flex justify-between gap-3">
                  <span className="text-slate-500">{isArabic ? 'طريقة الدفع' : 'Payment method'}</span>
                  <strong className="font-bold text-charcoal">{paymentMethod}</strong>
                </div>
              )}
              <div className="flex justify-between gap-3">
                <span className="text-slate-500">{isArabic ? 'حالة الدفع' : 'Payment status'}</span>
                <strong className="font-bold text-charcoal">{paymentStatus}</strong>
              </div>
              {estimatedDelivery && (
                <div className="flex justify-between gap-3 items-start">
                  <span className="text-slate-500 shrink-0">{isArabic ? 'التوقيت المتوقع' : 'Est. fulfilment'}</span>
                  <strong className="font-bold text-charcoal text-right rtl:text-left">
                    {estimatedDelivery}
                  </strong>
                </div>
              )}
            </div>

            {/* Shipping / Pickup Address Card */}
            {shippingAddress && (
              <div className="rounded-[5px] border border-slate-200 bg-white p-5 text-xs space-y-1.5">
                <div className="flex items-center gap-2 text-charcoal font-extrabold uppercase tracking-wider pb-2 border-b border-slate-100">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" className="w-4 h-4 text-action-red shrink-0" aria-hidden="true">
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <span>{isArabic ? 'عنوان التسليم' : 'Delivery Address'}</span>
                </div>
                {shippingAddress.name && (
                  <p className="pt-1 font-bold text-charcoal text-[13px]">{shippingAddress.name}</p>
                )}
                <p className="text-slate-600 leading-relaxed break-words">
                  {[shippingAddress.street, shippingAddress.city, shippingAddress.country || 'Qatar']
                    .filter(Boolean)
                    .join(', ')}
                </p>
                {shippingAddress.phone && (
                  <p className="font-semibold text-charcoal pt-0.5" dir="ltr">
                    {shippingAddress.phone}
                  </p>
                )}
              </div>
            )}

            {/* Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <Link
                href="/"
                onClick={onClose}
                className="min-h-11 px-4 py-2.5 rounded-[5px] border border-slate-300 bg-white hover:bg-slate-50 text-charcoal font-bold text-[13px] inline-flex items-center justify-center transition-colors whitespace-nowrap"
              >
                {isArabic ? 'متابعة التسوق' : 'Continue shopping'}
              </Link>
              <Link
                href={trackHref}
                onClick={onClose}
                className="min-h-11 px-4 py-2.5 rounded-[5px] bg-action-red hover:bg-[#a81228] text-white font-bold text-[13px] shadow-sm hover:shadow-md inline-flex items-center justify-center gap-1.5 transition-all whitespace-nowrap"
              >
                <span>{isArabic ? 'تتبع الطلب' : 'Track order'}</span>
                <span aria-hidden="true" className={isRtl ? 'rotate-180' : ''}>→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
