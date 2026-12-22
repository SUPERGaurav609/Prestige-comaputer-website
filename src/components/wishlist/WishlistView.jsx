'use client'

import { useStore } from '../../context/StoreContext'
import WishlistHeroBanner from './WishlistHeroBanner'
import WishlistItemsList from './WishlistItemsList'
import WishlistRecommendations from './WishlistRecommendations'
import { useLanguage } from '../../context/LanguageContext'

export default function WishlistView() {
  const { wishlistIds } = useStore()
  const { isArabic } = useLanguage()

  return (
    <div className="w-full max-w-full overflow-x-hidden bg-[#f8f9fa] min-h-screen" dir={isArabic ? 'rtl' : 'ltr'}>
      <WishlistHeroBanner />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <p className="mb-5 text-sm text-gray-600">
          {wishlistIds.length ? `${wishlistIds.length} saved products` : 'Save products here while browsing. No account needed.'}
        </p>
        <WishlistItemsList />
        <WishlistRecommendations />
      </main>
    </div>
  )
}
