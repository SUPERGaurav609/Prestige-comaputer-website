'use client'

import CartItemsList from '../cart/CartItemsList'
import OrderSummary from '../cart/OrderSummary'
import CartTrustBadges from '../cart/CartTrustBadges'
import { useStore } from '../../context/StoreContext'

export default function ProfileCartTab() {
  const { cartCount } = useStore()

  return (
    <div className="bg-white rounded-2xl border border-border p-5 sm:p-7 shadow-2xs space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-border">
        <div>
          <h2 className="text-[18px] sm:text-[19px] font-bold text-charcoal">
            My Shopping Cart
          </h2>
          <p className="text-[12.5px] text-muted-text mt-0.5">
            {cartCount > 0
              ? `${cartCount} ${cartCount === 1 ? 'item' : 'items'} ready for checkout or quote review.`
              : 'Review your selected computers and hardware accessories before placing an order.'}
          </p>
        </div>
      </div>

      <div className="flex flex-col xl:flex-row gap-6 items-start">
        <div className="w-full xl:flex-1 min-w-0">
          <CartItemsList />
        </div>
        <div className="w-full xl:w-[340px] xl:shrink-0">
          <OrderSummary />
        </div>
      </div>

      <CartTrustBadges />
    </div>
  )
}
