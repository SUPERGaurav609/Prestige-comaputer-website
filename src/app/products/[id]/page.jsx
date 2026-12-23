import ProductDetailsView from '../../../components/product-details/ProductDetailsView'
import { getProductByIdOrSlug } from '../../../services/productApi'
import { notFound } from 'next/navigation'

export const dynamicParams = true

export async function generateMetadata({ params }) {
  const resolvedParams = await params
  const id = resolvedParams?.id || ''
  const res = await getProductByIdOrSlug(id).catch(() => ({ product: null }))
  const matched = res?.product

  const productName = matched?.name || matched?.title || 'Product'
  const subtitle =
    matched?.description ||
    matched?.subtitle ||
    'View current catalog specifications, stock and pricing.'

  return {
    title: `${productName} | Buy Online | Prestige Computers`,
    description: subtitle,
    alternates: {
      canonical: `/products/${id}`,
    },
    openGraph: {
      title: `${productName} - Prestige Computers`,
      description: subtitle,
      url: `https://pcsdoha.net/products/${id}`,
    },
  }
}

export default async function ProductDetailPage({ params }) {
  const resolvedParams = await params
  const id = resolvedParams?.id || ''
  const res = await getProductByIdOrSlug(id)
  const matched = res?.product
  if (!matched) notFound()

  const stock = Number(matched.stock || 0)
  const inStock = stock > 0 && matched.inStock !== false && matched.status !== 'Out of Stock'
  const productData = {
    id: matched.slug || matched._id || id,
    _id: matched._id,
    slug: matched.slug,
    name: matched.name || matched.title || '',
    subtitle: matched.subtitle || '',
    brand: matched.brand || '',
    category: matched.categoryName || matched.category?.name || matched.categorySlug || '',
    categorySlug: matched.categorySlug || '',
    sku: matched.sku || '',
    stockCode: matched.sku || '',
    price: matched.price ?? null,
    originalPrice: matched.originalPrice ?? matched.comparePrice ?? null,
    discount: matched.discount || '',
    stock,
    inStock,
    status: matched.status || '',
    badge: '',
    image: matched.image || '',
    images: Array.isArray(matched.images) ? matched.images : [],
    specs: matched.specs || matched.specifications || {},
    customSpecs: Array.isArray(matched.customSpecs)
      ? matched.customSpecs
      : Array.isArray(matched.specifications)
        ? matched.specifications
        : [],
    description: matched.description || '',
    condition: matched.condition || '',
    preOwnedGrade: matched.preOwnedGrade || '',
    testedCondition: matched.testedCondition || '',
    knownDefects: matched.knownDefects || '',
    boxContents: matched.boxContents || '',
    warrantyProvider: matched.warrantyProvider || '',
    warranty: matched.warranty || '',
    returnsTerms: matched.returnsTerms || '',
    deliveryTerms: matched.deliveryTerms || '',
    relatedProducts: res?.relatedProducts || [],
  }

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: productData.name,
    description: productData.description || productData.subtitle,
    brand: {
      '@type': 'Brand',
      name: productData.brand,
    },
    offers: {
      '@type': 'Offer',
      price: productData.price,
      priceCurrency: 'QAR',
      availability:
        productData.inStock
          ? 'https://schema.org/InStock'
          : 'https://schema.org/OutOfStock',
      seller: {
        '@type': 'Organization',
        name: 'Prestige Computers',
      },
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <ProductDetailsView product={productData} />
    </>
  )
}
