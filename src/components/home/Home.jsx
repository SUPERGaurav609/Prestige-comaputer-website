import HeroBanner from './components/HeroBanner'
import FeaturedProducts from './components/FeaturedProducts'
import TrustStrip from './components/TrustStrip'
import TopBrands from './components/TopBrands'
import Testimonials from './components/Testimonials'

export default function Home({
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
}) {
  return (
    <div className="home-page">
      {/* Lead with the active campaign, then immediately show live products. */}
      <HeroBanner />
      <FeaturedProducts
        wishlistIds={wishlistIds}
        onToggleWishlist={onToggleWishlist}
        onAddToCart={onAddToCart}
      />
      <TrustStrip />
      <TopBrands />
      <Testimonials />
    </div>
  )
}
