import HeroBanner from './components/HeroBanner'
import LatestProductsSlider from './components/LatestProductsSlider'
import BrandMarquee from './components/BrandMarquee'
import CategoryStrip from './components/CategoryStrip'
import DualPromoBanners from './components/DualPromoBanners'
import FeaturedProducts from './components/FeaturedProducts'
import Testimonials from './components/Testimonials'
import ScrollReveal from '../common/ScrollReveal'

export default function Home({
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
}) {
  return (
    <div className="home-page bg-white">
      {/* Category shortcut strip followed by live campaign banner and catalog sections. */}
      <div className="border-b border-slate-100">
        <CategoryStrip />
      </div>
      <HeroBanner />
      <FeaturedProducts
        wishlistIds={wishlistIds}
        onToggleWishlist={onToggleWishlist}
        onAddToCart={onAddToCart}
      />
      <LatestProductsSlider
        wishlistIds={wishlistIds}
        onToggleWishlist={onToggleWishlist}
        onAddToCart={onAddToCart}
      />
      <ScrollReveal delay={80}>
        <DualPromoBanners />
      </ScrollReveal>
      <BrandMarquee />
      <ScrollReveal>
        <Testimonials />
      </ScrollReveal>
    </div>
  )
}
