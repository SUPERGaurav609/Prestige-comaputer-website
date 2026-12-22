import { redirect } from 'next/navigation'

export const metadata = {
  title: 'Track Order | Prestige Computers',
  description:
    'Track guest orders using your order number and checkout email.',
  alternates: {
    canonical: '/profile',
  },
}

export default function ProfilePage() {
  redirect('/track-order')
}
