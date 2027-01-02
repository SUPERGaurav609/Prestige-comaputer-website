'use client'

import { useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useStore } from '../../context/StoreContext'
import { getToken } from '../../services/authApi'
import ProfileHeroBanner from './ProfileHeroBanner'
import { ProfilePageSkeleton } from '../common/SkeletonLoaders'
import ProfileSidebar from './ProfileSidebar'
import ProfilePersonalTab from './ProfilePersonalTab'
import ProfileOrdersTab from './ProfileOrdersTab'
import ProfileCartTab from './ProfileCartTab'
import ProfileWishlistTab from './ProfileWishlistTab'
import ProfileAddressesTab from './ProfileAddressesTab'
import ProfileSecurityTab from './ProfileSecurityTab'
import ProfileNotificationsTab from './ProfileNotificationsTab'

const VALID_TABS = ['personal', 'orders', 'cart', 'wishlist', 'addresses', 'security', 'notifications']

export default function ProfileView() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { currentUser, isLoggingOut } = useStore()
  const tabParam = searchParams?.get('tab') || ''
  const initialTab = VALID_TABS.includes(tabParam) ? tabParam : 'personal'

  const [activeTab, setActiveTab] = useState(initialTab)
  const [authChecked, setAuthChecked] = useState(false)

  useEffect(() => {
    if (isLoggingOut) return
    const token = getToken()
    if (!token && !currentUser) {
      if (tabParam === 'cart') {
        router.replace('/cart')
      } else if (tabParam === 'wishlist') {
        router.replace('/wishlist')
      } else {
        router.replace('/track-order')
      }
      return
    }
    setAuthChecked(true)
  }, [currentUser, isLoggingOut, router, tabParam])

  useEffect(() => {
    if (tabParam && VALID_TABS.includes(tabParam)) {
      setActiveTab(tabParam)
    }
  }, [tabParam])

  const handleSelectTab = (nextTab) => {
    if (!VALID_TABS.includes(nextTab)) return
    setActiveTab(nextTab)
    router.replace(nextTab === 'personal' ? '/profile' : `/profile?tab=${nextTab}`, { scroll: false })
  }

  if (!authChecked) {
    return <ProfilePageSkeleton />
  }

  return (
    <div className="w-full bg-soft-grey min-h-screen text-charcoal">
      {/* 1. Profile Top Ambient Banner */}
      <ProfileHeroBanner activeTab={activeTab} onSelectTab={handleSelectTab} />

      {/* 2. Main Two-Column Layout */}
      <main className="max-w-[1450px] mx-auto px-4 lg:px-6 py-6 sm:py-8">
        <div className="flex flex-col lg:flex-row gap-6 sm:gap-7 items-start">
          {/* Left Column: Sidebar Navigation */}
          <ProfileSidebar activeTab={activeTab} onSelectTab={handleSelectTab} />

          {/* Right Column: Active Tab Content */}
          <section className="flex-1 min-w-0 w-full" aria-label="Profile Details">
            {activeTab === 'personal' && <ProfilePersonalTab />}
            {activeTab === 'orders' && <ProfileOrdersTab />}
            {activeTab === 'cart' && <ProfileCartTab />}
            {activeTab === 'wishlist' && <ProfileWishlistTab />}
            {activeTab === 'addresses' && <ProfileAddressesTab />}
            {activeTab === 'security' && <ProfileSecurityTab />}
            {activeTab === 'notifications' && <ProfileNotificationsTab />}
          </section>
        </div>
      </main>
    </div>
  )
}
