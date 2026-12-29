'use client'

import Script from 'next/script'

export default function Testimonials() {
  return (
    <section
      className="bg-white py-10 sm:py-14 border-t border-gray-100"
      aria-label="Google Reviews"
    >
      <div className="max-w-[1450px] mx-auto px-4 lg:px-6">
        {/* Elfsight Google Reviews | Untitled Google Reviews */}
        <Script src="https://elfsightcdn.com/platform.js" strategy="afterInteractive" />
        <div
          className="elfsight-app-72978ef5-d930-4a0f-9c20-b03d1c12837a"
          data-elfsight-app-lazy
        />
      </div>
    </section>
  )
}
