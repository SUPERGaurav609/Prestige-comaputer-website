'use client'

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import ProductsHeroBanner from './ProductsHeroBanner'
import CategoryFilterBar from './CategoryFilterBar'
import ProductFilterSidebar from './ProductFilterSidebar'
import ProductGridItem from './ProductGridItem'
import ProductCardSkeleton from '../common/ProductCardSkeleton'
import AnimatedCounter from '../common/AnimatedCounter'
import { getProducts } from '../../services/productApi'
import { useLanguage } from '../../context/LanguageContext'
import { isPreOwnedProduct } from '../../utils/productCardHelpers'

const CATALOG_STATE_KEY = 'pcs_catalog_view_state'

function matchesSelectedCategory(product, selectedCategory) {
  if (!selectedCategory || selectedCategory === 'all') return true
  const target = selectedCategory.toLowerCase().trim()
  const pCatSlug = (product.categorySlug || '').toLowerCase()
  const pCatName = (product.categoryName || '').toLowerCase()
  const pObjSlug = (product.category?.slug || '').toLowerCase()
  const pObjName = (product.category?.name || '').toLowerCase()
  const pTypeText = [product.name, product.title, product.productType, product.subCategory, product.description]
    .filter(Boolean)
    .join(' ')
    .toLowerCase()

  const isGamingTarget = target === 'gaming' || target === 'gaming-pcs' || target === 'gaming-laptops'
  if (isGamingTarget) {
    if (target === 'gaming-pcs') {
      return (
        pCatSlug === 'gaming-pcs' ||
        pObjSlug === 'gaming-pcs' ||
        ((pCatSlug === 'gaming' || pCatName.includes('gaming')) &&
          /\b(pc|desktop|tower|liquid|rtx|custom)\b/i.test(pTypeText))
      )
    }
    return pCatSlug === 'gaming' || pCatSlug.includes('gaming') || pCatName.includes('gaming') || pObjSlug.includes('gaming')
  }
  if (target === 'business') {
    return pCatSlug === 'business' || pCatSlug.includes('business') || pCatName.includes('business') || pObjSlug.includes('business')
  }
  if (target === 'pre-owned' || target === 'genuine-pre-owned') {
    return pCatSlug === 'pre-owned' || pCatSlug.includes('pre-owned') || pCatName.includes('pre-owned') || product.condition === 'Pre-Owned' || pObjSlug.includes('pre-owned')
  }
  if (target === 'laptops' || target === 'laptop') {
    return pCatSlug === 'laptops' || pObjSlug === 'laptops' || /\b(laptop|ultrabook|macbook|thinkpad|elitebook|latitude|inspiron|legion|rog\s+strix|notebook)\b/i.test(pTypeText)
  }
  if (target === 'ultrabooks' || target === 'ultrabook') {
    return pCatSlug === 'ultrabooks' || pObjSlug === 'ultrabooks' || /\b(ultrabook|macbook|latitude|elitebook|thinkpad|inspiron)\b/i.test(pTypeText)
  }
  if (target === 'desktops' || target === 'desktop') {
    return pCatSlug === 'desktops' || pObjSlug === 'desktops' || /\b(desktop|pc|tower|all-in-one|aio|optiplex|elitedesk|workstation|mini\s*pc)\b/i.test(pTypeText)
  }
  if (target === 'workstations' || target === 'workstation') {
    return pCatSlug === 'workstations' || pObjSlug === 'workstations' || /\b(workstation|optiplex|elitedesk|precision|thinkstation)\b/i.test(pTypeText) || pCatSlug === 'business'
  }
  if (target === 'monitors' || target === 'monitor') {
    return pCatSlug === 'monitors' || pObjSlug === 'monitors' || /\b(monitor|ultragear|ips|oled|thinkvision|p2425h|24mh|series\s*5)\b/i.test(pTypeText)
  }
  if (target === 'graphics' || target === 'gpu') {
    return pCatSlug === 'graphics' || pObjSlug === 'graphics' || /\b(rtx|gtx|geforce|radeon|graphics|gt\s*730)\b/i.test(pTypeText)
  }
  if (target === 'components' || target === 'component') {
    return pCatSlug === 'components' || pObjSlug === 'components' || /\b(monitor|ultragear|graphics\s*card|rtx|gtx|ssd|nvme|ram|ddr5|ddr4|motherboard|power\s*supply|gpu|cpu)\b/i.test(pTypeText)
  }
  return pCatSlug === target || pCatName === target || pObjSlug === target || pObjName === target
}

