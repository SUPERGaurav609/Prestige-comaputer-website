import Link from 'next/link'
import { getActiveCategories, getCategoryImageUrl } from '../../services/categoryApi'

export const metadata = {
  title: 'All Computer Categories | Laptops, Desktops, Gaming PCs & Hardware',
  description:
    'Explore product categories at Prestige Computers (PCS Doha), including laptops, desktops, gaming PCs, monitors, and accessories.',
  keywords: [
    'computer categories',
    'laptops qatar',
    'desktops doha',
    'gaming pcs',
    'monitors',
    'workstations',
    'prestige computers doha',
  ],
  alternates: {
    canonical: '/categories',
  },
}

export default async function CategoriesPage() {
  // Fetch dynamic categories from backend API
  const liveCategories = await getActiveCategories()
  const categories = Array.isArray(liveCategories)
    ? liveCategories.filter((category) => {
        const categoryText = [
          category.name,
          category.title,
          category.slug,
          category.description,
          category.desc,
        ]
          .filter(Boolean)
          .join(' ')
        return !/\b(rental|rentals|renting|rent|leasing|lease)\b|تأجير|استئجار|الإيجار/i.test(categoryText)
      })
    : []

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Computer & Hardware Categories',
    description:
      'Explore product categories including Laptops, Desktops, Gaming PCs, Monitors, and Accessories available to purchase.',
    url: 'https://pcsdoha.net/categories',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: categories.map((cat, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: cat.name,
        url: `https://pcsdoha.net/products?category=${cat.slug}`,
      })),
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="bg-[#f8f9fa] min-h-screen py-8 lg:py-12">
        <div className="max-w-[1380px] mx-auto px-4 lg:px-6">
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="mb-4 text-[12.5px] text-muted-text">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:text-action-red transition-colors">
                  Home
                </Link>
              </li>
              <li>/</li>
              <li className="font-semibold text-charcoal">Categories</li>
            </ol>
          </nav>

          {/* Hero Banner Header */}
          <div className="relative overflow-hidden rounded-2xl bg-white text-charcoal p-7 sm:p-10 mb-8 border border-border">
            <div className="relative z-10 max-w-2xl">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-soft-grey text-muted-text text-[11.5px] font-semibold uppercase tracking-wider mb-3">
                Prestige Computers Catalog
              </span>
              <h1 className="text-[28px] sm:text-[38px] font-bold tracking-[-0.02em] leading-tight">
                Explore All Computer <span className="text-action-red">Categories</span>
              </h1>
              <p className="mt-2.5 text-[14px] sm:text-[15px] text-muted-text leading-relaxed">
                Browse dedicated product listings for the system that fits your needs, with item-specific specifications and warranty details.
              </p>
            </div>
          </div>

          {/* Categories Grid */}
          <section aria-label="All Categories Grid">
            {categories.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {categories.map((cat) => {
                  const id = cat.slug || cat._id
                  const title = cat.name || cat.title
                  const count =
                    typeof cat.productCount === 'number'
                      ? `${cat.productCount} ${cat.productCount === 1 ? 'Product' : 'Products'}`
                      : `${cat.count || 0} Products`
                  const desc = cat.description || cat.desc
                  const imageUrl = cat.image ? getCategoryImageUrl(cat.image) : ''

                  return (
                    <div
                      key={id}
                      className="bg-white rounded-2xl border border-border p-6 shadow-sm hover:shadow-sm hover:border-action-red/35  transition-all duration-200 flex flex-col justify-between group"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="text-[12px] font-semibold text-muted-text">
                            {count}
                          </span>
                        </div>

                        {/* Title & Image row */}
                        <div className="flex items-center justify-between gap-3">
                          <h2 className="text-[19px] font-bold text-charcoal group-hover:text-action-red transition-colors leading-tight">
                            {title}
                          </h2>
                          {imageUrl && (
                            <div className="w-12 h-12 rounded-lg bg-soft-grey border border-border overflow-hidden shrink-0">
                              <img
                                src={imageUrl}
                                alt={title}
                                className="w-full h-full object-cover  transition-transform"
                              />
                            </div>
                          )}
                        </div>

                        {desc && (
                          <p className="mt-2 text-[13px] text-muted-text leading-relaxed">
                            {desc}
                          </p>
                        )}

                      </div>

                      {/* Category link */}
                      <div className="mt-6 pt-4 border-t border-[#f0f2f5] flex items-center justify-between gap-2">
                        <Link
                          href={`/products?category=${id}`}
                          className="min-h-11 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-action-red  text-white text-[12.5px] font-semibold shadow-sm transition-all cursor-pointer"
                        >
                          <span>Explore</span>
                          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M5 12h14M13 6l6 6-6 6" />
                          </svg>
                        </Link>
                      </div>
                    </div>
                  )
                })}
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-border p-12 text-center max-w-xl mx-auto shadow-sm">
                <div className="w-14 h-14 rounded-2xl bg-red-50 text-action-red flex items-center justify-center mx-auto mb-3.5">
                  <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <rect x="3" y="3" width="7" height="7" rx="1.5" />
                    <rect x="14" y="3" width="7" height="7" rx="1.5" />
                    <rect x="14" y="14" width="7" height="7" rx="1.5" />
                    <rect x="3" y="14" width="7" height="7" rx="1.5" />
                  </svg>
                </div>
                <h3 className="text-[17px] font-bold text-charcoal">No Categories Found</h3>
                <p className="text-[13px] text-muted-text mt-1 mb-5">
                  Categories will appear dynamically once added from the Admin Panel.
                </p>
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-action-red text-white text-[13px] font-semibold hover:bg-action-red transition-colors"
                >
                  Browse All Products
                </Link>
              </div>
            )}
          </section>

          <div className="mt-10 rounded-2xl bg-charcoal p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-5 text-white">
            <div>
              <h2 className="text-[20px] sm:text-[23px] font-bold">
                Buying computers for your business?
              </h2>
              <p className="mt-1 text-[13.5px] text-[#cbd5e1] max-w-xl">
                Contact our team for bulk supply and a tailored quote.
              </p>
            </div>
            <Link
              href="/contact"
              className="shrink-0 px-6 py-3 rounded-xl bg-white hover:bg-soft-grey text-charcoal font-bold text-[13.5px] shadow-sm transition-all cursor-pointer"
            >
              Request a Quote
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
