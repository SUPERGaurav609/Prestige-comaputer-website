'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { API_URL, BACKEND_URL } from '../../services/categoryApi'
import { useLanguage } from '../../context/LanguageContext'

const OFFER_SECTIONS = [
  {
    slug: 'gaming',
    title: 'Gaming Offers',
    titleAr: 'عروض قسم الألعاب',
    subtitle: 'Custom gaming rigs, RTX systems, and high-refresh peripherals.',
    subtitleAr: 'تجميعات الألعاب وأجهزة RTX وملحقات الأداء العالي.',
  },
  {
    slug: 'pre-owned',
    title: 'Pre-Owned Offers',
    titleAr: 'عروض الأجهزة المستعملة',
    subtitle: 'Certified tested pre-owned laptops and desktops with warranty.',
    subtitleAr: 'أجهزة لابتوب ومكتبية مستعملة ومفحوصة بالكامل مع ضمان.',
  },
  {
    slug: 'business',
    title: 'Business Offers',
    titleAr: 'عروض أجهزة الأعمال',
    subtitle: 'Enterprise laptops, workstations, and corporate IT hardware.',
    subtitleAr: 'أجهزة لابتوب للشركات ومحطات عمل وتجهيزات مكتبية.',
  },
]

function usePdfPageRenderer(pdfDoc) {
  const cacheRef = useRef(new Map())
  const inFlightRef = useRef(new Map())

  useEffect(() => {
    cacheRef.current.clear()
    inFlightRef.current.clear()
  }, [pdfDoc])

  const renderPageToDataUrl = (pageNumber) => {
    if (!pdfDoc || !pageNumber || pageNumber < 1 || pageNumber > pdfDoc.numPages) {
      return Promise.resolve(null)
    }

    const cached = cacheRef.current.get(pageNumber)
    if (cached) return Promise.resolve(cached)

    const existingPromise = inFlightRef.current.get(pageNumber)
    if (existingPromise) return existingPromise

    const promise = (async () => {
      try {
        const page = await pdfDoc.getPage(pageNumber)
        const unscaledViewport = page.getViewport({ scale: 1 })
        const targetWidth = 540
        const scale = targetWidth / unscaledViewport.width
        const viewport = page.getViewport({ scale })

        const outputScale = typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 1.75) : 1
        const offscreen = document.createElement('canvas')
        offscreen.width = Math.floor(viewport.width * outputScale)
        offscreen.height = Math.floor(viewport.height * outputScale)

        const ctx = offscreen.getContext('2d')
        if (!ctx) return null
        ctx.setTransform(outputScale, 0, 0, outputScale, 0, 0)

        await page.render({ canvasContext: ctx, viewport }).promise
        const dataUrl = offscreen.toDataURL('image/webp', 0.9)
        cacheRef.current.set(pageNumber, dataUrl)
        return dataUrl
      } catch {
        return null
      } finally {
        inFlightRef.current.delete(pageNumber)
      }
    })()

    inFlightRef.current.set(pageNumber, promise)
    return promise
  }

  const getCachedPage = (pageNumber) => cacheRef.current.get(pageNumber) || null

  return { renderPageToDataUrl, getCachedPage }
}

