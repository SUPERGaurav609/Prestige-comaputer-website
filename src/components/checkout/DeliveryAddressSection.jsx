'use client'

import { useEffect, useState } from 'react'
import { useLanguage } from '../../context/LanguageContext'
import { getDeliveryQuote } from '../../services/deliveryApi'

const EMPTY_ADDRESS = {
  name: '',
  email: '',
  phone: '+974 ',
  area: '',
  zone: '',
  street: '',
  building: '',
  unit: '',
  instructions: '',
  city: 'Doha',
  state: 'Doha',
  country: 'Qatar',
  type: 'Home',
}

export default function DeliveryAddressSection({
  selectedAddress,
  onSelectAddress,
  deliveryMethod = 'standard',
}) {
  const { isArabic } = useLanguage()
  const address = selectedAddress || EMPTY_ADDRESS
  const isPickup = deliveryMethod === 'pickup'
  const [deliveryQuote, setDeliveryQuote] = useState(null)
  const [quoteError, setQuoteError] = useState('')
  const [quoteLoading, setQuoteLoading] = useState(false)
  const update = (key) => (event) => onSelectAddress({ ...address, [key]: event.target.value })

  useEffect(() => {
    if (isPickup || !address.area?.trim() || !address.zone?.trim()) {
      setDeliveryQuote(null)
      setQuoteError('')
      onSelectAddress((previous) => ({ ...previous, deliveryQuote: null }))
      return
    }

    let active = true
    setQuoteLoading(true)
    setDeliveryQuote(null)
    setQuoteError('')
    onSelectAddress((previous) => ({ ...previous, deliveryQuote: null }))
    getDeliveryQuote(address.area, address.zone)
      .then((quote) => {
        if (!active) return
        setDeliveryQuote(quote)
        onSelectAddress((previous) => ({ ...previous, deliveryQuote: quote }))
      })
      .catch((error) => {
        if (active) setQuoteError(error.message)
      })
      .finally(() => {
        if (active) setQuoteLoading(false)
      })
    return () => { active = false }
  }, [address.area, address.zone, isPickup, onSelectAddress])
  const fields = [
    { key: 'name', type: 'text', required: true, en: 'Full name', ar: 'الاسم الكامل' },
    { key: 'phone', type: 'tel', required: true, en: 'Mobile number', ar: 'رقم الهاتف المحمول', dir: 'ltr' },
    { key: 'email', type: 'email', required: true, en: 'Email', ar: 'البريد الإلكتروني', dir: 'ltr' },
    { key: 'area', type: 'text', required: true, en: 'Area', ar: 'المنطقة' },
    { key: 'zone', type: 'text', required: true, en: 'Zone', ar: 'رقم المنطقة' },
    { key: 'street', type: 'text', required: true, en: 'Street', ar: 'الشارع' },
    { key: 'building', type: 'text', required: true, en: 'Building', ar: 'المبنى' },
    { key: 'unit', type: 'text', required: false, en: 'Unit (optional)', ar: 'الوحدة (اختياري)' },
  ]

  return (
    <section className="bg-white rounded-2xl border border-border p-5 sm:p-6 shadow-2xs" dir={isArabic ? 'rtl' : 'ltr'}>
      <div className="flex items-center gap-2.5 mb-4">
        <span className="w-6 h-6 rounded-full bg-action-red text-white font-bold text-[13px] flex items-center justify-center">1</span>
        <h2 className="text-[17px] sm:text-[18px] font-bold text-charcoal">
          {isArabic ? 'بيانات العميل والتوصيل' : 'Customer & Delivery Details'}
        </h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {fields
          .filter((field) => !isPickup || ['name', 'phone', 'email'].includes(field.key))
          .map((field) => (
          <label key={field.key} className="block text-xs font-semibold text-gray-700">
            {isArabic ? field.ar : field.en}{field.required ? ' *' : ''}
            <input
              type={field.type}
              required={field.required}
              value={address[field.key] || ''}
              onChange={update(field.key)}
              dir={field.dir || 'auto'}
              autoComplete={field.key === 'name' ? 'name' : field.key === 'email' ? 'email' : field.key === 'phone' ? 'tel' : 'off'}
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm font-normal text-gray-900 focus:border-action-red focus:outline-none focus:ring-1 focus:ring-action-red"
            />
          </label>
        ))}
        {!isPickup && (
          <label className="sm:col-span-2 block text-xs font-semibold text-gray-700">
            {isArabic ? 'تعليمات التوصيل (اختياري)' : 'Delivery instructions (optional)'}
            <textarea
              value={address.instructions || ''}
              onChange={update('instructions')}
              rows={2}
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm font-normal text-gray-900 focus:border-action-red focus:outline-none focus:ring-1 focus:ring-action-red"
            />
          </label>
        )}
      </div>
      {!isPickup && (
        <p className="mt-3 text-xs leading-5 text-muted-text">
          {isArabic
            ? 'تظهر رسوم التوصيل والمدة التقديرية لمنطقتك قبل الدفع.'
            : 'Your area-specific delivery fee and estimated window appear before payment.'}
        </p>
      )}
      {!isPickup && (quoteLoading || quoteError || deliveryQuote || (address.area && address.zone)) && (
        <p className={`mt-2 text-sm font-semibold ${deliveryQuote ? 'text-emerald-700' : 'text-amber-700'}`} role="status">
          {quoteLoading
            ? (isArabic ? 'جارٍ التحقق من التوصيل…' : 'Checking delivery availability…')
            : quoteError
            ? quoteError
            : deliveryQuote
            ? `${isArabic ? 'رسوم التوصيل:' : 'Delivery fee:'} QAR ${deliveryQuote.fee}${deliveryQuote.window ? ` · ${deliveryQuote.window}` : ''}`
            : (isArabic ? 'التوصيل غير متاح لهذه المنطقة. اختر الاستلام من المعرض.' : 'Delivery is unavailable for this zone. Choose showroom pickup.')}
        </p>
      )}
    </section>
  )
}
