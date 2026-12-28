import CustomerAuthView from '../../components/auth/CustomerAuthView'

export const metadata = {
  title: 'Sign In | Prestige Computers',
  description: 'Sign in to your Prestige Computers customer account to manage orders, saved Qatar addresses, and wishlist.',
  alternates: { canonical: '/login' },
}

export default function LoginPage() {
  return <CustomerAuthView mode="login" />
}