function PdfPageView({ pdfDoc, pageNumber, renderPageToDataUrl, getCachedPage }) {
  const [src, setSrc] = useState(() => getCachedPage(pageNumber))

  useEffect(() => {
    let active = true
    const cached = getCachedPage(pageNumber)
    if (cached) {
      setSrc(cached)
      return () => { active = false }
    }

    if (!pdfDoc || !pageNumber || pageNumber > pdfDoc.numPages) {
      setSrc(null)
      return () => { active = false }
    }

    renderPageToDataUrl(pageNumber).then((dataUrl) => {
      if (active && dataUrl) setSrc(dataUrl)
    })

    return () => {
      active = false
    }
  }, [pdfDoc, pageNumber, renderPageToDataUrl, getCachedPage])

  if (!pdfDoc || !pageNumber || pageNumber > pdfDoc.numPages) {
    return (
      <div className="w-full aspect-[3/4] bg-[#F8F9FB] flex items-center justify-center text-xs text-muted-text select-none">
        —
      </div>
    )
  }

  if (!src) {
    return (
      <div className="w-full aspect-[3/4] max-h-[66vh] bg-[#F8F9FB] flex items-center justify-center">
        <div className="w-6 h-6 rounded-full border-2 border-[#E2E8F0] border-t-action-red animate-spin" />
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={`Catalog page ${pageNumber}`}
      decoding="sync"
      className="block w-full h-auto max-h-[66vh] object-contain mx-auto bg-white select-none"
      draggable={false}
    />
  )
}

function PdfNotebookSection({ section, doc, isArabic }) {
  const sectionRef = useRef(null)
  const [shouldLoad, setShouldLoad] = useState(section.slug === 'gaming')
  const [pdfDoc, setPdfDoc] = useState(null)
  const [numPages, setNumPages] = useState(0)
  const [spreadIndex, setSpreadIndex] = useState(0)
  const [loadingPdf, setLoadingPdf] = useState(false)
  const [pdfError, setPdfError] = useState('')
  const [flipDirection, setFlipDirection] = useState(null)
  const [flipTick, setFlipTick] = useState(0)
  const { renderPageToDataUrl, getCachedPage } = usePdfPageRenderer(pdfDoc)

  const pdfUrl = doc?.pdfUrl
    ? doc.pdfUrl.startsWith('http')
      ? doc.pdfUrl
      : `${BACKEND_URL}${doc.pdfUrl}`
    : ''

  useEffect(() => {
    if (shouldLoad || !sectionRef.current) return
    const el = sectionRef.current
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true)
          observer.disconnect()
        }
      },
      { rootMargin: '400px 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [shouldLoad])

  useEffect(() => {
    if (!pdfUrl || !shouldLoad) return
    let active = true
    let loadingTask = null
    setLoadingPdf(true)
    setPdfError('')

    import('pdfjs-dist/legacy/build/pdf.mjs')
      .then(async (pdfjsLib) => {
        if (!active) return
        pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs'
        loadingTask = pdfjsLib.getDocument({
          url: pdfUrl,
          rangeChunkSize: 524288,
          disableAutoFetch: true,
          disableStream: false,
        })
        const loaded = await loadingTask.promise
        if (!active) return
        setPdfDoc(loaded)
        setNumPages(loaded.numPages || 0)
        setSpreadIndex(0)
      })
      .catch((err) => {
        if (active) setPdfError(err?.message || 'Unable to render PDF pages')
      })
      .finally(() => {
        if (active) setLoadingPdf(false)
      })

    return () => {
      active = false
      loadingTask?.destroy?.().catch(() => {})
    }
  }, [pdfUrl, shouldLoad])

  const totalSpreads = Math.max(1, Math.ceil(numPages / 2))
  const leftPage = spreadIndex * 2 + 1
  const rightPage = spreadIndex * 2 + 2

  // Pre-render adjacent spreads in the background so first flip never blinks
  useEffect(() => {
    if (!pdfDoc || numPages <= 0) return
    const nextSpread = spreadIndex + 1 < totalSpreads ? spreadIndex + 1 : 0
    const prevSpread = spreadIndex - 1 >= 0 ? spreadIndex - 1 : totalSpreads - 1
    const pagesToWarm = [
      leftPage,
      rightPage,
      nextSpread * 2 + 1,
      nextSpread * 2 + 2,
      prevSpread * 2 + 1,
      prevSpread * 2 + 2,
    ].filter((p) => p >= 1 && p <= numPages)

    pagesToWarm.forEach((p) => {
      renderPageToDataUrl(p)
    })
  }, [pdfDoc, numPages, spreadIndex, totalSpreads, leftPage, rightPage, renderPageToDataUrl])

  const goSpread = (nextIdx, dir) => {
    setFlipDirection(dir)
    setFlipTick((t) => t + 1)
    setSpreadIndex(nextIdx)
  }

  const handlePrev = () => {
    const next = spreadIndex <= 0 ? totalSpreads - 1 : spreadIndex - 1
    goSpread(next, 'prev')
  }

  const handleNext = () => {
    const next = spreadIndex >= totalSpreads - 1 ? 0 : spreadIndex + 1
    goSpread(next, 'next')
  }

  return (
    <section ref={sectionRef} id={`offer-${section.slug}`} className="py-8 sm:py-10">
      {/* Section Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-3">
          <span className="w-1.5 h-7 rounded-full bg-action-red shrink-0" aria-hidden="true" />
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-charcoal tracking-tight">
              {isArabic ? section.titleAr : section.title}
            </h2>
            <p className="text-xs sm:text-sm text-muted-text">
              {isArabic ? section.subtitleAr : section.subtitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {numPages > 0 && (
            <span className="px-3 py-1 rounded-full bg-[#F5F5F7] text-xs font-bold text-charcoal">
              {isArabic
                ? `صفحة ${leftPage}${rightPage <= numPages ? `–${rightPage}` : ''} من ${numPages}`
                : `Pages ${leftPage}${rightPage <= numPages ? `–${rightPage}` : ''} of ${numPages}`}
            </span>
          )}
          {pdfUrl && (
            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ backgroundColor: '#101318', color: '#FFFFFF' }}
              className="min-h-10 px-4 py-2 rounded-full text-xs font-bold hover:opacity-90 transition-opacity inline-flex items-center gap-1.5"
            >
              <span>{isArabic ? 'فتح PDF كامل' : 'Open Full PDF'}</span>
            </a>
          )}
        </div>
      </div>

      {/* Notebook Spread Container */}
      {!pdfUrl ? (
        <div className="rounded-2xl bg-[#F8F9FB] p-8 text-center text-sm text-muted-text">
          {isArabic
            ? 'لم يتم رفع ملف العروض لهذا القسم بعد.'
            : 'No Offer PDF has been uploaded for this category yet.'}
        </div>
      ) : loadingPdf ? (
        <div className="rounded-2xl bg-[#F8F9FB] p-16 flex flex-col items-center justify-center gap-3">
          <div className="w-8 h-8 rounded-full border-3 border-[#E2E8F0] border-t-action-red animate-spin" />
          <span className="text-xs font-semibold text-muted-text">
            {isArabic ? 'جاري تحميل صفحات الكتالوج...' : 'Loading catalog pages...'}
          </span>
        </div>
      ) : pdfError ? (
        <div className="rounded-2xl bg-white p-4 shadow-md">
          <iframe
            src={pdfUrl}
            title={section.title}
            className="w-full h-[540px] rounded-xl border-0"
          />
        </div>
      ) : (
        <div className="relative mx-auto max-w-[820px] lg:max-w-[880px]" style={{ perspective: '1800px' }}>
          <style>{`
            @keyframes pcsFlipNext {
              0% { transform: rotateY(42deg) translateX(28px); opacity: 0.55; }
              100% { transform: rotateY(0deg) translateX(0); opacity: 1; }
            }
            @keyframes pcsFlipPrev {
              0% { transform: rotateY(-42deg) translateX(-28px); opacity: 0.55; }
              100% { transform: rotateY(0deg) translateX(0); opacity: 1; }
            }
            .pcs-flip-next {
              transform-origin: left center;
              animation: pcsFlipNext 460ms cubic-bezier(0.22, 1, 0.36, 1);
            }
            .pcs-flip-prev {
              transform-origin: right center;
              animation: pcsFlipPrev 460ms cubic-bezier(0.22, 1, 0.36, 1);
            }
          `}</style>
          {/* Left Prev Arrow */}
          {totalSpreads > 1 && (
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous pages"
              style={{ backgroundColor: '#101318', color: '#FFFFFF' }}
              className="absolute left-2 sm:-left-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full shadow-lg flex items-center justify-center hover:scale-105 active:scale-95 transition-transform cursor-pointer"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
          )}

          {/* Open 2-Page Notebook Spread (no remount key so cached pages never blink) */}
          <div className="relative rounded-xl overflow-hidden bg-white shadow-2xl grid grid-cols-1 md:grid-cols-2">
            {/* Left Page */}
            <div
              key={flipDirection === 'prev' ? `left-${flipTick}` : 'left-static'}
              className={`relative bg-white p-2 sm:p-4 ${flipDirection === 'prev' ? 'pcs-flip-prev' : ''}`}
            >
              <PdfPageView
                pdfDoc={pdfDoc}
                pageNumber={leftPage}
                renderPageToDataUrl={renderPageToDataUrl}
                getCachedPage={getCachedPage}
              />
            </div>

            {/* Center Notebook Spine Shadow (Desktop) */}
            <div
              className="hidden md:block pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-6 z-10"
              style={{
                background:
                  'linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,0.14) 48%, rgba(0,0,0,0.22) 50%, rgba(0,0,0,0.14) 52%, rgba(0,0,0,0) 100%)',
              }}
              aria-hidden="true"
            />

            {/* Right Page */}
            <div
              key={flipDirection === 'next' ? `right-${flipTick}` : 'right-static'}
              className={`relative bg-white p-2 sm:p-4 ${flipDirection === 'next' ? 'pcs-flip-next' : ''}`}
            >
              <PdfPageView
                pdfDoc={pdfDoc}
                pageNumber={rightPage}
                renderPageToDataUrl={renderPageToDataUrl}
                getCachedPage={getCachedPage}
              />
            </div>
          </div>

          {/* Right Next Arrow */}
          {totalSpreads > 1 && (
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next pages"
              style={{ backgroundColor: '#101318', color: '#FFFFFF' }}
              className="absolute right-2 sm:-right-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full shadow-lg flex items-center justify-center hover:scale-105 active:scale-95 transition-transform cursor-pointer"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          )}
        </div>
      )}
    </section>
  )
}

export default function OffersFlipbookView() {
  const { isArabic } = useLanguage()
  const [offerPdfs, setOfferPdfs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    fetch(`${API_URL}/offers/pdfs`, { cache: 'no-store' })
      .then((res) => res.json())
      .then((json) => {
        if (active && json?.success && Array.isArray(json.data)) {
          setOfferPdfs(json.data)
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  return (
    <div className="min-h-screen bg-[#EEF3F8] py-8 sm:py-10">
      <div className="max-w-[1380px] mx-auto px-4 lg:px-6">
        {/* Page Header + Category Jump Pills */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6">
          <div>
            <Link
              href="/"
              className="text-xs font-bold text-action-red hover:underline inline-flex items-center gap-1 mb-2"
            >
              <span>← {isArabic ? 'العودة للرئيسية' : 'Back to Home'}</span>
            </Link>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-charcoal tracking-tight">
              {isArabic ? 'كتالوجات العروض الأسبوعية' : 'Category Offer Catalogs'}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {OFFER_SECTIONS.map((sec) => (
              <a
                key={sec.slug}
                href={`#offer-${sec.slug}`}
                className="px-4 py-2 rounded-full bg-white hover:bg-charcoal hover:text-white text-charcoal text-xs font-bold shadow-xs transition-colors"
              >
                {isArabic ? sec.titleAr : sec.title}
              </a>
            ))}
          </div>
        </div>

        {/* Section-Wise Offer Notebooks */}
        {loading ? (
          <div className="py-20 flex items-center justify-center">
            <div className="w-8 h-8 rounded-full border-3 border-white border-t-action-red animate-spin" />
          </div>
        ) : (
          <div className="divide-y divide-[#D8E1EB]">
            {OFFER_SECTIONS.map((section) => {
              const doc = offerPdfs.find((p) => p.categorySlug === section.slug)
              return (
                <PdfNotebookSection
                  key={section.slug}
                  section={section}
                  doc={doc}
                  isArabic={isArabic}
                />
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
