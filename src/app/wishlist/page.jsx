import WishlistView from '../../components/wishlist/WishlistView'

export const metadata = {
  title: 'My Wishlist | Prestige Computers (PCS)',
  description:
    'Save laptops, gaming desktops, monitors and IT accessories in your guest wishlist, then checkout directly.',
  alternates: {
    canonical: '/wishlist',
  },
  openGraph: {
    title: 'My Wishlist | Prestige Computers',
    description:
      'Manage your saved laptops, gaming desktops, monitors, and IT accessories with Prestige Computers.',
    url: 'https://pcsdoha.net/wishlist',
    siteName: 'Prestige Computers',
    locale: 'en_QA',
    type: 'website',
  },
}

export default function WishlistPage() {
  return <WishlistView />
}
