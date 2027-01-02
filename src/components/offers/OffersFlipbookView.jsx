'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { API_URL, BACKEND_URL } from '../../services/categoryApi'
import { useLanguage } from '../../context/LanguageContext'
import FlyerZoomModal from '../flyers/FlyerZoomModal'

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

  const renderPageToDataUrl = (pageNumber, targetWidth = 760) => {
    if (!pdfDoc || !pageNumber || pageNumber < 1 || pageNumber > pdfDoc.numPages) {
      return Promise.resolve(null)
    }

    const cacheKey = `${pageNumber}:${targetWidth}`
    const cached = cacheRef.current.get(cacheKey)
    if (cached) return Promise.resolve(cached)

    const existingPromise = inFlightRef.current.get(cacheKey)
    if (existingPromise) return existingPromise

    const promise = (async () => {
      try {
        const page = await pdfDoc.getPage(pageNumber)
        const unscaledViewport = page.getViewport({ scale: 1 })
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
        cacheRef.current.set(cacheKey, dataUrl)
        return dataUrl
      } catch {
        return null
      } finally {
        inFlightRef.current.delete(cacheKey)
      }
    })()

    inFlightRef.current.set(cacheKey, promise)
    return promise
  }

  const getCachedPage = (pageNumber, targetWidth = 760) =>
    cacheRef.current.get(`${pageNumber}:${targetWidth}`) || null

  return { renderPageToDataUrl, getCachedPage }
}

