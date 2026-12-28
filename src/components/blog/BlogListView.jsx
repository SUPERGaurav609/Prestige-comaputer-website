'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { getBlogs } from '../../services/blogApi'
import { useLanguage } from '../../context/LanguageContext'

const FALLBACK_IMG = '/banner/product.png'

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
    </svg>
  )
}

function CalendarIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="w-3.5 h-3.5 shrink-0 text-[#DC1414]" aria-hidden="true">
      <rect x="2" y="3" width="12" height="11" rx="2" />
      <path d="M5 1.8v2.4M11 1.8v2.4M2 6.5h12" />
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5 shrink-0" aria-hidden="true">
      <circle cx="8" cy="8" r="6" />
      <path d="M8 4.8v3.4l2.2 1.3" />
    </svg>
  )
}

function ArrowRightIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  )
}

function ChevronLeftIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 rtl:rotate-180" aria-hidden="true">
      <path d="M10 4L6 8l4 4" />
    </svg>
  )
}

function ChevronRightIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 rtl:rotate-180" aria-hidden="true">
      <path d="M6 4l4 4-4 4" />
    </svg>
  )
}

function ArticleIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-12 h-12 text-[#d1d5db]" aria-hidden="true">
      <rect x="8" y="6" width="32" height="36" rx="3" />
      <path d="M15 16h18M15 22h18M15 28h12" />
    </svg>
  )
}

