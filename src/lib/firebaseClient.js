'use client'

import { initializeApp, getApp, getApps } from 'firebase/app'
import { getMessaging, getToken as getFcmToken, isSupported } from 'firebase/messaging'

export const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || '',
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || '',
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || '',
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || '',
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID || '',
}

export const FIREBASE_VAPID_KEY = process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY || ''

export function hasFirebaseConfig() {
  return Boolean(firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.messagingSenderId && FIREBASE_VAPID_KEY)
}

export async function getFirebaseMessagingClient() {
  if (typeof window === 'undefined' || !hasFirebaseConfig()) {
    return null
  }
  const supported = await isSupported().catch(() => false)
  if (!supported) {
    return null
  }
  const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig)
  return getMessaging(app)
}

/**
 * Acquire the browser FCM token cleanly (with a short timeout so auth submits never hang).
 */
export async function acquireBrowserFcmToken({ askPermission = false, timeoutMs = 2500 } = {}) {
  if (
    typeof window === 'undefined' ||
    !('Notification' in window) ||
    !('serviceWorker' in navigator) ||
    !hasFirebaseConfig()
  ) {
    return ''
  }

  const work = (async () => {
    try {
      if (Notification.permission === 'default' && askPermission) {
        await Notification.requestPermission()
      }
      if (Notification.permission !== 'granted') {
        return ''
      }
      const swRegistration = await navigator.serviceWorker.register('/firebase-messaging-sw.js', {
        scope: '/',
      })
      const messaging = await getFirebaseMessagingClient()
      if (!messaging) return ''
      const token = await getFcmToken(messaging, {
        vapidKey: FIREBASE_VAPID_KEY,
        serviceWorkerRegistration: swRegistration,
      })
      return token || ''
    } catch {
      return ''
    }
  })()

  return Promise.race([
    work,
    new Promise((resolve) => setTimeout(() => resolve(''), timeoutMs)),
  ])
}
