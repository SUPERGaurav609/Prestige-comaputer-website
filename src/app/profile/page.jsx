import { Suspense } from 'react'
import ProfileView from '../../components/profile/ProfileView'
import { ProfilePageSkeleton } from '../../components/common/SkeletonLoaders'

export const metadata = {
  title: 'My Account & Orders | Prestige Computers',
  description:
    'Manage your Prestige Computers customer profile, orders, saved Qatar addresses, and security settings.',
  alternates: {
    canonical: '/profile',
  },
}

export default function ProfilePage() {
  return (
    <Suspense fallback={<ProfilePageSkeleton />}>
      <ProfileView />
    </Suspense>
  )
}
