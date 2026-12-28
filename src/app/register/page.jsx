import CustomerAuthView from '../../components/auth/CustomerAuthView'

export const metadata = {
  title: 'Create Account | Prestige Computers',
  description: 'Register a Prestige Computers customer account for faster Doha checkout, order history, and synced wishlist.',
  alternates: { canonical: '/register' },
}

export default function RegisterPage() {
  return <CustomerAuthView mode="register" />
}
