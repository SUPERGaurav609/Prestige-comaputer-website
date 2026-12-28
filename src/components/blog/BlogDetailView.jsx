'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { getBlogBySlug } from '../../services/blogApi'
import { submitEnquiry } from '../../services/enquiryApi'
import companyInfo from '../../data/companyInfo'
import { useLanguage } from '../../context/LanguageContext'

const FALLBACK_IMG = '/banner/product.png'

const DEFAULT_STORE_FAQS = [
  {
    question: 'Are all laptops and custom PCs covered by warranty in Qatar?',
    answer:
      'Yes, every new and certified pre-owned computer at Prestige Computers includes official hardware warranty coverage and direct showroom support in Doha.',
  },
  {
    question: 'Can I inspect the laptop or gaming PC at Al-Mirqab Mall before buying?',
    answer:
      'Absolutely. You can visit our showroom at Office 201, Tower 1, Al-Mirqab Mall, Doha to test performance, display quality, and hardware specifications in person.',
  },
  {
    question: 'Do you build custom RTX PCs and corporate workstation setups to order?',
    answer:
      'Yes, our hardware technicians assemble custom liquid-cooled and air-cooled RTX systems as well as bulk business setups tailored to your budget and workload.',
  },
]

function stripTags(html) {
  return String(html || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ')
    .trim()
}

function buildHtmlWithToc(rawHtml) {
  const html = String(rawHtml || '')
  const tocItems = []
  const usedIds = new Set()

  const processedHtml = html.replace(
    /<h([1-4])([^>]*)>([\s\S]*?)<\/h\1>/gi,
    (fullMatch, levelStr, attrs, inner) => {
      const level = Number(levelStr)
      const text = stripTags(inner)
      if (!text) return fullMatch

      const existingIdMatch = attrs.match(/\sid=["']([^"']+)["']/i)
      let id = existingIdMatch ? existingIdMatch[1] : ''
      if (!id) {
        const baseSlug = text
          .toLowerCase()
          .replace(/[^a-z0-9\u0600-\u06ff]+/gi, '-')
          .replace(/^-+|-+$/g, '') || `section-${tocItems.length + 1}`
        id = baseSlug
        let n = 1
        while (usedIds.has(id)) {
          id = `${baseSlug}-${n++}`
        }
      }
      usedIds.add(id)
      tocItems.push({ level, text, id })

      if (existingIdMatch) return fullMatch
      return `<h${level}${attrs} id="${id}">${inner}</h${level}>`
    },
  )

  return { processedHtml, tocItems }
}

function CalendarIcon({ className = 'w-3.5 h-3.5 shrink-0' }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className={className} aria-hidden="true">
      <rect x="2" y="3" width="12" height="11" rx="2" />
      <path d="M5 1.8v2.4M11 1.8v2.4M2 6.5h12" />
    </svg>
  )
}

function EyeIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5 shrink-0" aria-hidden="true">
      <path d="M1.5 8s2.5-5 6.5-5 6.5 5 6.5 5-2.5 5-6.5 5-6.5-5-6.5-5Z" />
      <circle cx="8" cy="8" r="2" />
    </svg>
  )
}

function ArrowLeftIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5 shrink-0 rtl:rotate-180" aria-hidden="true">
      <path d="M13 8H3M7 4L3 8l4 4" />
    </svg>
  )
}

