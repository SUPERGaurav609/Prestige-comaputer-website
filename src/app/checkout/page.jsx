import CheckoutView from '../../components/checkout/CheckoutView'

export const metadata = {
  title: 'Checkout | Complete Your Order | Prestige Computers',
  description:
    'Secure guest checkout for in-stock computers, laptops, and accessories from Prestige Computers in Doha, Qatar.',
  alternates: {
    canonical: '/checkout',
  },
}

export default function CheckoutPage() {
  return <CheckoutView />
}
