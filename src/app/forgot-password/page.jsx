import CustomerAuthView from '../../components/auth/CustomerAuthView'

export const metadata = {
  title: 'Reset Password | Prestige Computers',
  description: 'Recover your Prestige Computers customer account password.',
  alternates: { canonical: '/forgot-password' },
}

export default function ForgotPasswordPage() {
  return <CustomerAuthView mode="forgot" />
}