function SocialShareRow({ url, title, isRtl, compact = false }) {
  const [copied, setCopied] = useState(false)
  const encodedUrl = encodeURIComponent(url || '')
  const encodedTitle = encodeURIComponent(title || '')

  const links = [
    {
      name: 'WhatsApp',
      href: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
      bg: 'bg-[#22C55E] hover:bg-[#16A34A] text-white',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 shrink-0" aria-hidden="true">
          <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.23 8.23 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 11.64c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.26-1.5-1.41-1.75-.15-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.12-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.78 2.72 4.31 3.81.6.26 1.07.42 1.44.54.61.19 1.16.17 1.6.1.49-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.17-.48-.29" />
        </svg>
      ),
    },
    {
      name: 'Facebook',
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      bg: 'bg-[#1877F2] hover:bg-[#1565D8] text-white',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 shrink-0" aria-hidden="true">
          <path d="M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H7.6v3h2.6V21h3.3Z" />
        </svg>
      ),
    },
    {
      name: 'Twitter',
      href: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
      bg: 'bg-[#0EA5E9] hover:bg-[#0284C7] text-white',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 shrink-0" aria-hidden="true">
          <path d="M18.9 4H22l-6.8 7.7L23 20h-6.1l-4.8-6.2L6.7 20H3.6l7.3-8.3L3.4 4h6.3l4.3 5.7L18.9 4Zm-1.1 14.3h1.7L8.6 5.6H6.8l11 12.7Z" />
        </svg>
      ),
    },
    {
      name: 'LinkedIn',
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      bg: 'bg-[#0A66C2] hover:bg-[#084D93] text-white',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 shrink-0" aria-hidden="true">
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
        </svg>
      ),
    },
  ]

  const handleCopy = () => {
    if (typeof window !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {links.map((item) => (
        <a
          key={item.name}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Share on ${item.name}`}
          className={`${item.bg} inline-flex items-center justify-center gap-1.5 rounded-[5px] transition-all shadow-2xs ${
            compact ? 'w-8 h-8' : 'px-3 py-2 text-[12px] font-bold'
          }`}
        >
          {item.icon}
          {!compact && <span>{item.name}</span>}
        </a>
      ))}
      <button
        type="button"
        onClick={handleCopy}
        title={isRtl ? 'نسخ الرابط' : 'Copy link'}
        className={`inline-flex items-center justify-center gap-1 rounded-[5px] border border-slate-200 bg-white hover:border-[#DC1414] hover:text-[#DC1414] text-slate-600 transition-colors cursor-pointer ${
          compact ? 'h-8 px-2.5 text-[11px] font-bold' : 'px-3 py-2 text-[12px] font-bold'
        }`}
      >
        <span>{copied ? (isRtl ? 'تم النسخ' : 'Copied') : (isRtl ? 'نسخ' : 'Copy')}</span>
      </button>
    </div>
  )
}

export default function BlogDetailView({ slug }) {
  const { isRtl } = useLanguage()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [openFaqIdx, setOpenFaqIdx] = useState(0)

  const [enquiry, setEnquiry] = useState({
    fullName: '',
    phone: '',
    email: '',
    message: '',
  })
  const [submittingEnquiry, setSubmittingEnquiry] = useState(false)
  const [enquirySent, setEnquirySent] = useState(false)
  const [enquiryError, setEnquiryError] = useState('')

  useEffect(() => {
    if (!slug) return
    let active = true
    setLoading(true)
    getBlogBySlug(slug)
      .then((res) => {
        if (active) setData(res)
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [slug])

  const blog = data?.blog || null
  const related = data?.related || []

  const { processedHtml, tocItems } = useMemo(
    () => buildHtmlWithToc(blog?.content || ''),
    [blog?.content],
  )

  const faqsToRender = useMemo(() => {
    if (Array.isArray(blog?.faqs) && blog.faqs.length > 0) {
      return blog.faqs
    }
    return DEFAULT_STORE_FAQS
  }, [blog?.faqs])

  const currentUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `https://pcsdoha.net/blog/${slug}`

  const handleTocClick = (id) => {
    const target = document.getElementById(id)
    if (target) {
      const yOffset = -96
      const y = target.getBoundingClientRect().top + window.scrollY + yOffset
      window.scrollTo({ top: y, behavior: 'smooth' })
    }
  }

  const handleEnquirySubmit = async (e) => {
    e.preventDefault()
    if (!enquiry.fullName.trim() || !enquiry.phone.trim() || !enquiry.email.trim()) {
      setEnquiryError(
        isRtl
          ? 'يرجى إدخال الاسم ورقم الهاتف والبريد الإلكتروني.'
          : 'Please enter your name, mobile number, and email.',
      )
      return
    }
    try {
      setSubmittingEnquiry(true)
      setEnquiryError('')
      await submitEnquiry({
        fullName: enquiry.fullName.trim(),
        phone: enquiry.phone.trim(),
        email: enquiry.email.trim(),
        inquiryType: 'General Inquiry',
        subject: `Blog Enquiry: ${blog?.title || slug}`,
        message:
          enquiry.message.trim() ||
          `Customer requested consultation from blog post: ${blog?.title || slug}`,
      })
      setEnquirySent(true)
      setEnquiry({ fullName: '', phone: '', email: '', message: '' })
    } catch (err) {
      setEnquiryError(err?.message || 'Failed to submit enquiry. Please try again.')
    } finally {
      setSubmittingEnquiry(false)
    }
  }

  if (loading) {
    return (
      <div className="w-full bg-[#F6F7F9] min-h-screen pb-16">
        <div className="w-full h-44 bg-gradient-to-br from-[#FBF7F5] to-[#F1F5F9] border-b border-slate-200" />
        <div className="max-w-[1450px] mx-auto px-4 lg:px-6 pt-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-8 space-y-5">
              <div className="h-16 bg-white rounded-xl border border-slate-200 animate-pulse" />
              <div className="h-24 bg-white rounded-xl border border-slate-200 animate-pulse" />
              <div className="h-80 bg-white rounded-xl border border-slate-200 animate-pulse" />
            </div>
            <div className="lg:col-span-4 space-y-5">
              <div className="h-56 bg-white rounded-xl border border-slate-200 animate-pulse" />
              <div className="h-64 bg-white rounded-xl border border-slate-200 animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!blog) {
    return (
      <div className="w-full bg-[#F6F7F9] min-h-screen flex items-center justify-center px-4">
        <div className="text-center bg-white rounded-2xl border border-slate-200 p-8 shadow-xs max-w-md w-full">
          <h2 className="text-xl font-bold text-charcoal">
            {isRtl ? 'المقال غير موجود' : 'Article Not Found'}
          </h2>
          <p className="text-[13.5px] text-slate-500 mt-2">
            {isRtl
              ? 'ربما تم نقل هذا المقال أو أن الرابط غير صحيح.'
              : 'This article may have been removed or the link is incorrect.'}
          </p>
          <Link
            href="/blog"
            className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 bg-[#DC1414] text-white text-[13px] font-bold rounded-[5px] hover:bg-[#B81111] transition-colors"
          >
            <ArrowLeftIcon />
            <span>{isRtl ? 'العودة إلى المدونة' : 'Back to Blog'}</span>
          </Link>
        </div>
      </div>
    )
  }

  const formattedDate = blog.createdAt
    ? new Date(blog.createdAt).toLocaleDateString('en-US', {
        month: 'long',
        day: '2-digit',
        year: 'numeric',
      })
    : ''

  return (
    <div className="w-full bg-[#F6F7F9] min-h-screen pb-16 text-charcoal overflow-x-clip">
      {/* 1. DYNAMIC TOP HERO BANNER (Centered Title + Breadcrumb) */}
      <section
        aria-label="Blog Article Header"
        className="relative w-full overflow-hidden border-b border-slate-200/90 bg-gradient-to-br from-[#FBF6F4] via-[#FAF7F5] to-[#F3F4F6]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 end-0 w-1/2 opacity-40"
          style={{
            backgroundImage: 'radial-gradient(rgba(16,19,24,0.16) 1.2px, transparent 1.2px)',
            backgroundSize: '14px 14px',
            maskImage: 'radial-gradient(circle at 75% 50%, black 20%, transparent 72%)',
            WebkitMaskImage: 'radial-gradient(circle at 75% 50%, black 20%, transparent 72%)',
          }}
        />
        <div className="relative z-10 max-w-[1050px] mx-auto px-4 lg:px-6 py-8 sm:py-11 text-center">
          <h1 className="text-[20px] sm:text-[26px] lg:text-[30px] font-extrabold text-charcoal leading-[1.25] tracking-tight">
            {blog.title}
          </h1>
          <nav
            aria-label="Breadcrumb"
            className="mt-4 flex items-center justify-center gap-2 text-[11.5px] sm:text-[12px] font-bold uppercase tracking-[0.12em] text-slate-500"
          >
            <Link href="/" className="hover:text-[#DC1414] transition-colors">
              {isRtl ? 'الرئيسية' : 'HOME'}
            </Link>
            <span className="text-slate-300">/</span>
            <Link href="/blog" className="hover:text-[#DC1414] transition-colors">
              {isRtl ? 'المدونة' : 'BLOGS'}
            </Link>
            <span className="text-slate-300">/</span>
            <span className="text-[#DC1414]">{isRtl ? 'التفاصيل' : 'DETAILS'}</span>
          </nav>
        </div>
      </section>

      {/* 2. TWO-COLUMN BLOG BODY (8 Cols Main Article + 4 Cols Sidebar) */}
      <div className="max-w-[1450px] mx-auto px-4 lg:px-6 pt-7 sm:pt-9">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-start">
          {/* LEFT MAIN COLUMN: ONE UNIFIED MAIN CARD (5px border-radius + shadow) */}
          <div className="lg:col-span-8">
            <div className="bg-white rounded-[5px] border border-slate-200/90 shadow-[0_12px_34px_rgba(15,23,42,0.08)] p-4 sm:p-6 lg:p-7 space-y-5">
              {/* A. Author, Date, Views & Quick Share Bar Card */}
              <div className="bg-[#F8FAFC] rounded-[5px] border border-slate-200/80 px-4 sm:px-5 py-3.5 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-[#DC1414] text-white flex items-center justify-center shrink-0 shadow-xs">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
                      <path d="M12 12a4.5 4.5 0 1 0-4.5-4.5A4.5 4.5 0 0 0 12 12Zm0 2.25c-4.14 0-7.5 2.02-7.5 4.5v.75h15v-.75c0-2.48-3.36-4.5-7.5-4.5Z" />
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <div className="text-[13.5px] font-bold text-charcoal truncate">
                      By: {blog.author?.name || 'Prestige Computers'}{' '}
                      <span className="font-normal text-slate-500">
                        ({blog.author?.role || 'Tech Expert'})
                      </span>
                    </div>
                    <div className="mt-0.5 flex flex-wrap items-center gap-2 text-[12px] text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <CalendarIcon className="w-3.5 h-3.5 text-[#DC1414]" />
                        <span>{formattedDate}</span>
                      </span>
                      <span className="text-slate-300">•</span>
                      <span className="inline-flex items-center gap-1">
                        <EyeIcon />
                        <span>{(blog.views || 0).toLocaleString()} {isRtl ? 'مشاهدة' : 'Views'}</span>
                      </span>
                      {blog.category && (
                        <>
                          <span className="text-slate-300">•</span>
                          <span className="font-semibold text-[#DC1414]">{blog.category}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-[12px] font-semibold text-slate-500">
                    {isRtl ? 'مشاركة:' : 'Share:'}
                  </span>
                  <SocialShareRow url={currentUrl} title={blog.title} isRtl={isRtl} compact />
                </div>
              </div>

              {/* B. Highlighted Excerpt Box (Crimson Left Accent) */}
              {blog.excerpt && (
                <div className="bg-[#FDF8F8] rounded-[5px] border border-slate-200/80 border-s-4 border-s-[#DC1414] px-5 py-4">
                  <p className="text-[14px] sm:text-[15px] text-slate-700 leading-relaxed font-medium">
                    {blog.excerpt}
                  </p>
                </div>
              )}

              {/* C. Main Cover Image */}
              <div className="rounded-[5px] border border-slate-200/80 overflow-hidden bg-slate-50">
                <img
                  src={blog.coverImage || FALLBACK_IMG}
                  alt={blog.title}
                  className="w-full max-h-[470px] object-cover"
                />
              </div>

              {/* D. Full Article Content (No Read More truncation) */}
              <div className="pt-1">
                <div
                  className="prose prose-sm sm:prose-base max-w-none text-charcoal leading-relaxed [&>h1]:text-[22px] [&>h1]:font-extrabold [&>h1]:text-[#111827] [&>h1]:mt-6 [&>h1]:mb-3 [&>h2]:text-[20px] [&>h2]:font-extrabold [&>h2]:text-[#111827] [&>h2]:mt-6 [&>h2:first-child]:mt-0 [&>h2]:mb-3 [&>h3]:text-[17px] [&>h3]:font-bold [&>h3]:text-[#111827] [&>h3]:mt-5 [&>h3]:mb-2 [&>p]:mb-4 [&>p]:text-[14.5px] [&>p]:text-slate-700 [&>p]:leading-[1.78] [&>ul]:mb-4 [&>ul]:list-disc [&>ul]:pl-5 [&>ul>li]:mb-1.5 [&>ol]:mb-4 [&>ol]:list-decimal [&>ol]:pl-5 [&>ol>li]:mb-1.5 [&>a]:text-[#DC1414] [&>a]:underline [&>blockquote]:border-s-4 [&>blockquote]:border-[#DC1414] [&>blockquote]:ps-5 [&>blockquote]:italic [&>blockquote]:text-slate-600 [&>blockquote]:bg-[#FEF2F2] [&>blockquote]:py-2.5 [&>blockquote]:pe-4 [&>blockquote]:rounded-e-[5px] [&>table]:w-full [&>table]:border-collapse [&>table]:my-5 [&_th]:border [&_th]:border-slate-200 [&_th]:bg-slate-50 [&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_td]:border [&_td]:border-slate-200 [&_td]:px-3 [&_td]:py-2 [&>img]:rounded-[5px] [&>img]:my-5 [&>img]:w-full"
                  dangerouslySetInnerHTML={{ __html: processedHtml }}
                />

                {blog.tags?.length > 0 && (
                  <div className="mt-6 pt-5 border-t border-slate-100 flex items-center gap-2 flex-wrap">
                    <span className="text-[12px] font-bold text-charcoal me-1">
                      {isRtl ? 'الوسوم:' : 'Tags:'}
                    </span>
                    {blog.tags.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 rounded-[5px] bg-[#F8FAFC] border border-slate-200/80 text-slate-600 text-[12px] font-medium"
                      >
                        #{t}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* E. Bottom Share Article Bar Card */}
              <div className="bg-[#F8FAFC] rounded-[5px] border border-slate-200/80 px-4 sm:px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#DC1414] text-white flex items-center justify-center shrink-0">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className="w-4.5 h-4.5" aria-hidden="true">
                      <circle cx="18" cy="5" r="3" />
                      <circle cx="6" cy="12" r="3" />
                      <circle cx="18" cy="19" r="3" />
                      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                      <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-[14.5px] font-extrabold text-charcoal">
                      {isRtl ? 'مشاركة المقال' : 'Share Article'}
                    </h3>
                    <p className="text-[12px] text-slate-500">
                      {isRtl ? 'شارك النصائح التقنية مع شبكتك' : 'Share tech insights with your network'}
                    </p>
                  </div>
                </div>
                <SocialShareRow url={currentUrl} title={blog.title} isRtl={isRtl} />
              </div>

              {/* F. Frequently Asked Questions Accordion inside Main Card */}
              {faqsToRender.length > 0 && (
                <div className="pt-2 border-t border-slate-100">
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-9 h-9 rounded-[5px] bg-[#FEF2F2] text-[#DC1414] flex items-center justify-center shrink-0 font-black text-base">
                      ?
                    </div>
                    <div>
                      <h2 className="text-[18px] sm:text-[20px] font-extrabold text-charcoal leading-tight">
                        {isRtl ? 'الأسئلة الشائعة' : 'Frequently Asked Questions'}
                      </h2>
                      <p className="text-[12.5px] text-slate-500 mt-0.5">
                        {isRtl
                          ? 'إجابات سريعة على أكثر الأسئلة شيوعاً حول هذا الموضوع'
                          : 'Quick answers to common questions related to this article'}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    {faqsToRender.map((faq, idx) => {
                      const isOpen = openFaqIdx === idx
                      return (
                        <div
                          key={idx}
                          className={`rounded-[5px] border transition-colors ${
                            isOpen
                              ? 'border-[#DC1414]/35 bg-[#FFFBFB]'
                              : 'border-slate-200/90 bg-white'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                            aria-expanded={isOpen}
                            className="!min-h-0 w-full px-4 sm:px-5 py-3 flex items-center justify-between gap-3 text-start cursor-pointer"
                          >
                            <span
                              className={`text-[13.5px] sm:text-[14px] font-bold ${
                                isOpen ? 'text-[#DC1414]' : 'text-charcoal'
                              }`}
                            >
                              {idx + 1}. {faq.question}
                            </span>
                            <span
                              className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                                isOpen
                                  ? 'bg-[#DC1414] text-white'
                                  : 'bg-slate-100 text-slate-500'
                              }`}
                            >
                              <svg
                                viewBox="0 0 20 20"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.2"
                                className={`w-3.5 h-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                                aria-hidden="true"
                              >
                                <path d="m5 7.5 5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            </span>
                          </button>
                          {isOpen && (
                            <div className="px-4 sm:px-5 pb-3.5 text-[13px] sm:text-[13.5px] text-slate-600 leading-relaxed">
                              {faq.answer}
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT SIDEBAR (lg:col-span-4) */}
          <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
            {/* 1. Dynamic Table of Contents */}
            {tocItems.length > 0 && (
              <div className="bg-white rounded-[5px] border border-slate-200/90 p-5 shadow-[0_6px_20px_rgba(15,23,42,0.05)]">
                <div className="pb-2.5 mb-2.5 border-b border-slate-100">
                  <div className="inline-flex items-center gap-2 pb-1.5 border-b-2 border-[#DC1414]">
                    <svg viewBox="0 0 20 20" fill="none" stroke="#DC1414" strokeWidth="2" className="w-4 h-4 shrink-0" aria-hidden="true">
                      <line x1="7" y1="5" x2="17" y2="5" />
                      <line x1="7" y1="10" x2="17" y2="10" />
                      <line x1="7" y1="15" x2="17" y2="15" />
                      <circle cx="3.5" cy="5" r="1" fill="#DC1414" />
                      <circle cx="3.5" cy="10" r="1" fill="#DC1414" />
                      <circle cx="3.5" cy="15" r="1" fill="#DC1414" />
                    </svg>
                    <h3 className="text-[14.5px] font-extrabold text-charcoal">
                      {isRtl ? 'جدول المحتويات' : 'Table of Contents'}
                    </h3>
                  </div>
                </div>

                <ul className="space-y-1 max-h-[260px] overflow-y-auto pe-1 text-[13px]">
                  {tocItems.map((item) => (
                    <li key={item.id} className={item.level >= 3 ? 'ps-4' : ''}>
                      <button
                        type="button"
                        onClick={() => handleTocClick(item.id)}
                        className="!min-h-0 !min-w-0 py-1 w-full text-start flex items-start gap-2 text-slate-600 hover:text-[#DC1414] transition-colors leading-snug cursor-pointer"
                      >
                        <span
                          className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${
                            item.level >= 3
                              ? 'border border-[#DC1414]'
                              : 'bg-[#DC1414]'
                          }`}
                        />
                        <span>{item.text}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* 2. Blog Enquiry Card */}
            <div className="bg-white rounded-[5px] border border-slate-200/90 p-5 shadow-[0_6px_20px_rgba(15,23,42,0.05)]">
              <div className="pb-3 mb-4 border-b border-slate-100">
                <div className="inline-flex items-center gap-2 pb-1.5 border-b-2 border-[#DC1414]">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#DC1414" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 shrink-0" aria-hidden="true">
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                  <h3 className="text-[14.5px] font-extrabold text-charcoal">
                    {isRtl ? 'استفسار سريع' : 'Blog Enquiry'}
                  </h3>
                </div>
              </div>

              {enquirySent && (
                <div className="mb-3 p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-[12px] font-semibold">
                  {isRtl
                    ? 'تم إرسال استفسارك بنجاح! سيتواصل معك فريقنا قريباً.'
                    : 'Enquiry submitted! Our Doha team will reach out shortly.'}
                </div>
              )}

              {enquiryError && (
                <div className="mb-3 p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-[#DC1414] text-[12px] font-medium">
                  {enquiryError}
                </div>
              )}

              <form onSubmit={handleEnquirySubmit} className="space-y-2.5">
                <input
                  type="text"
                  required
                  value={enquiry.fullName}
                  onChange={(e) => {
                    setEnquiry((prev) => ({ ...prev, fullName: e.target.value }))
                    if (enquiryError) setEnquiryError('')
                  }}
                  placeholder={isRtl ? 'الاسم الكامل *' : 'Your Name *'}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-[#F8FAFC] focus:bg-white focus:border-[#DC1414] text-[13px] outline-none transition-colors"
                />
                <input
                  type="tel"
                  required
                  value={enquiry.phone}
                  onChange={(e) => {
                    setEnquiry((prev) => ({ ...prev, phone: e.target.value }))
                    if (enquiryError) setEnquiryError('')
                  }}
                  placeholder={isRtl ? 'رقم الجوال *' : 'Mobile Number *'}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-[#F8FAFC] focus:bg-white focus:border-[#DC1414] text-[13px] outline-none transition-colors"
                />
                <input
                  type="email"
                  required
                  value={enquiry.email}
                  onChange={(e) => {
                    setEnquiry((prev) => ({ ...prev, email: e.target.value }))
                    if (enquiryError) setEnquiryError('')
                  }}
                  placeholder={isRtl ? 'البريد الإلكتروني *' : 'Email Address *'}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-[#F8FAFC] focus:bg-white focus:border-[#DC1414] text-[13px] outline-none transition-colors"
                />
                <textarea
                  rows={3}
                  value={enquiry.message}
                  onChange={(e) => setEnquiry((prev) => ({ ...prev, message: e.target.value }))}
                  placeholder={isRtl ? 'اكتب استفسارك أو رسالتك...' : 'Write your query or message...'}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-[#F8FAFC] focus:bg-white focus:border-[#DC1414] text-[13px] outline-none transition-colors resize-none"
                />
                <button
                  type="submit"
                  disabled={submittingEnquiry}
                  className="w-full py-2.5 rounded-lg bg-[#DC1414] hover:bg-[#B81111] text-white text-[13px] font-bold transition-colors cursor-pointer disabled:opacity-60"
                >
                  {submittingEnquiry
                    ? (isRtl ? 'جاري الإرسال...' : 'Submitting...')
                    : (isRtl ? 'إرسال الاستفسار' : 'Submit Enquiry')}
                </button>
              </form>
            </div>

            {/* 3. Recent Articles Card */}
            {related.length > 0 && (
              <div className="bg-white rounded-[5px] border border-slate-200/90 p-5 shadow-[0_6px_20px_rgba(15,23,42,0.05)]">
                <div className="pb-3 mb-4 border-b border-slate-100">
                  <div className="inline-flex items-center gap-2 pb-1.5 border-b-2 border-[#DC1414]">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-[#DC1414] shrink-0" aria-hidden="true">
                      <path d="M13.5 2.5C13.5 2.5 19 7 19 13.5a7 7 0 1 1-14 0c0-3.2 1.6-6.1 3.7-7.9.3-.3.8-.1.8.4.1 1.4.8 2.4 1.7 2.8.2.1.5-.1.4-.3-.5-1.7.1-4.3 1.9-6Z" />
                    </svg>
                    <h3 className="text-[14.5px] font-extrabold text-charcoal">
                      {isRtl ? 'أحدث المقالات' : 'Recent Articles'}
                    </h3>
                  </div>
                </div>

                <div className="divide-y divide-slate-100">
                  {related.map((rp) => (
                    <Link
                      key={rp._id}
                      href={`/blog/${rp.slug}`}
                      className="py-3 first:pt-0 last:pb-0 flex items-start gap-3 group"
                    >
                      <div className="w-16 h-12 rounded-[5px] overflow-hidden bg-slate-100 shrink-0 border border-slate-200/70">
                        <img
                          src={rp.coverImage || FALLBACK_IMG}
                          alt={rp.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          loading="lazy"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h4 className="text-[12.5px] font-bold text-charcoal group-hover:text-[#DC1414] transition-colors leading-snug line-clamp-2">
                          {rp.title}
                        </h4>
                        <div className="mt-1 inline-flex items-center gap-1 text-[11px] text-slate-400">
                          <CalendarIcon className="w-3 h-3" />
                          <span>
                            {rp.createdAt
                              ? new Date(rp.createdAt).toLocaleDateString('en-US', {
                                  month: 'short',
                                  day: '2-digit',
                                  year: 'numeric',
                                })
                              : ''}
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* 4. Dark Promo CTA Card */}
            <div className="rounded-[5px] bg-[#0D131F] text-white p-6 text-center shadow-[0_10px_28px_rgba(13,19,31,0.18)] border border-white/10 space-y-3">
              <h3 className="text-[20px] font-extrabold leading-tight">
                {isRtl ? 'جهّز كمبيوترك المثالي' : 'Build Your Dream PC'}
              </h3>
              <p className="text-[12.5px] text-slate-300 leading-relaxed">
                {isRtl
                  ? 'هل تحتاج إلى جهاز ألعاب RTX مخصص، لابتوب أعمال، أو تجهيز شركات في قطر؟'
                  : 'Need a custom RTX Gaming Rig, Business Laptop, or Corporate IT Setup in Qatar?'}
              </p>
              <div className="pt-2 space-y-2.5">
                <a
                  href={companyInfo.phones.callUrl}
                  className="w-full py-2.5 px-4 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white text-[13px] font-bold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 shrink-0" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <bdi dir="ltr">Call Now: {companyInfo.phones.primary}</bdi>
                </a>
                <Link
                  href="/products"
                  className="w-full py-2.5 px-4 rounded-lg bg-[#DC1414] hover:bg-[#B81111] text-white text-[13px] font-bold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <span>{isRtl ? 'استكشف الأجهزة المتوفرة' : 'Browse Systems →'}</span>
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
