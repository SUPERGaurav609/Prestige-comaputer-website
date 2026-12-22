import { NextResponse } from 'next/server'
import { companyInfo } from '../../../data/companyInfo'

export async function GET() {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY
  if (!apiKey) {
    return NextResponse.json({ available: false, reviews: [] }, { status: 503 })
  }

  const placeId = process.env.GOOGLE_PLACE_ID || companyInfo.location.googlePlaceId
  const response = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`, {
    headers: {
      'X-Goog-Api-Key': apiKey,
      'X-Goog-FieldMask': 'rating,userRatingCount,reviews,googleMapsUri',
    },
    cache: 'no-store',
  })

  if (!response.ok) {
    return NextResponse.json({ available: false, reviews: [] }, { status: 502 })
  }

  const place = await response.json()
  return NextResponse.json({
    available: true,
    rating: place.rating ?? null,
    reviewCount: place.userRatingCount ?? null,
    googleMapsUri: place.googleMapsUri || companyInfo.location.googleMapsUrl,
    sortOrder: 'Google Places relevance order',
    reviews: (place.reviews || []).slice(0, 5).map((review) => ({
      author: review.authorAttribution?.displayName || '',
      authorUri: review.authorAttribution?.uri || '',
      rating: review.rating ?? null,
      text: review.text?.text || '',
      publishTime: review.publishTime || '',
    })),
  })
}
