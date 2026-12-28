import { API_URL, getToken } from './authApi'

function buildHeaders() {
  const token = getToken()
  if (!token) {
    throw new Error('Please log in to view notifications.')
  }
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  }
}

export async function getMyNotifications(type = 'all') {
  const params = new URLSearchParams()
  if (type && type !== 'all') params.set('type', type)

  const res = await fetch(`${API_URL}/notifications?${params.toString()}`, {
    method: 'GET',
    headers: buildHeaders(),
    cache: 'no-store',
  })
  const json = await res.json().catch(() => ({}))
  if (!res.ok) {
    throw new Error(json.message || 'Failed to load notifications')
  }
  return json.data || { notifications: [], unreadCount: 0 }
}

export async function getUnreadNotificationCount() {
  const token = getToken()
  if (!token) return 0

  const res = await fetch(`${API_URL}/notifications/unread-count`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
    },
    cache: 'no-store',
  })
  const json = await res.json().catch(() => ({}))
  if (!res.ok) return 0
  return Number(json?.data?.unreadCount || 0)
}

export async function markNotificationRead(id) {
  const res = await fetch(`${API_URL}/notifications/${id}/read`, {
    method: 'PATCH',
    headers: buildHeaders(),
  })
  const json = await res.json().catch(() => ({}))
  if (!res.ok) {
    throw new Error(json.message || 'Failed to mark notification as read')
  }
  return json.data
}

export async function markAllNotificationsRead() {
  const res = await fetch(`${API_URL}/notifications/read-all`, {
    method: 'PATCH',
    headers: buildHeaders(),
  })
  const json = await res.json().catch(() => ({}))
  if (!res.ok) {
    throw new Error(json.message || 'Failed to mark all notifications as read')
  }
  return json.data
}

export async function deleteMyNotification(id) {
  const res = await fetch(`${API_URL}/notifications/${id}`, {
    method: 'DELETE',
    headers: buildHeaders(),
  })
  const json = await res.json().catch(() => ({}))
  if (!res.ok) {
    throw new Error(json.message || 'Failed to remove notification')
  }
  return true
}

/**
 * Register or bind browser FCM token to current visitor/customer
 */
export async function registerFcmTokenApi(fcmToken) {
  if (!fcmToken) return false
  const jwt = getToken()
  const headers = {
    'Content-Type': 'application/json',
  }
  if (jwt) {
    headers.Authorization = `Bearer ${jwt}`
  }

  const res = await fetch(`${API_URL}/notifications/fcm-token`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ token: fcmToken }),
  })
  return res.ok
}
