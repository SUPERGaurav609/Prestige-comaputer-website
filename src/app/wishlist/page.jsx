import { redirect } from 'next/navigation'

export default function WishlistRedirectPage() {
  redirect('/profile?tab=wishlist')
}
