export const BACKEND_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000';
export const API_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

export const FALLBACK_FLYERS = [
];

/**
 * Check if a flyer has passed its validity / expiry date
 */
export function isFlyerExpired(flier) {
  if (!flier) return true;
  if (flier.isBanner) return flier.isActive === false || flier.isExpired === true;
  const now = Date.now()
  const parseQatarDate = (value, endOfDay) => {
    if (!value) return NaN
    if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
      return new Date(`${value}T${endOfDay ? '23:59:59.999' : '00:00:00'}+03:00`).getTime()
    }
    return new Date(value).getTime()
  }
  const startsAt = flier.validFrom ? parseQatarDate(flier.validFrom, false) : -Infinity
  const endsAt = flier.validUntil ? parseQatarDate(flier.validUntil, true) : NaN
  return Boolean(
    flier.isActive === false ||
    startsAt > now ||
    !Number.isFinite(endsAt) ||
    endsAt < now ||
    flier.isExpired === true
  )
}

/**
 * Resolve full flyer cover image URL
 */
export function getFlyerImageUrl(imagePath) {
  if (!imagePath) return '/banner/product.png';
  if (
    imagePath.startsWith('http://') ||
    imagePath.startsWith('https://') ||
    imagePath.startsWith('data:')
  ) {
    return imagePath;
  }
  const cleanPath = imagePath.startsWith('/') ? imagePath : `/${imagePath}`;
  if (cleanPath.startsWith('/uploads/')) {
    return `${BACKEND_URL}${cleanPath}`;
  }
  return cleanPath;
}

const DEFAULT_FETCH_TIMEOUT_MS = 12000;

async function fetchWithTimeout(url, options = {}, timeoutMs = DEFAULT_FETCH_TIMEOUT_MS) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      ...options,
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Fetch active weekly flyers from backend REST API
 */
export async function getWeeklyFlyers(params = {}) {
  try {
    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        searchParams.append(key, String(value));
      }
    });

    const query = searchParams.toString();
    const res = await fetchWithTimeout(`${API_URL}/flyers${query ? `?${query}` : ''}`, {
      cache: 'no-store',
    });

    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const result = await res.json();
    const flyers = result?.data?.flyers;
    return Array.isArray(flyers) ? flyers.filter((flyer) => !isFlyerExpired(flyer)) : FALLBACK_FLYERS;
  } catch (err) {
    console.warn('⚠️ Flyer API fetch note (using fallback):', err.message);
    return FALLBACK_FLYERS;
  }
}

export async function getFlyerById(id, { includeProducts = false } = {}) {
  const query = includeProducts ? '?includeProducts=true' : '';
  const res = await fetchWithTimeout(`${API_URL}/flyers/${encodeURIComponent(id)}${query}`, {
    cache: 'no-store',
  })
  if (!res.ok) throw new Error(`Flyer request failed (${res.status})`)
  const result = await res.json()
  return result?.data || null
}