export default function AllProductsView({ initialProducts = [] }) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { isArabic, isRtl } = useLanguage()

  const urlSearch = searchParams?.get('search') || searchParams?.get('q') || ''
  const urlCategory = searchParams?.get('category') || searchParams?.get('cat') || ''
  const urlBrand = searchParams?.get('brand') || ''
  const urlSort = searchParams?.get('sort') || 'popularity'
  const [searchQuery, setSearchQuery] = useState(urlSearch)

  const hasInitialProducts = Array.isArray(initialProducts) && initialProducts.length > 0
  const [products, setProducts] = useState(() => (hasInitialProducts ? initialProducts : []))
  const [loading, setLoading] = useState(() => !(hasInitialProducts && !urlSearch.trim()))

  const [selectedCategory, setSelectedCategory] = useState(urlCategory || 'all')
  const [selectedCondition, setSelectedCondition] = useState('all')
  const [selectedBrands, setSelectedBrands] = useState(() =>
    urlBrand ? urlBrand.split(',').map((b) => b.trim()).filter(Boolean) : [],
  )
  const [selectedStorage, setSelectedStorage] = useState([])
  const [selectedScreen, setSelectedScreen] = useState([])
  const [selectedOs, setSelectedOs] = useState([])
  const [priceRange, setPriceRange] = useState([0, 50000])
  const [priceTouched, setPriceTouched] = useState(false)
  const [sortBy, setSortBy] = useState(urlSort)
  const [viewMode, setViewMode] = useState('grid')
  const [currentPage, setCurrentPage] = useState(1)
  const [compareSelected, setCompareSelected] = useState(false)

  const itemRefs = useRef(new Map())
  const catalogTopRef = useRef(null)
  const prevPositionsRef = useRef(new Map())
  const activeFlipAnimsRef = useRef(new Map())
  const hasRestoredRef = useRef(false)
  const pendingScrollRestoreRef = useRef(null)
  const prevFilterSignatureRef = useRef('')

  // Restore saved filters, sort, page, and scroll when returning via browser Back
  useEffect(() => {
    if (typeof window === 'undefined' || hasRestoredRef.current) return
    hasRestoredRef.current = true
    try {
      const navEntries = window.performance?.getEntriesByType?.('navigation')
      const navType = navEntries?.[0]?.type
      const popNav = sessionStorage.getItem('pcs_last_nav_pop') === '1'
      if (popNav || navType === 'back_forward') {
        sessionStorage.removeItem('pcs_last_nav_pop')
        const raw = sessionStorage.getItem(CATALOG_STATE_KEY)
        if (raw) {
          const saved = JSON.parse(raw)
          const currentQs = searchParams?.toString() || ''
          if (saved && saved.qs === currentQs) {
            if (Array.isArray(saved.selectedBrands)) setSelectedBrands(saved.selectedBrands)
            if (Array.isArray(saved.selectedStorage)) setSelectedStorage(saved.selectedStorage)
            if (Array.isArray(saved.selectedScreen)) setSelectedScreen(saved.selectedScreen)
            if (Array.isArray(saved.selectedOs)) setSelectedOs(saved.selectedOs)
            if (Array.isArray(saved.priceRange) && saved.priceRange.length === 2) {
              setPriceRange(saved.priceRange)
              setPriceTouched(Boolean(saved.priceTouched))
            }
            if (saved.sortBy) setSortBy(saved.sortBy)
            if (saved.viewMode) setViewMode(saved.viewMode)
            if (typeof saved.currentPage === 'number' && saved.currentPage >= 1) {
              setCurrentPage(saved.currentPage)
            }
            if (typeof saved.scrollY === 'number' && saved.scrollY > 0) {
              pendingScrollRestoreRef.current = saved.scrollY
            }
          }
        }
      }
    } catch {
      // ignore storage failures
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Persist catalog filters, sort, page, and scroll position for Back navigation
  useEffect(() => {
    if (typeof window === 'undefined' || loading) return undefined
    const saveState = () => {
      if (pendingScrollRestoreRef.current !== null) return
      try {
        sessionStorage.setItem(
          CATALOG_STATE_KEY,
          JSON.stringify({
            qs: searchParams?.toString() || '',
            selectedBrands,
            selectedStorage,
            selectedScreen,
            selectedOs,
            priceRange,
            priceTouched,
            sortBy,
            viewMode,
            currentPage,
            scrollY: window.scrollY || 0,
          })
        )
      } catch {
        // ignore storage failures
      }
    }

    saveState()
    let scrollTimer = null
    const onScroll = () => {
      if (scrollTimer) return
      scrollTimer = window.setTimeout(() => {
        scrollTimer = null
        saveState()
      }, 150)
    }
    const saveOnLeave = (e) => {
      const link = e.target?.closest?.('a[href*="/products/"]')
      if (link) {
        saveState()
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('click', saveOnLeave, true)
    return () => {
      if (scrollTimer) window.clearTimeout(scrollTimer)
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('click', saveOnLeave, true)
    }
  }, [
    loading,
    searchParams,
    selectedBrands,
    selectedStorage,
    selectedScreen,
    selectedOs,
    priceRange,
    priceTouched,
    sortBy,
    viewMode,
    currentPage,
  ])

  const maxCatalogPrice = useMemo(() => {
    if (!Array.isArray(products) || products.length === 0) return 25000
    const highest = products.reduce((max, p) => Math.max(max, Number(p.price) || 0), 0)
    return Math.max(5000, Math.ceil(highest / 500) * 500)
  }, [products])

  useEffect(() => {
    if (!priceTouched) {
      setPriceRange([0, maxCatalogPrice])
    }
  }, [maxCatalogPrice, priceTouched])

  useEffect(() => {
    setSortBy(urlSort || 'popularity')
  }, [urlSort])

  const handleSortChange = (nextSort) => {
    setSortBy(nextSort)
    const params = new URLSearchParams(searchParams?.toString() || '')
    if (nextSort && nextSort !== 'popularity') {
      params.set('sort', nextSort)
    } else {
      params.delete('sort')
    }
    const qs = params.toString()
    router.replace(qs ? `/products?${qs}` : '/products', { scroll: false })
  }

  // Sync searchQuery & brand when URL query param changes
  useEffect(() => {
    setSearchQuery(urlSearch)
  }, [urlSearch])

  useEffect(() => {
    setSelectedBrands(
      urlBrand ? urlBrand.split(',').map((b) => b.trim()).filter(Boolean) : [],
    )
  }, [urlBrand])

  useEffect(() => {
    const nextCat = urlCategory || 'all'
    setSelectedCategory(nextCat)
    setSelectedCondition('all')
  }, [urlCategory])

  // Fetch live products from backend only when search changes or SSR provided no initial list
  useEffect(() => {
    if (hasInitialProducts && !urlSearch.trim()) {
      setProducts(initialProducts)
      setLoading(false)
      return undefined
    }

    let isMounted = true
    setLoading(true)
    const fetchParams = { limit: 50 }
    if (urlSearch.trim()) {
      fetchParams.search = urlSearch.trim()
    }
    getProducts(fetchParams)
      .then((res) => {
        if (isMounted && res?.products) {
          setProducts(res.products)
        }
      })
      .catch((err) => {
        console.warn('Failed to fetch live products:', err.message)
      })
      .finally(() => {
        if (isMounted) setLoading(false)
      })
    return () => {
      isMounted = false
    }
  }, [urlSearch, hasInitialProducts, initialProducts])

  const toggleFilterValue = (setter) => (value) => {
    setter((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value],
    )
  }

  const handleToggleBrand = toggleFilterValue(setSelectedBrands)
  const handleToggleStorage = toggleFilterValue(setSelectedStorage)
  const handleToggleScreen = toggleFilterValue(setSelectedScreen)
  const handleToggleOs = toggleFilterValue(setSelectedOs)

  const handleSelectCategory = (catId) => {
    const nextCat = catId || 'all'
    setSelectedCategory(nextCat)
    setSelectedCondition('all')
    setCurrentPage(1)
    const params = new URLSearchParams(searchParams?.toString() || '')
    if (nextCat && nextCat !== 'all') {
      params.set('category', nextCat)
    } else {
      params.delete('category')
      params.delete('cat')
    }
    const qs = params.toString()
    router.push(qs ? `/products?${qs}` : '/products')
  }

  const handleClearSearch = () => {
    setSearchQuery('')
    const params = new URLSearchParams(searchParams?.toString() || '')
    params.delete('search')
    params.delete('q')
    const qs = params.toString()
    router.push(qs ? `/products?${qs}` : '/products')
  }

  const handleClearAll = () => {
    setSelectedCategory('all')
    setSelectedCondition('all')
    setSelectedBrands([])
    setSelectedStorage([])
    setSelectedScreen([])
    setSelectedOs([])
    setPriceTouched(false)
    setPriceRange([0, maxCatalogPrice])
    setCurrentPage(1)
    setSearchQuery('')
    router.push('/products')
  }

  // Filtered & sorted products
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        // Search query filter (instant client-side filtering)
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase().trim()
          const matchName = (p.name || p.title || '').toLowerCase().includes(q)
          const matchBrand = (p.brand || '').toLowerCase().includes(q)
          const matchCat = (
            p.categoryName ||
            p.categorySlug ||
            (p.category && (p.category.name || p.category.slug)) ||
            ''
          ).toLowerCase().includes(q)
          const matchDesc = (p.description || '').toLowerCase().includes(q)
          const matchCpu = (p.specs?.cpu || p.specs?.processor || '').toLowerCase().includes(q)
          const matchSku = (p.sku || '').toLowerCase().includes(q)
          if (!matchName && !matchBrand && !matchCat && !matchDesc && !matchCpu && !matchSku) {
            return false
          }
        }

        // Category filter (Dynamic matching for divisions, pre-owned, laptops, desktops, accessories, components)
        if (!matchesSelectedCategory(p, selectedCategory)) {
          return false
        }

        
        // Hardware Condition filter (Brand-New vs Pre-Owned)
        if (selectedCondition === 'pre-owned') {
          if (!isPreOwnedProduct(p)) return false
        } else if (selectedCondition === 'brand-new') {
          if (isPreOwnedProduct(p)) return false
        }

        // Brand filter (case-insensitive)
        if (selectedBrands.length > 0) {
          const pBrand = (p.brand || '').trim().toLowerCase()
          const brandMatch = selectedBrands.some((b) => b.toLowerCase() === pBrand)
          if (!brandMatch) return false
        }

        // Storage, Screen Size, Operating System filters
        const specText = [
          p.specs?.storage,
          p.specs?.ssd,
          p.specs?.screen,
          p.specs?.display,
          p.specs?.os,
          p.name,
          p.title,
          p.description,
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase()

        const normalizedSpecText = specText.replace(/\s+/g, '')

        if (
          selectedStorage.length > 0 &&
          !selectedStorage.some((s) => normalizedSpecText.includes(s.toLowerCase().replace(/\s+/g, '')))
        ) {
          return false
        }
        if (
          selectedScreen.length > 0 &&
          !selectedScreen.some((s) => specText.includes(s.toLowerCase().replace('"', '')))
        ) {
          return false
        }
        if (
          selectedOs.length > 0 &&
          !selectedOs.some((s) => specText.includes(s.toLowerCase()))
        ) {
          return false
        }

        // Price filter
        const price = Number(p.price) || 0
        if (price < priceRange[0] || price > priceRange[1]) {
          return false
        }

        return true
      })
      .sort((a, b) => {
        if (sortBy === 'newest') {
          const dateB = new Date(b.createdAt || b.updatedAt || 0).getTime()
          const dateA = new Date(a.createdAt || a.updatedAt || 0).getTime()
          if (dateB !== dateA) return dateB - dateA
          return (b.id || 0) > (a.id || 0) ? 1 : -1
        }
        if (sortBy === 'price-low') return (Number(a.price) || 0) - (Number(b.price) || 0)
        if (sortBy === 'price-high') return (Number(b.price) || 0) - (Number(a.price) || 0)
        if (sortBy === 'rating') return (Number(b.rating) || 0) - (Number(a.rating) || 0)
        return (a.sortOrder || 0) - (b.sortOrder || 0) // popularity default
      })
  }, [
    products,
    searchQuery,
    selectedCategory,
    selectedCondition,
    selectedBrands,
    selectedStorage,
    selectedScreen,
    selectedOs,
    priceRange,
    sortBy,
  ])

  const PRODUCTS_PER_PAGE = 9
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE))
  const safePage = Math.min(Math.max(1, currentPage), totalPages)

  // Reset to first page when filter values change (without wiping restored page on mount)
  useEffect(() => {
    const signature = JSON.stringify({
      searchQuery,
      selectedCategory,
      selectedCondition,
      selectedBrands,
      selectedStorage,
      selectedScreen,
      selectedOs,
      priceRange,
      sortBy,
    })
    if (prevFilterSignatureRef.current && prevFilterSignatureRef.current !== signature) {
      setCurrentPage(1)
    }
    prevFilterSignatureRef.current = signature
  }, [
    searchQuery,
    selectedCategory,
    selectedCondition,
    selectedBrands,
    selectedStorage,
    selectedScreen,
    selectedOs,
    priceRange,
    sortBy,
  ])

  const handlePageChange = (nextPage) => {
    const clamped = Math.min(Math.max(1, nextPage), totalPages)
    setCurrentPage(clamped)
    if (typeof window !== 'undefined') {
      if (catalogTopRef.current) {
        const top = catalogTopRef.current.getBoundingClientRect().top + window.scrollY - 96
        window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    }
  }

  // Slice products for active page
  const paginatedProducts = useMemo(() => {
    const start = (safePage - 1) * PRODUCTS_PER_PAGE
    return filteredProducts.slice(start, start + PRODUCTS_PER_PAGE)
  }, [filteredProducts, safePage])

  // Restore scroll position once products finish loading after Back navigation
  useEffect(() => {
    if (loading || pendingScrollRestoreRef.current === null) return undefined
    const targetY = pendingScrollRestoreRef.current
    const applyScroll = () => {
      window.scrollTo({ top: targetY, behavior: 'auto' })
    }
    const rafId = window.requestAnimationFrame(applyScroll)
    const timerId = window.setTimeout(() => {
      applyScroll()
      pendingScrollRestoreRef.current = null
    }, 90)
    return () => {
      window.cancelAnimationFrame(rafId)
      window.clearTimeout(timerId)
    }
  }, [loading, paginatedProducts])

  // FLIP animation when sort/filter reorders visible products (interruptible)
  useLayoutEffect(() => {
    if (typeof window === 'undefined' || loading) return
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const scrollX = window.scrollX || 0
    const scrollY = window.scrollY || 0
    const nextPositions = new Map()

    itemRefs.current.forEach((node, id) => {
      if (!node || !node.isConnected) return
      const rect = node.getBoundingClientRect()
      nextPositions.set(id, {
        left: rect.left + scrollX,
        top: rect.top + scrollY,
      })
    })

    if (!reducedMotion && prevPositionsRef.current.size > 0) {
      nextPositions.forEach((nextRect, id) => {
        const node = itemRefs.current.get(id)
        const prevRect = prevPositionsRef.current.get(id)
        if (!node || typeof node.animate !== 'function') return

        activeFlipAnimsRef.current.get(id)?.cancel()

        if (prevRect) {
          const dx = prevRect.left - nextRect.left
          const dy = prevRect.top - nextRect.top
          if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
            const anim = node.animate(
              [
                { transform: `translate3d(${dx}px, ${dy}px, 0)` },
                { transform: 'translate3d(0, 0, 0)' },
              ],
              {
                duration: 280,
                easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
              }
            )
            activeFlipAnimsRef.current.set(id, anim)
          }
        } else {
          const anim = node.animate(
            [
              { opacity: 0, transform: 'scale(0.97)' },
              { opacity: 1, transform: 'scale(1)' },
            ],
            {
              duration: 210,
              easing: 'ease-out',
            }
          )
          activeFlipAnimsRef.current.set(id, anim)
        }
      })
    }

    prevPositionsRef.current = nextPositions
  }, [paginatedProducts, loading, viewMode])

  // Category-scoped products so sidebar Brand filters & counts match the active category
  const categoryScopedProducts = useMemo(
    () => products.filter((p) => matchesSelectedCategory(p, selectedCategory)),
    [products, selectedCategory]
  )

  return (
    <div className={`w-full max-w-full overflow-x-clip bg-[#F5F6F8] min-h-screen pb-14 ${isRtl ? 'rtl' : 'ltr'}`}>
      {/* 1. Hero Banner with product.png */}
      <ProductsHeroBanner />

      {/* 2. Category Filter Carousel Bar */}
      <CategoryFilterBar
        selectedCategory={selectedCategory}
        onSelectCategory={handleSelectCategory}
      />

      {/* 3. Main Catalog Section (Filters Sidebar + Products Grid) */}
      <div className="max-w-[1450px] mx-auto px-4 lg:px-6 mt-3 sm:mt-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
          {/* Left Column: Filter Sidebar (col-span-3) */}
          <div className="min-w-0 lg:col-span-3">
            <ProductFilterSidebar
              products={categoryScopedProducts}
              selectedCondition={selectedCondition}
              onSelectCondition={(cond) => {
                setSelectedCondition(cond)
                setCurrentPage(1)
              }}
              selectedBrands={selectedBrands}
              onToggleBrand={handleToggleBrand}
              priceRange={priceRange}
              maxCatalogPrice={maxCatalogPrice}
              onChangePriceRange={(nextRange) => {
                setPriceTouched(true)
                setPriceRange(nextRange)
              }}
              selectedStorage={selectedStorage}
              onToggleStorage={handleToggleStorage}
              selectedScreen={selectedScreen}
              onToggleScreen={handleToggleScreen}
              selectedOs={selectedOs}
              onToggleOs={handleToggleOs}
              onClearAll={handleClearAll}
            />
          </div>

          {/* Right Column: Catalog Grid (col-span-9) */}
          <div ref={catalogTopRef} className="min-w-0 lg:col-span-9 flex flex-col gap-4">
            {/* Header Control Row: Title + Sort + View Mode */}
            <div className="w-full max-w-full bg-white rounded-xl border border-border px-4 py-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-xs">
              {/* Left Title + Count + Search Chip */}
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-[17px] sm:text-[18px] font-bold text-charcoal">
                  {selectedCategory === 'gaming'
                    ? (isArabic ? 'قسم الألعاب' : 'Gaming')
                    : selectedCategory === 'business'
                      ? (isArabic ? 'أجهزة الأعمال' : 'Business')
                      : selectedCategory === 'pre-owned'
                        ? (isArabic ? 'مستعمل مضمون' : 'Genuine Pre-Owned')
                        : selectedCategory === 'accessories'
                          ? (isArabic ? 'الملحقات' : 'Accessories')
                          : (isArabic ? 'جميع المنتجات' : 'All Products')}{' '}
                  <span className="text-[13px] font-normal text-muted-text">
                    (<AnimatedCounter value={filteredProducts.length} /> {isArabic ? 'عنصر' : 'Items'})
                  </span>
                </h2>

                {searchQuery.trim() && (
                  <div className="inline-flex items-center gap-1.5 bg-soft-grey border border-border text-action-red px-2.5 py-1 rounded-full text-[12px] font-medium shadow-2xs">
                    <span>
                      {isArabic ? 'البحث عن:' : 'Search:'}{' '}
                      <strong className="text-action-red font-semibold">"{searchQuery}"</strong>
                    </span>
                    <button
                      type="button"
                      onClick={handleClearSearch}
                      aria-label="Clear search"
                      className="w-4 h-4 rounded-full hover:bg-soft-grey flex items-center justify-center transition-colors cursor-pointer text-action-red"
                      title={isArabic ? 'إزالة البحث' : 'Clear search'}
                    >
                      <svg viewBox="0 0 20 20" fill="currentColor" className="w-3 h-3" aria-hidden="true">
                        <path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z" />
                      </svg>
                    </button>
                  </div>
                )}
              </div>

              {/* Right Sort & View Controls */}
              <div className="flex min-w-0 items-center gap-2 w-full sm:w-auto justify-between sm:justify-end">
                {/* Sort By Dropdown */}
                <div className="flex min-w-0 items-center gap-2 text-[12.5px] text-muted-text">
                  <span className="whitespace-nowrap font-medium">{isArabic ? 'الترتيب حسب:' : 'Sort By:'}</span>
                  <select
                    value={sortBy}
                    onChange={(e) => handleSortChange(e.target.value)}
                    className="max-w-[240px] min-w-0 bg-white border border-border rounded-lg px-2.5 py-1.5 text-[12.5px] font-medium text-charcoal focus:outline-none focus:ring-1 focus:ring-action-red cursor-pointer"
                  >
                    <option value="popularity">{isArabic ? 'الأكثر شيوعاً' : 'Popularity / Best Selling'}</option>
                    <option value="newest">{isArabic ? 'وصل حديثاً' : 'Newest First'}</option>
                    <option value="price-high">{isArabic ? 'السعر: من الأعلى للأقل (الأغلى أولاً)' : 'Most Expensive First (Price: High to Low)'}</option>
                    <option value="price-low">{isArabic ? 'السعر: من الأقل للأعلى' : 'Price: Low to High'}</option>
                    <option value="rating">{isArabic ? 'تقييم العملاء' : 'Customer Rating'}</option>
                  </select>
                </div>

                {/* View Mode Toggle: Grid & List */}
                <div className="inline-flex items-center gap-1 bg-soft-grey p-1 rounded-xl shrink-0">
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
                    aria-label="Grid view"
                    className={`w-9 h-9 inline-flex items-center justify-center rounded-lg transition-colors cursor-pointer ${
                      viewMode === 'grid'
                        ? 'bg-action-red text-white shadow-xs'
                        : 'text-muted-text hover:text-charcoal'
                    }`}
                  >
                    <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                      <rect x="2" y="2" width="7" height="7" rx="1.5" />
                      <rect x="11" y="2" width="7" height="7" rx="1.5" />
                      <rect x="2" y="11" width="7" height="7" rx="1.5" />
                      <rect x="11" y="11" width="7" height="7" rx="1.5" />
                    </svg>
                  </button>

                  <button
                    type="button"
                    onClick={() => setViewMode('list')}
                    aria-label="List view"
                    className={`w-9 h-9 inline-flex items-center justify-center rounded-lg transition-colors cursor-pointer ${
                      viewMode === 'list'
                        ? 'bg-action-red text-white shadow-xs'
                        : 'text-muted-text hover:text-charcoal'
                    }`}
                  >
                    <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                      <path fillRule="evenodd" d="M2 4.75A.75.75 0 0 1 2.75 4h14.5a.75.75 0 0 1 0 1.5H2.75A.75.75 0 0 1 2 4.75ZM2 10a.75.75 0 0 1 .75-.75h14.5a.75.75 0 0 1 0 1.5H2.75A.75.75 0 0 1 2 10Zm0 5.25a.75.75 0 0 1 .75-.75h14.5a.75.75 0 0 1 0 1.5H2.75a.75.75 0 0 1-.75-.75Z" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Product Cards Grid */}
            {loading ? (
              <ProductCardSkeleton
                count={9}
                gridClass={
                  viewMode === 'grid'
                    ? 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5'
                    : 'flex flex-col gap-3.5'
                }
              />
            ) : filteredProducts.length === 0 ? (
              <div className="bg-white rounded-2xl border border-border p-12 text-center shadow-xs">
                <div className="w-14 h-14 mx-auto mb-3.5 rounded-full bg-red-50 text-action-red flex items-center justify-center">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7" aria-hidden="true">
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.35-4.35" />
                    <line x1="8" y1="11" x2="14" y2="11" />
                  </svg>
                </div>
                <p className="text-[16px] font-bold text-charcoal">
                  {searchQuery.trim()
                    ? (isArabic ? `لا توجد منتجات تطابق "${searchQuery}"` : `No products found matching "${searchQuery}"`)
                    : (isArabic ? 'لا توجد منتجات تطابق الفلاتر المحددة.' : 'No products found matching your filters.')}
                </p>
                <p className="mt-1 text-[13px] text-muted-text max-w-md mx-auto">
                  {searchQuery.trim()
                    ? (isArabic ? 'تحقق من الأخطاء الإملائية أو جرب كلمات بحث بديلة مثل HP، Dell، Gaming، أو RTX.' : 'Check for typos or try searching with alternative keywords like HP, Dell, Gaming, or RTX.')
                    : (isArabic ? 'جرب ضبط نطاق السعر أو إعادة تعيين الفلاتر المحددة.' : 'Try adjusting the price range or resetting selected filters.')}
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                  {searchQuery.trim() && (
                    <button
                      type="button"
                      onClick={handleClearSearch}
                      className="px-4 py-2 bg-action-red text-white text-[13px] font-semibold rounded-lg hover:bg-action-red transition-colors cursor-pointer shadow-xs"
                    >
                      {isArabic ? 'مسح البحث وعرض الكل' : 'Clear Search & View All'}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleClearAll}
                    className="px-4 py-2 bg-gray-100 text-charcoal hover:bg-gray-200 text-[13px] font-semibold rounded-lg transition-colors cursor-pointer"
                  >
                    {isArabic ? 'إعادة تعيين جميع الفلاتر' : 'Reset All Filters'}
                  </button>
                </div>
              </div>
            ) : (
              <div
                className={
                  viewMode === 'grid'
                    ? 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5'
                    : 'flex flex-col gap-3.5'
                }
              >
                {paginatedProducts.map((product) => {
                  const pid = product.slug || product._id || product.id
                  return (
                    <div
                      key={pid}
                      className="h-full"
                      ref={(el) => {
                        if (el) itemRefs.current.set(pid, el)
                        else itemRefs.current.delete(pid)
                      }}
                    >
                      <ProductGridItem product={product} viewMode={viewMode} />
                    </div>
                  )
                })}
              </div>
            )}

            {/* Bottom Row: Item Count & Dynamic Pagination */}
            <div className="mt-5 bg-white rounded-2xl px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xs">
              {/* Left: Product count & Compare */}
              <div className="flex items-center gap-4">
                <label className="min-h-11 flex items-center gap-2 text-[12.5px] font-medium text-charcoal cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={compareSelected}
                    onChange={(e) => setCompareSelected(e.target.checked)}
                    className="w-4 h-4 rounded border-border text-action-red focus:ring-action-red cursor-pointer accent-action-red"
                  >
                  </input>
                  <span>{isArabic ? 'مقارنة المحددة (0)' : 'Compare Selected (0)'}</span>
                </label>
                <span className="text-[12.5px] text-muted-text">
                  {filteredProducts.length > 0
                    ? isArabic
                      ? `عرض ${(safePage - 1) * PRODUCTS_PER_PAGE + 1} إلى ${Math.min(
                          safePage * PRODUCTS_PER_PAGE,
                          filteredProducts.length,
                        )} من أصل ${filteredProducts.length} منتج`
                      : `Showing ${(safePage - 1) * PRODUCTS_PER_PAGE + 1} to ${Math.min(
                          safePage * PRODUCTS_PER_PAGE,
                          filteredProducts.length,
                        )} of ${filteredProducts.length} items`
                    : isArabic
                    ? 'عرض 0 منتج'
                    : 'Showing 0 items'}
                </span>
              </div>

              {/* Right: Dynamic Pagination Controls */}
              {totalPages > 1 && (
                <div className="flex items-center gap-1 sm:gap-1.5 text-[12.5px]">
                  {/* Previous */}
                  <button
                    type="button"
                    disabled={safePage <= 1}
                    onClick={() => handlePageChange(safePage - 1)}
                    className="px-2.5 py-1 text-muted-text hover:text-charcoal disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer flex items-center gap-1 transition-colors"
                  >
                    <span>{isArabic ? 'السابق >' : '< Previous'}</span>
                  </button>

                  {/* Page numbers */}
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
                    const isActive = safePage === page
                    return (
                      <button
                        key={page}
                        type="button"
                        onClick={() => handlePageChange(page)}
                        className={`w-7 h-7 rounded-full text-[12px] font-bold flex items-center justify-center transition-all cursor-pointer ${
                          isActive
                            ? 'bg-action-red text-white shadow-xs'
                            : 'text-muted-text hover:bg-soft-grey'
                        }`}
                      >
                        {page}
                      </button>
                    )
                  })}

                  {/* Next */}
                  <button
                    type="button"
                    disabled={safePage >= totalPages}
                    onClick={() => handlePageChange(safePage + 1)}
                    className="px-2.5 py-1 font-medium text-charcoal hover:text-action-red cursor-pointer flex items-center gap-1 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <span>{isArabic ? '< التالي' : 'Next >'}</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