function PdfPageView({ pdfDoc, pageNumber, renderPageToDataUrl, getCachedPage, onZoomPage, isArabic }) {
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
      <div className="w-full aspect-[3/4] max-h-[82vh] bg-[#F8F9FB] p-4 sm:p-6 flex flex-col gap-3 animate-pulse">
        <div className="w-full flex-1 rounded-xl bg-slate-200/75" />
        <div className="h-3 w-1/3 mx-auto rounded bg-slate-200/70" />
      </div>
    )
  }

  return (
    <button
      type="button"
      onClick={() => onZoomPage?.(pageNumber, src)}
      aria-label={isArabic ? `تكبير صفحة ${pageNumber}` : `Zoom catalog page ${pageNumber}`}
      className="group relative block w-full cursor-zoom-in overflow-hidden rounded-lg bg-white text-start"
    >
      <img
        src={src}
        alt={`Catalog page ${pageNumber}`}
        decoding="sync"
        className="block w-full h-auto max-h-[82vh] object-contain mx-auto bg-white select-none transition duration-200 group-hover:scale-[1.01]"
        draggable={false}
      />
      <span className="pointer-events-none absolute bottom-2 right-2 rounded-full bg-charcoal/80 px-2.5 py-1 text-[11px] font-semibold text-white opacity-0 shadow-sm transition group-hover:opacity-100">
        {isArabic ? 'تكبير' : 'Click to zoom'}
      </span>
    </button>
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
  const [flipState, setFlipState] = useState(null)
  const [zoomState, setZoomState] = useState({ isOpen: false, imageUrl: '', pageNumber: null })
  const flipTimerRef = useRef(null)
  const { renderPageToDataUrl, getCachedPage } = usePdfPageRenderer(pdfDoc)

  const handleOpenZoomPage = (pageNumber, fallbackSrc) => {
    setZoomState({
      isOpen: true,
      imageUrl: getCachedPage(pageNumber, 1440) || fallbackSrc,
      pageNumber,
    })
    renderPageToDataUrl(pageNumber, 1440).then((hiResUrl) => {
      if (hiResUrl) {
        setZoomState((prev) =>
          prev.isOpen && prev.pageNumber === pageNumber ? { ...prev, imageUrl: hiResUrl } : prev
        )
      }
    })
  }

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

    const timeoutId = setTimeout(() => {
      if (active) {
        setPdfError('PDF took too long to load')
        setLoadingPdf(false)
        loadingTask?.destroy?.().catch(() => {})
      }
    }, 15000)

    import('pdfjs-dist/legacy/build/pdf.mjs')
      .then(async (pdfjsLib) => {
        if (!active) return
        pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs'
        loadingTask = pdfjsLib.getDocument({
          url: pdfUrl,
          rangeChunkSize: 1048576,
          disableAutoFetch: false,
          disableStream: false,
        })
        const loaded = await loadingTask.promise
        if (!active) return
        clearTimeout(timeoutId)
        setPdfDoc(loaded)
        setNumPages(loaded.numPages || 0)
        setSpreadIndex(0)
      })
      .catch((err) => {
        if (active) setPdfError(err?.message || 'Unable to render PDF pages')
      })
      .finally(() => {
        clearTimeout(timeoutId)
        if (active) setLoadingPdf(false)
      })

    return () => {
      active = false
      clearTimeout(timeoutId)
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

  useEffect(() => {
    return () => {
      if (flipTimerRef.current) clearTimeout(flipTimerRef.current)
    }
  }, [])

  const goSpread = (nextIdx, dir) => {
    if (nextIdx === spreadIndex) return
    const fromSpread = spreadIndex
    if (flipTimerRef.current) clearTimeout(flipTimerRef.current)
    setSpreadIndex(nextIdx)
    setFlipState({
      dir,
      fromSpread,
      toSpread: nextIdx,
      tick: Date.now(),
    })
    flipTimerRef.current = setTimeout(() => {
      setFlipState(null)
      flipTimerRef.current = null
    }, 650)
  }

  const handlePrev = () => {
    const next = spreadIndex <= 0 ? totalSpreads - 1 : spreadIndex - 1
    goSpread(next, 'prev')
  }

  const handleNext = () => {
    const next = spreadIndex >= totalSpreads - 1 ? 0 : spreadIndex + 1
    goSpread(next, 'next')
  }

  const displayLeftPage = flipState
    ? (flipState.dir === 'next' ? flipState.fromSpread * 2 + 1 : flipState.toSpread * 2 + 1)
    : leftPage
  const displayRightPage = flipState
    ? (flipState.dir === 'next' ? flipState.toSpread * 2 + 2 : flipState.fromSpread * 2 + 2)
    : rightPage
  const leafFrontPage = flipState
    ? (flipState.dir === 'next' ? flipState.fromSpread * 2 + 2 : flipState.fromSpread * 2 + 1)
    : null
  const leafBackPage = flipState
    ? (flipState.dir === 'next' ? flipState.toSpread * 2 + 1 : flipState.toSpread * 2 + 2)
    : null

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
        <div className="rounded-2xl bg-[#F8F9FB] p-4 sm:p-6 animate-pulse">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="aspect-[3/4] rounded-xl bg-slate-200/75" />
            <div className="hidden md:block aspect-[3/4] rounded-xl bg-slate-200/75" />
          </div>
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
        <div className="relative w-full" style={{ perspective: '2200px' }}>
          <style>{`
            @keyframes pcsBookFlipNext {
              0% { transform: rotateY(0deg); }
              100% { transform: rotateY(-180deg); }
            }
            @keyframes pcsBookFlipPrev {
              0% { transform: rotateY(0deg); }
              100% { transform: rotateY(180deg); }
            }
            @keyframes pcsBookShadowSweep {
              0% { opacity: 0.06; }
              50% { opacity: 0.28; }
              100% { opacity: 0.06; }
            }
            .pcs-book-leaf {
              transform-style: preserve-3d;
              will-change: transform;
            }
            .pcs-book-leaf-next {
              transform-origin: left center;
              animation: pcsBookFlipNext 650ms cubic-bezier(0.25, 0.85, 0.35, 1) forwards;
            }
            .pcs-book-leaf-prev {
              transform-origin: right center;
              animation: pcsBookFlipPrev 650ms cubic-bezier(0.25, 0.85, 0.35, 1) forwards;
            }
            .pcs-book-face {
              backface-visibility: hidden;
              -webkit-backface-visibility: hidden;
            }
            .pcs-book-face-back-next {
              transform: rotateY(180deg);
            }
            .pcs-book-face-back-prev {
              transform: rotateY(-180deg);
            }
            .pcs-book-shadow-sweep {
              animation: pcsBookShadowSweep 650ms ease-in-out forwards;
            }
          `}</style>
          {/* Left Prev Arrow (Clean Arrow Only — No Circle Background) */}
          {totalSpreads > 1 && (
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous pages"
              className="absolute left-1 sm:left-2.5 top-1/2 -translate-y-1/2 z-30 min-w-11 min-h-11 bg-transparent border-0 shadow-none text-charcoal/85 hover:text-action-red hover:-translate-x-0.5 active:scale-95 transition-all cursor-pointer inline-flex items-center justify-center drop-shadow-[0_1px_3px_rgba(255,255,255,0.95)]"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7 sm:w-8 sm:h-8" aria-hidden="true">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
          )}

          {/* Full-Width Open 2-Page Book Spread */}
          <div
            className="relative w-full rounded-xl overflow-visible bg-white shadow-2xl grid grid-cols-1 md:grid-cols-2"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Left Static / Base Page */}
            <div className="relative bg-white p-1.5 sm:p-3 rounded-l-xl overflow-hidden">
              <PdfPageView
                pdfDoc={pdfDoc}
                pageNumber={displayLeftPage}
                renderPageToDataUrl={renderPageToDataUrl}
                getCachedPage={getCachedPage}
                onZoomPage={handleOpenZoomPage}
                isArabic={isArabic}
              />
            </div>

            {/* Center Book Spine Shadow (Desktop) */}
            <div
              className="hidden md:block pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-8 z-10"
              style={{
                background:
                  'linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,0.12) 45%, rgba(0,0,0,0.22) 50%, rgba(0,0,0,0.12) 55%, rgba(0,0,0,0) 100%)',
              }}
              aria-hidden="true"
            />

            {/* Right Static / Base Page */}
            <div className="relative bg-white p-1.5 sm:p-3 rounded-r-xl overflow-hidden">
              <PdfPageView
                pdfDoc={pdfDoc}
                pageNumber={displayRightPage}
                renderPageToDataUrl={renderPageToDataUrl}
                getCachedPage={getCachedPage}
                onZoomPage={handleOpenZoomPage}
                isArabic={isArabic}
              />
            </div>

            {/* Animated 3D Turning Book Leaf (Desktop 2-Page Spread) */}
            {flipState && (
              <div
                key={`leaf-${flipState.tick}`}
                className={`hidden md:block pointer-events-none absolute top-0 bottom-0 w-1/2 z-20 pcs-book-leaf ${
                  flipState.dir === 'next' ? 'left-1/2 pcs-book-leaf-next' : 'left-0 pcs-book-leaf-prev'
                }`}
              >
                {/* Front Face of Turning Page */}
                <div className="pcs-book-face absolute inset-0 bg-white p-1.5 sm:p-3 shadow-lg overflow-hidden">
                  <PdfPageView
                    pdfDoc={pdfDoc}
                    pageNumber={leafFrontPage}
                    renderPageToDataUrl={renderPageToDataUrl}
                    getCachedPage={getCachedPage}
                  />
                  <div
                    className="pcs-book-shadow-sweep pointer-events-none absolute inset-0"
                    style={{
                      background:
                        flipState.dir === 'next'
                          ? 'linear-gradient(to right, rgba(0,0,0,0.18), rgba(0,0,0,0))'
                          : 'linear-gradient(to left, rgba(0,0,0,0.18), rgba(0,0,0,0))',
                    }}
                  />
                </div>

                {/* Back Face of Turning Page */}
                <div
                  className={`pcs-book-face absolute inset-0 bg-white p-1.5 sm:p-3 shadow-lg overflow-hidden ${
                    flipState.dir === 'next' ? 'pcs-book-face-back-next' : 'pcs-book-face-back-prev'
                  }`}
                >
                  <PdfPageView
                    pdfDoc={pdfDoc}
                    pageNumber={leafBackPage}
                    renderPageToDataUrl={renderPageToDataUrl}
                    getCachedPage={getCachedPage}
                  />
                  <div
                    className="pcs-book-shadow-sweep pointer-events-none absolute inset-0"
                    style={{
                      background:
                        flipState.dir === 'next'
                          ? 'linear-gradient(to left, rgba(0,0,0,0.18), rgba(0,0,0,0))'
                          : 'linear-gradient(to right, rgba(0,0,0,0.18), rgba(0,0,0,0))',
                    }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Right Next Arrow (Clean Arrow Only — No Circle Background) */}
          {totalSpreads > 1 && (
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next pages"
              className="absolute right-1 sm:right-2.5 top-1/2 -translate-y-1/2 z-30 min-w-11 min-h-11 bg-transparent border-0 shadow-none text-charcoal/85 hover:text-action-red hover:translate-x-0.5 active:scale-95 transition-all cursor-pointer inline-flex items-center justify-center drop-shadow-[0_1px_3px_rgba(255,255,255,0.95)]"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7 sm:w-8 sm:h-8" aria-hidden="true">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          )}
        </div>
      )}
      <FlyerZoomModal
        isOpen={zoomState.isOpen}
        imageUrl={zoomState.imageUrl}
        title={`${isArabic ? section.titleAr : section.title}${zoomState.pageNumber ? ` — ${isArabic ? 'صفحة' : 'Page'} ${zoomState.pageNumber}` : ''}`}
        isArabic={isArabic}
        onClose={() => setZoomState({ isOpen: false, imageUrl: '', pageNumber: null })}
      />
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
      <div className="max-w-[1450px] mx-auto px-4 lg:px-6">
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
          <div className="space-y-8 py-6 animate-pulse">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="rounded-2xl bg-white p-6 space-y-4">
                <div className="h-6 w-48 rounded bg-slate-200/80" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="h-72 rounded-xl bg-slate-200/70" />
                  <div className="hidden md:block h-72 rounded-xl bg-slate-200/70" />
                </div>
              </div>
            ))}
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
