'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { getToken as getFcmToken, onMessage } from 'firebase/messaging'
import { useStore } from '../../context/StoreContext'
import {
  FIREBASE_VAPID_KEY,
  getFirebaseMessagingClient,
  hasFirebaseConfig,
} from '../../lib/firebaseClient'
import { registerFcmTokenApi } from '../../services/notificationApi'

export default function PushNotificationManager() {
  const { currentUser, refreshUnreadNotifications } = useStore()
  const [liveBanner, setLiveBanner] = useState(null)
  const registeredTokenRef = useRef('')
  const syncedUserIdRef = useRef('')
  const listenerAttachedRef = useRef(false)

  const syncTokenWithBackend = useCallback(async () => {
    try {
      if (typeof window === 'undefined' || !('Notification' in window) || !('serviceWorker' in navigator)) {
        return
      }
      if (!hasFirebaseConfig() || Notification.permission !== 'granted') {
        return
      }

      const swRegistration = await navigator.serviceWorker.register('/firebase-messaging-sw.js', {
        scope: '/',
      })
      const messaging = await getFirebaseMessagingClient()
      if (!messaging) return

      const fcmToken = await getFcmToken(messaging, {
        vapidKey: FIREBASE_VAPID_KEY,
        serviceWorkerRegistration: swRegistration,
      })

      const currentUserKey = currentUser?._id || 'guest'
      if (
        fcmToken &&
        (registeredTokenRef.current !== fcmToken || syncedUserIdRef.current !== currentUserKey)
      ) {
        const ok = await registerFcmTokenApi(fcmToken)
        if (ok) {
          registeredTokenRef.current = fcmToken
          syncedUserIdRef.current = currentUserKey
        }
      }

      if (!listenerAttachedRef.current) {
        listenerAttachedRef.current = true
        onMessage(messaging, (payload) => {
          const title = payload?.notification?.title || payload?.data?.title || 'Prestige Computers'
          const body = payload?.notification?.body || payload?.data?.body || ''
          const link = payload?.fcmOptions?.link || payload?.data?.link || '/profile?tab=notifications'

          refreshUnreadNotifications?.()
          setLiveBanner({ title, body, link, id: Date.now() })
        })
      }
    } catch (err) {
      console.warn('FCM setup skipped:', err?.message || err)
    }
  }, [currentUser?._id, refreshUnreadNotifications])

  // Request Google/Chrome native browser notification permission automatically on site visit
  useEffect(() => {
    if (typeof window === 'undefined' || !('Notification' in window) || !hasFirebaseConfig()) {
      return undefined
    }

    let cancelled = false

    const requestNativePermission = async () => {
      try {
        if (Notification.permission === 'granted') {
          await syncTokenWithBackend()
          return
        }
        if (Notification.permission === 'default') {
          const permission = await Notification.requestPermission()
          if (!cancelled && permission === 'granted') {
            await syncTokenWithBackend()
          }
        }
      } catch {
        // Fallback handled below on first interaction if browser requires user gesture
      }
    }

    const timer = setTimeout(requestNativePermission, 900)

    const onFirstInteraction = async () => {
      if (Notification.permission !== 'default') return
      try {
        if (sessionStorage.getItem('pcs_notif_prompt_attempted')) return
        sessionStorage.setItem('pcs_notif_prompt_attempted', '1')
        const permission = await Notification.requestPermission()
        if (!cancelled && permission === 'granted') {
          await syncTokenWithBackend()
        }
      } catch {
        // ignore
      }
    }

    window.addEventListener('pointerdown', onFirstInteraction, { once: true, passive: true })

    return () => {
      cancelled = true
      clearTimeout(timer)
      window.removeEventListener('pointerdown', onFirstInteraction)
    }
  }, [syncTokenWithBackend])

  // Re-bind already-granted FCM token when user logs in or signs up
  useEffect(() => {
    if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
      syncTokenWithBackend()
    }
  }, [currentUser?._id, syncTokenWithBackend])

  // Auto-hide foreground push banner after 6 seconds
  useEffect(() => {
    if (!liveBanner) return undefined
    const timer = setTimeout(() => setLiveBanner(null), 6000)
    return () => clearTimeout(timer)
  }, [liveBanner])

  if (!liveBanner) return null

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-20 right-4 z-[90] max-w-sm w-[calc(100vw-2rem)] bg-white border border-action-red/30 rounded-2xl shadow-2xl p-4 flex items-start gap-3 animate-in fade-in slide-in-from-top-2"
    >
      <div className="w-9 h-9 rounded-xl bg-red-50 text-action-red flex items-center justify-center shrink-0">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
        </svg>
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-[13px] font-bold text-charcoal leading-snug">{liveBanner.title}</p>
        {liveBanner.body && (
          <p className="text-[12px] text-muted-text mt-0.5 line-clamp-2">{liveBanner.body}</p>
        )}
        <div className="mt-2 flex items-center gap-3">
          <Link
            href={liveBanner.link || '/profile?tab=notifications'}
            onClick={() => setLiveBanner(null)}
            className="text-[11.5px] font-bold text-action-red hover:underline"
          >
            View Notification &rarr;
          </Link>
          <button
            type="button"
            onClick={() => setLiveBanner(null)}
            className="text-[11.5px] font-medium text-gray-400 hover:text-charcoal cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      </div>
    </div>
  )
}
