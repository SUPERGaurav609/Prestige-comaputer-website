'use client'

import WishlistItemsList from '../wishlist/WishlistItemsList'
import { useStore } from '../../context/StoreContext'

export default function ProfileWishlistTab() {
  const { wishlistIds } = useStore()

  return (
    <div className="bg-white rounded-2xl border border-border p-5 sm:p-7 shadow-2xs space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-border">
        <div>
          <h2 className="text-[18px] sm:text-[19px] font-bold text-charcoal">
            My Wishlist
          </h2>
          <p className="text-[12.5px] text-muted-text mt-0.5">
            {wishlistIds.length > 0
              ? `${wishlistIds.length} saved ${wishlistIds.length === 1 ? 'product' : 'products'} in your wishlist.`
              : 'Save laptops, gaming PCs, and hardware you want to review or order later.'}
          </p>
        </div>
      </div>

      <WishlistItemsList />
    </div>
  )
}