function BlogCard({ post, isRtl }) {
  const img = post.coverImage || FALLBACK_IMG
  const formattedDate = post.createdAt
    ? new Date(post.createdAt).toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })
    : ''

  return (
    <article className="bg-white rounded-[5px] border border-slate-200/90 overflow-hidden shadow-[0_6px_18px_rgba(15,23,42,0.04)] hover:shadow-[0_14px_30px_rgba(15,23,42,0.09)] hover:border-[#DC1414]/45 hover:-translate-y-0.5 transition-all duration-200 flex flex-col min-h-[470px] sm:min-h-[490px] group">
      <Link href={`/blog/${post.slug}`} className="relative h-60 sm:h-64 overflow-hidden bg-slate-100 block shrink-0">
        <img
          src={img}
          alt={post.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          loading="lazy"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/55 via-black/15 to-transparent"
        />
        {post.category && (
          <span className="absolute top-3 start-3 px-2.5 py-1 rounded-[5px] text-[11px] font-bold uppercase tracking-wide bg-[#DC1414] text-white leading-none shadow-xs">
            {post.category}
          </span>
        )}
        {post.readTime && (
          <span className="absolute bottom-3 end-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-[5px] text-[11px] font-semibold bg-black/70 backdrop-blur-sm text-white leading-none">
            <ClockIcon />
            <span>{post.readTime}</span>
          </span>
        )}
      </Link>

      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 text-[11.5px] text-slate-500 mb-3 font-medium">
          <span className="inline-flex items-center gap-1.5">
            <CalendarIcon />
            <span>{formattedDate}</span>
          </span>
          {typeof post.views === 'number' && post.views > 0 && (
            <span className="text-[11px] text-slate-400">
              {post.views} {isRtl ? 'مشاهدة' : 'views'}
            </span>
          )}
        </div>

        <h2 className="text-[17px] font-extrabold text-charcoal leading-snug group-hover:text-[#DC1414] transition-colors line-clamp-2">
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </h2>

        {post.excerpt && (
          <p className="text-[13px] text-slate-600 mt-3 line-clamp-3 leading-relaxed flex-1">
            {post.excerpt}
          </p>
        )}

        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            {post.author?.avatar ? (
              <img
                src={post.author.avatar}
                alt={post.author.name}
                className="w-7 h-7 rounded-full object-cover border border-slate-200 shrink-0"
              />
            ) : (
              <div className="w-7 h-7 rounded-full bg-[#FEF2F2] border border-[#FECACA]/70 flex items-center justify-center text-[#DC1414] text-[11px] font-extrabold shrink-0">
                {(post.author?.name || 'P')[0]}
              </div>
            )}
            <span className="text-[12px] font-semibold text-slate-700 truncate">
              {post.author?.name || 'Prestige Computers'}
            </span>
          </div>

          <Link
            href={`/blog/${post.slug}`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[5px] bg-[#F8FAFC] group-hover:bg-[#DC1414] text-charcoal group-hover:text-white text-[12px] font-bold transition-colors shrink-0"
          >
            <span>{isRtl ? 'اقرأ المزيد' : 'Read Article'}</span>
            <ArrowRightIcon />
          </Link>
        </div>
      </div>
    </article>
  )
}

function SkeletonCard() {
  return (
    <div className="bg-white rounded-[5px] border border-slate-200/90 overflow-hidden animate-pulse min-h-[470px] sm:min-h-[490px]">
      <div className="h-60 sm:h-64 bg-slate-200/70" />
      <div className="p-6 space-y-3">
        <div className="h-3 bg-slate-200/70 rounded-[5px] w-1/3" />
        <div className="h-4 bg-slate-200/70 rounded-[5px] w-full" />
        <div className="h-4 bg-slate-200/70 rounded-[5px] w-3/4" />
        <div className="h-3 bg-slate-200/70 rounded-[5px] w-full" />
        <div className="h-3 bg-slate-200/70 rounded-[5px] w-2/3" />
      </div>
    </div>
  )
}

export default function BlogListView() {
  const { isRtl } = useLanguage()
  const [blogs, setBlogs] = useState([])
  const [categories, setCategories] = useState([])
  const [total, setTotal] = useState(0)
  const [pages, setPages] = useState(1)
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    getBlogs({
      category: selectedCategory === 'All' ? '' : selectedCategory,
      search,
      page,
      limit: 12,
    })
      .then((data) => {
        if (cancelled) return
        setBlogs(data.blogs || [])
        setTotal(data.total || 0)
        setPages(data.pages || 1)
        setCategories(['All', ...(data.categories || [])])
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [selectedCategory, search, page])

  return (
    <div className="w-full bg-[#F8FAFC] min-h-screen pb-16 text-charcoal overflow-x-clip">
      {/* FULL-WIDTH BLENDED HERO BANNER (Matches Contact Us / About Us) */}
      <section
        aria-label="Prestige Tech Blog Banner"
        className="relative w-full overflow-hidden bg-charcoal text-white min-h-[250px] sm:min-h-[280px] lg:min-h-[300px] flex items-stretch"
      >
        {/* Right Tech Hardware Background with Smooth Edge Blend */}
        <div
          className={`absolute top-0 ${isRtl ? 'left-0' : 'right-0'} w-full sm:w-[62%] lg:w-[58%] h-full`}
        >
          <img
            src="/banner/product.png"
            alt="Prestige Computers Hardware Guides & Insights"
            className="w-full h-full object-cover object-center"
          />
          <div
            className={`absolute inset-0 bg-gradient-to-t ${
              isRtl ? 'sm:bg-gradient-to-l' : 'sm:bg-gradient-to-r'
            } from-charcoal via-charcoal/70 sm:via-charcoal/25 to-transparent`}
          />
        </div>

        {/* Left Dark Angled Backdrop + Aligned Content */}
        <div className="relative z-10 w-full flex items-stretch">
          <div
            className={`w-full ${
              isRtl ? 'bg-gradient-to-l' : 'bg-gradient-to-r'
            } from-charcoal via-charcoal/95 sm:via-charcoal/85 to-charcoal/35 sm:to-transparent`}
          >
            <div className="max-w-[1450px] mx-auto px-4 lg:px-6 h-full flex flex-col justify-center py-8 sm:py-10 lg:py-12">
              <div className="max-w-[560px]">
                {/* Eyebrow with red accent bar */}
                <div className="flex items-center gap-2 mb-2.5 sm:mb-3">
                  <span className="w-5 sm:w-6 h-[2px] bg-action-red" />
                  <span className="text-[11px] sm:text-[12px] font-bold text-[#e5e7eb] uppercase tracking-[0.14em]">
                    {isRtl ? 'مدونة بريستيج التقنية' : 'Prestige Tech Journal'}
                  </span>
                </div>

                {/* Bold Italic Heading */}
                <h1 className="text-[34px] sm:text-[44px] lg:text-[52px] font-bold italic tracking-[-0.03em] leading-[1.08] text-white">
                  {isRtl ? (
                    <>أدلة <span className="text-action-red">ومقالات</span></>
                  ) : (
                    <>Tech Guides &amp; <span className="text-action-red">Blog</span></>
                  )}
                </h1>

                {/* Subtitle */}
                <p className="mt-3 sm:mt-4 text-[13px] sm:text-[14.5px] lg:text-[15.5px] text-[#d1d5db] font-normal leading-relaxed max-w-[480px]">
                  {isRtl
                    ? 'نصائح شراء الخبراء، مقارنات الأداء، وإرشادات تجميع أجهزة الألعاب ومحطات العمل في قطر.'
                    : 'Expert buying advice, benchmark comparisons, and custom PC builds from our Doha hardware specialists.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT: TOOLBAR + ALL BLOG CARDS GRID */}
      <div className="max-w-[1450px] mx-auto px-4 lg:px-6 pt-8 sm:pt-10">
        {/* Search & Category Filter Bar */}
        <div className="bg-white rounded-[5px] border border-slate-200/90 p-3.5 sm:p-4 mb-7 shadow-2xs flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
          {/* Categories + Count */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 lg:pb-0">
            {(categories.length > 1 ? categories : ['All']).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat)
                  setPage(1)
                }}
                className={`px-3.5 py-2 rounded-[5px] text-[12.5px] font-bold transition-all whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#DC1414] text-white shadow-2xs'
                    : 'bg-[#F8FAFC] border border-slate-200/80 text-slate-600 hover:border-[#DC1414]/40 hover:text-[#DC1414]'
                }`}
              >
                {cat === 'All' ? (isRtl ? 'الكل' : 'All Articles') : cat}
              </button>
            ))}
            {!loading && (
              <span className="ms-1 text-[12px] font-semibold text-slate-400 whitespace-nowrap">
                ({total} {isRtl ? 'مقال' : total === 1 ? 'Article' : 'Articles'})
              </span>
            )}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-[320px] shrink-0">
            <div className="absolute left-3 rtl:left-auto rtl:right-3 top-1/2 -translate-y-1/2 pointer-events-none">
              <SearchIcon />
            </div>
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value)
                setPage(1)
              }}
              placeholder={isRtl ? 'ابحث في المقالات والأدلة...' : 'Search guides, GPUs, laptops...'}
              className="w-full pl-9 pr-3.5 rtl:pr-9 rtl:pl-3.5 py-2 rounded-[5px] border border-slate-200/90 bg-[#F8FAFC] focus:bg-white text-[13px] font-medium text-charcoal placeholder:text-slate-400 focus:border-[#DC1414] focus:ring-2 focus:ring-[#DC1414]/15 outline-none transition-all"
            />
          </div>
        </div>

        {/* All Blogs Grid (No Featured Banner) */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : blogs.length === 0 ? (
          <div className="bg-white rounded-[5px] border border-slate-200/90 py-20 text-center shadow-2xs">
            <div className="flex justify-center mb-4 text-[#d1d5db]">
              <ArticleIcon />
            </div>
            <p className="text-[16px] font-bold text-charcoal">
              {isRtl ? 'لم يتم العثور على مقالات' : 'No articles found'}
            </p>
            <p className="text-[13px] text-slate-500 mt-1">
              {isRtl ? 'جرب تصنيفاً أو كلمة بحث أخرى.' : 'Try a different category or search term.'}
            </p>
            {(search || selectedCategory !== 'All') && (
              <button
                type="button"
                onClick={() => {
                  setSearch('')
                  setSelectedCategory('All')
                  setPage(1)
                }}
                className="mt-4 px-4 py-2 bg-[#DC1414] text-white text-[13px] font-semibold rounded-[5px] hover:bg-[#B81111] transition-colors cursor-pointer"
              >
                {isRtl ? 'مسح الفلاتر' : 'Clear Filters'}
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogs.map((post) => (
              <BlogCard key={post._id} post={post} isRtl={isRtl} />
            ))}
          </div>
        )}

        {/* Pagination */}
        {pages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-10">
            <button
              type="button"
              disabled={page === 1}
              onClick={() => setPage((p) => p - 1)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-[13px] font-semibold border border-slate-200 rounded-[5px] bg-white hover:border-[#DC1414] hover:text-[#DC1414] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
            >
              <ChevronLeftIcon /> {isRtl ? 'السابق' : 'Prev'}
            </button>
            <div className="flex items-center gap-1">
              {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPage(p)}
                  className={`w-9 h-9 rounded-[5px] text-[13px] font-bold transition-all cursor-pointer ${
                    page === p
                      ? 'bg-[#DC1414] text-white shadow-2xs'
                      : 'bg-white border border-slate-200 text-slate-600 hover:border-[#DC1414]/40'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
            <button
              type="button"
              disabled={page === pages}
              onClick={() => setPage((p) => p + 1)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-[13px] font-semibold border border-slate-200 rounded-[5px] bg-white hover:border-[#DC1414] hover:text-[#DC1414] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
            >
              {isRtl ? 'التالي' : 'Next'} <ChevronRightIcon />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
