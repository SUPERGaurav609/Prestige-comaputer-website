import AllProductsView from '../../components/products/AllProductsView'

export const metadata = {
  title: 'Shop All Products — Prestige Computers',
  description:
    'Browse our complete range of Laptops, Desktops, Workstations, Accessories, and Components.',
  alternates: {
    canonical: '/products',
  },
}

export default function ShopPage() {
  return <AllProductsView />
}
