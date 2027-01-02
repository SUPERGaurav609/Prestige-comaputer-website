'use client'

import { useEffect, useState } from 'react'
import { useLanguage } from '../../context/LanguageContext'
import { useStore } from '../../context/StoreContext'
import { getDeliveryQuote } from '../../services/deliveryApi'
import { addUserAddress, getToken, getUserAddresses } from '../../services/authApi'

const GUEST_ADDRESS_STORAGE_KEY = 'pcs_guest_checkout_address'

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

function mapSavedAddressToForm(saved, currentUser) {
  return {
    name: saved?.name || currentUser?.name || '',
    email: currentUser?.email || '',
    phone: saved?.phone || currentUser?.phone || '+974 ',
    area: saved?.area || saved?.city || '',
    zone: saved?.zone || '',
    street: saved?.street || '',
    building: saved?.building || '',
    unit: saved?.unit || '',
    instructions: saved?.instructions || '',
    city: saved?.city || saved?.area || 'Doha',
    state: saved?.state || saved?.area || 'Doha',
    country: saved?.country || 'Qatar',
    type: saved?.type || 'Home',
    deliveryQuote: null,
  }
}

export default function DeliveryAddressSection({
  selectedAddress,
  onSelectAddress,
  deliveryMethod = 'standard',
}) {
  const { isArabic } = useLanguage()
  const { currentUser } = useStore()
  const address = selectedAddress || EMPTY_ADDRESS
  const isPickup = deliveryMethod === 'pickup'

  const [savedAddresses, setSavedAddresses] = useState([])
  const [loadingAddresses, setLoadingAddresses] = useState(true)
  const [selectedSavedId, setSelectedSavedId] = useState('')
  const [isAddingNew, setIsAddingNew] = useState(false)
  const [savingNewAddress, setSavingNewAddress] = useState(false)
  const [addressFeedback, setAddressFeedback] = useState('')
  const [addressError, setAddressError] = useState('')

  const [deliveryQuote, setDeliveryQuote] = useState(null)
  const [quoteError, setQuoteError] = useState('')
  const [quoteLoading, setQuoteLoading] = useState(false)

  const update = (key) => (event) => {
    setAddressError('')
    setAddressFeedback('')
    onSelectAddress((prev) => ({ ...(prev || EMPTY_ADDRESS), [key]: event.target.value }))
  }

  // Auto-fetch saved addresses only if a user session token exists; otherwise load guest address from localStorage
  useEffect(() => {
    if (!getToken()) {
      setSavedAddresses([])
      setIsAddingNew(true)
      setLoadingAddresses(false)
      try {
        const savedGuest = localStorage.getItem(GUEST_ADDRESS_STORAGE_KEY)
        if (savedGuest) {
          const parsed = JSON.parse(savedGuest)
          if (parsed && typeof parsed === 'object') {
            onSelectAddress((prev) => ({
              ...EMPTY_ADDRESS,
              ...parsed,
              ...(prev?.name ? { name: prev.name } : {}),
              deliveryQuote: null,
            }))
          }
        }
      } catch {
        // ignore storage errors
      }
      return
    }
    let active = true
    setLoadingAddresses(true)
    getUserAddresses()
      .then((list) => {
        if (!active) return
        const rows = Array.isArray(list) ? list : []
        setSavedAddresses(rows)
        if (rows.length > 0) {
          const picked = rows.find((a) => a.isDefault) || rows[0]
          const pickedId = picked._id || picked.id || ''
          setSelectedSavedId(String(pickedId))
          setIsAddingNew(false)
          onSelectAddress((prev) => ({
            ...mapSavedAddressToForm(picked, currentUser),
            email: prev?.email || currentUser?.email || '',
          }))
        } else {
          setIsAddingNew(true)
        }
      })
      .catch(() => {
        if (active) setIsAddingNew(true)
      })
      .finally(() => {
        if (active) setLoadingAddresses(false)
      })
    return () => {
      active = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentUser?._id, currentUser?.email])

  // Persist guest address locally so returning customers don't have to retype
  useEffect(() => {
    if (getToken()) return
    try {
      const { deliveryQuote: _ignored, ...rest } = address
      if (rest.name || rest.phone || rest.email || rest.area || rest.street) {
        localStorage.setItem(GUEST_ADDRESS_STORAGE_KEY, JSON.stringify(rest))
      }
    } catch {
      // ignore storage errors
    }
  }, [address])

  // Fetch Qatar delivery quote whenever Area & Zone change (debounced for fast typing)
  useEffect(() => {
    if (isPickup || !address.area?.trim() || !address.zone?.trim()) {
      setDeliveryQuote(null)
      setQuoteError('')
      onSelectAddress((previous) => ({ ...previous, deliveryQuote: null }))
      return
    }

    let active = true
    const timer = setTimeout(() => {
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
    }, 250)

    return () => {
      active = false
      clearTimeout(timer)
    }
  }, [address.area, address.zone, isPickup, onSelectAddress])

  const handleSelectSavedAddress = (saved) => {
    const idStr = String(saved._id || saved.id || '')
    setSelectedSavedId(idStr)
    setIsAddingNew(false)
    setAddressError('')
    setAddressFeedback('')
    onSelectAddress(mapSavedAddressToForm(saved, currentUser))
  }

  const handleStartNewAddress = () => {
    setSelectedSavedId('')
    setIsAddingNew(true)
    setAddressError('')
    setAddressFeedback('')
    onSelectAddress({
      ...EMPTY_ADDRESS,
      name: currentUser?.name || address.name || '',
      email: currentUser?.email || address.email || '',
      phone: currentUser?.phone || address.phone || '+974 ',
    })
  }

  const handleSaveNewAddressToAccount = async () => {
    if (!address.area?.trim() || !address.zone?.trim() || !address.street?.trim() || !address.building?.trim()) {
      setAddressError(
        isArabic
          ? 'يرجى إدخال المنطقة ورقم المنطقة والشارع والمبنى قبل الحفظ.'
          : 'Please fill in Area, Zone, Street, and Building before saving.'
      )
      return
    }
    try {
      setSavingNewAddress(true)
      setAddressError('')
      const res = await addUserAddress({
        name: address.name || currentUser?.name || '',
        phone: address.phone || currentUser?.phone || '',
        area: address.area.trim(),
        zone: address.zone.trim(),
        street: address.street.trim(),
        building: address.building.trim(),
        unit: (address.unit || '').trim(),
        instructions: (address.instructions || '').trim(),
        city: address.area.trim(),
        state: 'Doha',
        postalCode: address.zone.trim(),
        country: 'Qatar',
        type: address.type || 'Home',
        isDefault: savedAddresses.length === 0,
      })

      const nextList = Array.isArray(res?.addresses) ? res.addresses : []
      const created = res?.address || nextList[nextList.length - 1]
      if (nextList.length > 0) {
        setSavedAddresses(nextList)
      }
      if (created) {
        setSelectedSavedId(String(created._id || created.id || ''))
      }
      setIsAddingNew(false)
      setAddressFeedback(
        isArabic
          ? 'تم حفظ العنوان في حسابك وتحديده لهذا الطلب.'
          : 'New address saved to your account and selected for this order.'
      )
    } catch (err) {
      setAddressError(err?.message || 'Could not save address to your account.')
    } finally {
      setSavingNewAddress(false)
    }
  }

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
      {/* Section Header + Change / Add New Address Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2.5">
          <span className="w-6 h-6 rounded-full bg-action-red text-white font-bold text-[13px] flex items-center justify-center">
            1
          </span>
          <h2 className="text-[17px] sm:text-[18px] font-bold text-charcoal">
            {isArabic ? 'بيانات العميل والتوصيل' : 'Customer & Delivery Details'}
          </h2>
        </div>

        {!isPickup && savedAddresses.length > 0 && (
          <div className="flex items-center gap-2">
            {isAddingNew ? (
              <button
                type="button"
                onClick={() => handleSelectSavedAddress(savedAddresses.find((a) => a.isDefault) || savedAddresses[0])}
                style={{ minHeight: '34px', minWidth: 'auto' }}
                className="px-3 py-1.5 rounded-lg border border-border bg-soft-grey hover:bg-gray-200/70 text-[12px] font-bold text-charcoal transition-colors cursor-pointer"
              >
                {isArabic ? 'اختيار عنوان محفوظ' : 'Use Saved Address'}
              </button>
            ) : (
              <button
                type="button"
                onClick={handleStartNewAddress}
                style={{ minHeight: '34px', minWidth: 'auto' }}
                className="px-3 py-1.5 rounded-lg border border-action-red/40 bg-red-50/70 hover:bg-action-red hover:text-white text-[12px] font-bold text-action-red transition-colors cursor-pointer"
              >
                {isArabic ? '+ تغيير / إضافة عنوان جديد' : '+ Change / Add New Address'}
              </button>
            )}
          </div>
        )}
      </div>

      {/* Saved Addresses Quick Selector (Existing Addresses) */}
      {!isPickup && (
        <div className="mb-4">
          {loadingAddresses ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 animate-pulse">
              <div className="h-20 rounded-xl bg-soft-grey" />
              <div className="h-20 rounded-xl bg-soft-grey hidden sm:block" />
            </div>
          ) : savedAddresses.length > 0 ? (
            <div className="space-y-2">
              <div className="text-[11.5px] font-bold uppercase tracking-wider text-muted-text">
                {isArabic ? 'العناوين المحفوظة (اختر للتوصيل)' : 'Saved Addresses (Click to Select)'}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {savedAddresses.map((saved) => {
                  const idStr = String(saved._id || saved.id || '')
                  const isSelected = !isAddingNew && selectedSavedId === idStr
                  const areaLabel = saved.area || saved.city || 'Doha'
                  const zoneLabel = saved.zone ? `Zone ${saved.zone}` : ''

                  return (
                    <button
                      key={idStr}
                      type="button"
                      onClick={() => handleSelectSavedAddress(saved)}
                      className={`text-start rounded-xl border p-3 transition-all cursor-pointer flex items-start gap-2.5 ${
                        isSelected
                          ? 'border-2 border-action-red bg-red-50/40 shadow-2xs'
                          : 'border-border bg-[#F8FAFC] hover:bg-white hover:border-gray-300'
                      }`}
                    >
                      <span
                        className={`mt-0.5 w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                          isSelected ? 'border-action-red bg-white' : 'border-gray-300 bg-white'
                        }`}
                      >
                        {isSelected && <span className="w-2 h-2 rounded-full bg-action-red" />}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-[12.5px] font-bold text-charcoal truncate">
                            {saved.name || currentUser?.name || 'Customer'}
                          </span>
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-white border border-border text-charcoal">
                            {saved.type || 'Home'}
                          </span>
                          {saved.isDefault && (
                            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                              {isArabic ? 'افتراضي' : 'Default'}
                            </span>
                          )}
                        </div>
                        <p className="text-[11.5px] text-muted-text mt-1 line-clamp-2 leading-snug">
                          {[saved.building, saved.street, areaLabel, zoneLabel].filter(Boolean).join(', ')}
                        </p>
                        {saved.phone && (
                          <p className="text-[11px] text-gray-500 mt-0.5" dir="ltr">
                            {saved.phone}
                          </p>
                        )}
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          ) : null}
        </div>
      )}

      {addressFeedback && (
        <div className="mb-3 rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2 text-[12px] font-semibold text-emerald-700">
          {addressFeedback}
        </div>
      )}
      {addressError && (
        <div className="mb-3 rounded-xl bg-red-50 border border-red-200 px-3.5 py-2 text-[12px] font-semibold text-action-red">
          {addressError}
        </div>
      )}

      {/* Editable Address & Customer Details Form */}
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

      {/* Address label selector (and Save button only for signed-in legacy accounts) */}
      {!isPickup && isAddingNew && (
        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-gray-600">
              {isArabic ? 'تصنيف العنوان:' : 'Address Label:'}
            </span>
            {['Home', 'Office', 'Other'].map((label) => (
              <button
                key={label}
                type="button"
                onClick={() => onSelectAddress((prev) => ({ ...(prev || EMPTY_ADDRESS), type: label }))}
                style={{ minHeight: '30px', minWidth: 'auto' }}
                className={`px-2.5 py-1 rounded-md text-[11.5px] font-bold border transition-colors cursor-pointer ${
                  (address.type || 'Home') === label
                    ? 'bg-charcoal text-white border-charcoal'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {Boolean(getToken()) && (
            <button
              type="button"
              disabled={savingNewAddress}
              onClick={handleSaveNewAddressToAccount}
              style={{ minHeight: '36px', minWidth: 'auto' }}
              className="px-4 py-1.5 rounded-lg bg-charcoal hover:bg-action-red text-white text-[12px] font-bold transition-colors cursor-pointer disabled:opacity-60"
            >
              {savingNewAddress
                ? (isArabic ? 'جاري الحفظ...' : 'Saving Address...')
                : (isArabic ? 'حفظ واستخدام هذا العنوان' : 'Save & Use This Address')}
            </button>
          )}
        </div>
      )}

      {!isPickup && (
        <p className="mt-3 text-xs leading-5 text-muted-text">
          {isArabic
            ? 'سيقوم فريق المتجر بترتيب التوصيل إلى عنوانك وتحديث حالة الطلب يدوياً.'
            : 'Our store team will coordinate delivery to your saved address and update your order status.'}
        </p>
      )}
      {!isPickup && (quoteLoading || deliveryQuote || (address.area && address.zone && !quoteError)) && (
        <p className="mt-2 text-sm font-semibold text-emerald-700" role="status">
          {quoteLoading
            ? (isArabic ? 'جارٍ التحقق من تفاصيل التوصيل…' : 'Checking delivery details…')
            : deliveryQuote
            ? `${isArabic ? 'رسوم التوصيل:' : 'Delivery fee:'} QAR ${deliveryQuote.fee}${deliveryQuote.window ? ` · ${deliveryQuote.window}` : ''}`
            : (isArabic ? 'التوصيل المباشر من المتجر متاح — سيتم تنسيق التسليم معك بعد تأكيد الطلب.' : 'Store-managed delivery available — our team will deliver to this address and update order status.')}
        </p>
      )}
    </section>
  )
}
