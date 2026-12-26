import HeroBanner from './components/HeroBanner'
import BrandMarquee from './components/BrandMarquee'
import CategoryStrip from './components/CategoryStrip'
import TopBrands from './components/TopBrands'
import DualPromoBanners from './components/DualPromoBanners'
import FeaturedProducts from './components/FeaturedProducts'
import TrustStrip from './components/TrustStrip'
import Testimonials from './components/Testimonials'
import ScrollReveal from '../common/ScrollReveal'

export default function Home({
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
}) {
  return (
    <div className="home-page bg-white">
      {/* Campaign, category, and brand entry points lead into the live product catalog. */}
      <HeroBanner />
      <div className="border-b border-slate-100">
        <CategoryStrip />
      </div>
      <BrandMarquee />
      <FeaturedProducts
        wishlistIds={wishlistIds}
        onToggleWishlist={onToggleWishlist}
        onAddToCart={onAddToCart}
      />
      <ScrollReveal delay={80}>
        <DualPromoBanners />
      </ScrollReveal>
      <ScrollReveal delay={80}>
        <TopBrands />
      </ScrollReveal>
      <ScrollReveal>
        <TrustStrip />
      </ScrollReveal>
      <ScrollReveal>
        <Testimonials />
      </ScrollReveal>
    </div>
  )
}
