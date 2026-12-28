'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import CheckoutStepper from './CheckoutStepper'
import DeliveryAddressSection from './DeliveryAddressSection'
import DeliveryMethodSection from './DeliveryMethodSection'
import CheckoutOrderSummary from './CheckoutOrderSummary'
import CheckoutSuccessModal from './CheckoutSuccessModal'
import { FullscreenLoader } from '../common/BrandLoader'
import { CheckoutSkeleton } from '../common/SkeletonLoaders'
import { useStore } from '../../context/StoreContext'
import { getToken } from '../../services/authApi'
import { createOrder } from '../../services/orderApi'
import { useLanguage } from '../../context/LanguageContext'
import { formatCurrency } from '../../utils/formatCurrency'

export default function CheckoutView() {
  const router = useRouter()
  const { cartItems, removeFromCart, clearCart, currentUser, isLoggingOut, refreshUnreadNotifications } = useStore()
  const { isArabic, language } = useLanguage()
  const [authReady, setAuthReady] = useState(false)
  const [selectedAddress, setSelectedAddress] = useState({
    name: '', email: '', phone: '+974 ', area: '', zone: '', street: '', building: '', unit: '', instructions: '',
  })

  // Require registered/logged-in account before booking/checkout
  useEffect(() => {
    if (isLoggingOut) return
    const token = getToken()
    if (!currentUser && !token) {
      router.replace('/register?next=/checkout')
      return
    }
    setAuthReady(true)
  }, [currentUser, isLoggingOut, router])

  // Prefill name, email, and phone automatically if signed in
  useEffect(() => {
    if (!currentUser) return
    setSelectedAddress((prev) => ({
      ...prev,
      name: prev.name || currentUser.name || '',
      email: prev.email || currentUser.email || '',
      phone:
        prev.phone && prev.phone.trim() !== '+974'
          ? prev.phone
          : currentUser.phone || '+974 ',
    }))
  }, [currentUser])
  const [deliveryMethod, setDeliveryMethod] = useState('standard') // 'standard' | 'express' | 'pickup'
  const [selectedPayment, setSelectedPayment] = useState('cod')
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false)
  const [isPlacingOrder, setIsPlacingOrder] = useState(false)
  const [orderError, setOrderError] = useState('')
  const [placedOrderDetails, setPlacedOrderDetails] = useState(null)

  const selectedItems = Array.isArray(cartItems) ? cartItems.filter((c) => c.selected !== false) : []
  const selectedCount = selectedItems.reduce((acc, it) => acc + (it.quantity || 1), 0)

  if (!authReady) {
    return <CheckoutSkeleton />
  }

  const handleDeliveryMethodChange = (method) => {
    setDeliveryMethod(method)
    setSelectedPayment(method === 'pickup' ? 'pickup' : 'cod')
  }

  const handlePlaceOrder = async (summaryData) => {
    if (!currentUser && !getToken()) {
      router.replace('/register?next=/checkout')
      return
    }

    // 1. Cart must contain items
    const itemsToOrder = summaryData?.items || []
    if (!itemsToOrder || itemsToOrder.length === 0) {
      setOrderError(
        isArabic
          ? 'سلة التسوق فارغة. يرجى إضافة منتجات قبل إتمام الطلب.'
          : 'Your shopping cart is empty. Please add products before placing an order.'
      )
      return
    }

    if (!selectedAddress?.name?.trim() || !selectedAddress?.email?.trim() || !selectedAddress?.phone?.trim()) {
      setOrderError(isArabic
        ? 'يرجى إدخال الاسم ورقم الهاتف والبريد الإلكتروني.'
        : 'Enter your name, mobile number and email to continue.')
      return
    }

    // 2. For delivery (standard), must have a valid delivery address
    if (deliveryMethod !== 'pickup') {
      if (!selectedAddress?.name || !selectedAddress?.email || !selectedAddress?.phone ||
          !selectedAddress?.area || !selectedAddress?.zone || !selectedAddress?.street ||
          !selectedAddress?.building) {
        setOrderError(
          isArabic
            ? 'يرجى تحديد أو إضافة عنوان التوصيل في قطر.'
            : 'Please select or add a delivery shipping address in Qatar.'
        )
        return
      }
    }

    setIsPlacingOrder(true)
    setOrderError('')

    try {
      const calcTotal = summaryData?.finalTotal || 0
      const calcSubtotal = summaryData?.subtotal || calcTotal
      const calcDelivery = summaryData?.deliveryCharge || 0
      const calcDiscount = summaryData?.totalDiscount || 0

      // Map payment methods cleanly for database
      const paymentMap = {
        cod: 'Cash on Delivery',
        pos: 'POS Terminal on Delivery',
        pickup: 'Showroom Collection & Pay',
      }
      if (!paymentMap[selectedPayment] || (deliveryMethod === 'pickup') !== (selectedPayment === 'pickup')) {
        setOrderError(isArabic ? 'يرجى اختيار طريقة دفع متاحة.' : 'Choose an available payment method.')
        return
      }

      const recipientName =
        selectedAddress?.name || (isArabic ? 'عميل برستيج' : 'Prestige Customer')
      const recipientPhone =
        selectedAddress?.phone || '+974 6691 9155'
      const streetAddress =
        deliveryMethod === 'pickup'
          ? 'Al-Mirqab Mall, Tower 1, Office 201, Doha'
          : [selectedAddress?.building, selectedAddress?.street, selectedAddress?.unit].filter(Boolean).join(', ')
      const city =
        deliveryMethod === 'pickup'
          ? 'Doha'
          : selectedAddress?.area || 'Doha'
      const state =
        deliveryMethod === 'pickup'
          ? 'Al Mirqab'
          : selectedAddress?.zone || 'Doha'
      const addressType =
        deliveryMethod === 'pickup'
          ? 'Showroom'
          : selectedAddress?.type || 'Home'

      const payload = {
        orderItems: itemsToOrder.map((it) => ({
          productId: it.id,
          name: it.name,
          title: it.name,
          image: it.image || '',
          price: it.price,
          quantity: it.quantity || 1,
          specs: it.specs || '',
          stockCode: it.stockCode || it.sku || '',
        })),
        customer: {
          name: recipientName,
          email: selectedAddress?.email || '',
          phone: recipientPhone,
        },
        shippingAddress: {
          name: recipientName,
          phone: recipientPhone,
          street: streetAddress,
          city,
          state,
          postalCode: '',
          country: selectedAddress?.country || 'Qatar',
          addressType,
          email: selectedAddress?.email || '',
          zone: deliveryMethod === 'pickup' ? '' : selectedAddress?.zone || '',
          area: deliveryMethod === 'pickup' ? '' : selectedAddress?.area || '',
          building: deliveryMethod === 'pickup' ? '' : selectedAddress?.building || '',
          unit: deliveryMethod === 'pickup' ? '' : selectedAddress?.unit || '',
          instructions: deliveryMethod === 'pickup' ? '' : selectedAddress?.instructions || '',
        },
        deliveryMethod,
        language,
        paymentMethod: paymentMap[selectedPayment] || 'Credit / Debit Card',
        itemsPrice: calcSubtotal,
        shippingPrice: calcDelivery,
        discountPrice: calcDiscount,
        couponCode: summaryData?.couponCode || '',
        coupon: summaryData?.appliedCoupon || null,
        totalPrice: calcTotal,
        notes: summaryData?.couponCode
          ? `Coupon applied: ${summaryData.couponCode} • Method: ${deliveryMethod}`
          : `Method: ${deliveryMethod}`,
      }

      const idempotencyKey = sessionStorage.getItem('pcs_checkout_idempotency') || crypto.randomUUID()
      sessionStorage.setItem('pcs_checkout_idempotency', idempotencyKey)
      const created = await createOrder(payload, idempotencyKey)
      setPlacedOrderDetails(created)
      refreshUnreadNotifications?.()

      // Clean up session coupon
      try {
        sessionStorage.removeItem('pcs_applied_coupon')
        sessionStorage.removeItem('pcs_checkout_idempotency')
      } catch {}

      // Remove checked-out items from cart, preserving any unselected items
      const orderedIds = itemsToOrder.map((it) => it.id)
      orderedIds.forEach((id) => removeFromCart(id))
      setIsSuccessModalOpen(true)
    } catch (err) {
      console.error('Order creation error:', err)
      setOrderError(
        err?.message ||
          (isArabic
            ? 'تعذر إتمام الطلب في الوقت الحالي. يرجى المحاولة مرة أخرى.'
            : 'Could not place order. Please try again.')
      )
    } finally {
      setIsPlacingOrder(false)
    }
  }

  return (
    <div className="bg-soft-grey min-h-screen pb-16 text-charcoal pt-4 sm:pt-6">
      <div className="max-w-[1450px] mx-auto px-4 lg:px-6">
        {/* Top Header: Title & 4-Step Stepper */}
        <CheckoutStepper currentStep={2} cartCount={selectedCount} />

        {/* Error notification if placement failed */}
        {orderError && (
          <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-[13px] text-action-red font-medium flex items-center justify-between">
            <div className="flex items-center gap-2">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-red-600 shrink-0" aria-hidden="true">
                <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
                <line x1="12" y1="9" x2="12" y2="13" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
              <span>{orderError}</span>
            </div>
            <button
              type="button"
              onClick={() => setOrderError('')}
              className="font-bold underline text-[12px] cursor-pointer"
            >
              {isArabic ? 'إغلاق' : 'Dismiss'}
            </button>
          </div>
        )}

        {/* 3. Main 2-Column Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mt-5">
          {/* Left Column: Delivery Address & Delivery Method (lg:col-span-7) */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            {/* 1. Delivery Address */}
            <DeliveryAddressSection
              selectedAddress={selectedAddress}
              onSelectAddress={setSelectedAddress}
              deliveryMethod={deliveryMethod}
            />

            {/* 2. Delivery Method */}
            <DeliveryMethodSection
              deliveryMethod={deliveryMethod}
              onSelectDeliveryMethod={handleDeliveryMethodChange}
            />
          </div>

          {/* Right Column: Order Summary & Place Order (lg:col-span-5) */}
          <div className="lg:col-span-5">
            <CheckoutOrderSummary
              deliveryMethod={deliveryMethod}
              deliveryQuote={selectedAddress?.deliveryQuote || null}
              onPlaceOrder={handlePlaceOrder}
            />
          </div>
        </div>
      </div>

      {/* Order Processing Fullscreen Loader */}
      {isPlacingOrder && (
        <FullscreenLoader
          isOpen={true}
          title={isArabic ? 'جاري تأكيد وتجهيز الطلب...' : 'Placing Your Order...'}
          subtitle={
            isArabic
              ? 'تخصيص المخزون وإصدار الفاتورة الرسمية لنظام برستيج...'
              : 'Reserving hardware stock and generating official PCS invoice...'
          }
        />
      )}

      {/* Order Success Celebratory Modal */}
      <CheckoutSuccessModal
        isOpen={isSuccessModalOpen}
        onClose={() => setIsSuccessModalOpen(false)}
        orderNumber={placedOrderDetails?.orderNumber || ''}
        paymentMethod={placedOrderDetails?.paymentMethod || selectedPayment}
        paymentStatus={placedOrderDetails?.paymentStatus || 'Pending'}
        orderItems={placedOrderDetails?.orderItems || []}
        pricing={placedOrderDetails}
        trackEmail={placedOrderDetails?.customer?.email || selectedAddress?.email || ''}
        totalAmount={
          placedOrderDetails?.totalPrice
            ? formatCurrency(placedOrderDetails.totalPrice, isArabic)
            : isArabic
            ? '0 ر.ق'
            : 'QAR 0'
        }
        estimatedDelivery={
          placedOrderDetails?.estimatedDelivery ||
          (deliveryMethod === 'pickup'
            ? isArabic
              ? 'سيؤكد المتجر جاهزية الاستلام'
              : 'Pickup readiness will be confirmed by the store'
            : selectedAddress?.deliveryQuote?.window ||
              (isArabic
                ? 'وفقاً للمدة التقديرية المعروضة عند إتمام الطلب'
                : 'As estimated for your area at checkout'))
        }
        shippingAddress={placedOrderDetails?.shippingAddress || selectedAddress}
      />
    </div>
  )
}
