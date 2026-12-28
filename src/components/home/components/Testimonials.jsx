'use client'

import { useEffect, useState } from 'react'
import { useLanguage } from '../../../context/LanguageContext'
import { companyInfo } from '../../../data/companyInfo'
import { ReviewsSkeleton } from '../../common/SkeletonLoaders'

export default function Testimonials() {
  const { isArabic } = useLanguage()
  const [place, setPlace] = useState(null)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    let active = true
    fetch('/api/google-reviews', { cache: 'no-store' })
      .then(async (response) => {
        if (!response.ok) return null
        return response.json()
      })
      .then((data) => {
        if (active && data?.available) setPlace(data)
      })
      .catch(() => {
        if (active) setPlace(null)
      })
      .finally(() => {
        if (active) setLoaded(true)
      })
    return () => { active = false }
  }, [])

  const listingUrl = place?.googleMapsUri || companyInfo.location.googleMapsUrl
  const reviews = place?.reviews || []

  return (
    <section className="bg-white py-10 sm:py-14 border-t border-gray-100" aria-labelledby="google-reviews-heading">
      <div className="max-w-[1450px] mx-auto px-4 lg:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
          <div>
            <p className="text-sm font-bold text-[#1967d2]">Google Maps</p>
            <h2 id="google-reviews-heading" className="section-title mt-1 font-extrabold text-charcoal">
              {isArabic ? 'تقييمات Google' : 'Google Reviews'}
            </h2>
            {place?.rating != null && place?.reviewCount != null && (
              <p className="mt-2 text-sm text-gray-700">
                <strong className="text-lg">{place.rating.toFixed(1)}</strong> ★ · {place.reviewCount.toLocaleString()} {isArabic ? 'تقييم' : 'reviews'}
              </p>
            )}
          </div>
          <a href={listingUrl} target="_blank" rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center rounded-lg border border-gray-300 px-4 py-2 text-sm font-bold text-gray-800 hover:border-action-red focus:outline-none focus:ring-2 focus:ring-action-red">
            {isArabic ? 'عرض جميع التقييمات على Google' : 'View all Google reviews'}
          </a>
        </div>

        {reviews.length ? (
          <>
            <p className="mb-3 text-xs text-gray-500">
              {isArabic ? 'ترتيب العرض حسب صلة Google. التقييمات من Google Maps.' : `Showing up to five unedited reviews in ${place.sortOrder || 'Google relevance'} order. Source: Google Maps.`}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {reviews.map((review, index) => (
                <article key={`${review.author}-${index}`} className="rounded-xl border border-gray-200 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <a href={review.authorUri || listingUrl} target="_blank" rel="noopener noreferrer"
                      className="font-bold text-gray-900 underline decoration-transparent hover:decoration-current">
                      {review.author || (isArabic ? 'مستخدم Google' : 'Google user')}
                    </a>
                    <span className="shrink-0 text-amber-500" aria-label={`${review.rating} stars`}>
                      {'★'.repeat(Math.max(0, Math.min(5, Math.round(review.rating || 0))))}
                    </span>
                  </div>
                  {review.publishTime && <time className="mt-1 block text-xs text-gray-500">{new Date(review.publishTime).toLocaleDateString(isArabic ? 'ar-QA' : 'en-QA')}</time>}
                  {review.text && <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-gray-700">{review.text}</p>}
                  <a href={listingUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-xs font-semibold text-[#1967d2]">
                    {isArabic ? 'المصدر: Google Maps' : 'Source: Google Maps'}
                  </a>
                </article>
              ))}
            </div>
          </>
        ) : !loaded ? (
          <ReviewsSkeleton />
        ) : (
          <p className="rounded-xl border border-gray-200 bg-gray-50 p-4 text-sm text-gray-600">
            {isArabic
              ? 'تعذر تحميل التقييمات المباشرة. يمكنك زيارة ملفنا على Google.'
              : 'Live review feed is unavailable. Visit our verified Google listing for current reviews.'}
          </p>
        )}
      </div>
    </section>
  )
}
