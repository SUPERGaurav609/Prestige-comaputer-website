const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1'

export async function getDeliveryQuote(area, zone) {
  const params = new URLSearchParams({ area, zone })
  const response = await fetch(`${API_URL}/delivery/quote?${params}`, { cache: 'no-store' })
  const result = await response.json().catch(() => ({}))
  if (!response.ok) {
    if (response.status === 404) return null
    throw new Error(result.message || `Delivery quote request failed (${response.status})`)
  }
  return result.data
}
