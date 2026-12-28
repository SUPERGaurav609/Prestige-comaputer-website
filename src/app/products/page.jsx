import { Suspense } from 'react'
import AllProductsView from '../../components/products/AllProductsView'
import { ProductsCatalogSkeleton } from '../../components/common/SkeletonLoaders'
import { getProducts } from '../../services/productApi'

export const metadata = {
  title: 'All Products | Laptops, Desktops, Gaming PCs & Hardware',
  description:
    'Browse the complete range of laptops, desktops, workstations, accessories and components available in Doha, Qatar.',
  alternates: {
    canonical: '/products',
  },
  openGraph: {
    title: 'All Products | Prestige Computers Catalog',
    description:
      'Shop verified laptops, RTX gaming PCs and workstations in Doha, Qatar.',
    url: 'https://pcsdoha.net/products',
    images: ['/banner/product.png'],
  },
}

export default async function ProductsPage() {
  const data = await getProducts({ limit: 50 }).catch(() => ({ products: [] }))
  const products = data?.products || []

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Prestige Computers Catalog',
    description: 'Explore genuine laptops, gaming rigs and desktops available for purchase.',
    numberOfItems: products.length,
    itemListElement: products.map((prod, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'Product',
        name: prod.name || prod.title,
        description: `${prod.brand} ${prod.categoryName || prod.category?.name || 'Computer'}`,
        offers: {
          '@type': 'Offer',
          price: prod.price,
          priceCurrency: 'QAR',
          availability: prod.inStock && prod.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
        },
      },
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <Suspense fallback={<ProductsCatalogSkeleton />}>
        <AllProductsView initialProducts={products} />
      </Suspense>
    </>
  )
}