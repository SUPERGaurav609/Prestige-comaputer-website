'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { useStore } from '../../context/StoreContext'
import { useLanguage } from '../../context/LanguageContext'
import {
  deleteMyNotification,
  getMyNotifications,
  markAllNotificationsRead,
  markNotificationRead,
} from '../../services/notificationApi'

const FILTERS = [
  { id: 'all', en: 'All', ar: 'الكل' },
  { id: 'unread', en: 'Unread', ar: 'غير مقروءة' },
  { id: 'order', en: 'Order Updates', ar: 'تحديثات الطلبات' },
  { id: 'product', en: 'New Products', ar: 'منتجات جديدة' },
  { id: 'admin', en: 'Store Messages', ar: 'رسائل المتجر' },
]

function formatRelativeDate(isoDate, isArabic) {
  if (!isoDate) return ''
  const date = new Date(isoDate)
  const diffSec = Math.floor((Date.now() - date.getTime()) / 1000)
  if (diffSec < 60) return isArabic ? 'الآن' : 'Just now'
  if (diffSec < 3600) {
    const mins = Math.floor(diffSec / 60)
    return isArabic ? `منذ ${mins} د` : `${mins}m ago`
  }
  if (diffSec < 86400) {
    const hrs = Math.floor(diffSec / 3600)
    return isArabic ? `منذ ${hrs} س` : `${hrs}h ago`
  }
  return date.toLocaleDateString(isArabic ? 'ar-QA' : 'en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

function TypeBadgeAndIcon({ type, isArabic }) {
  switch (type) {
    case 'order':
      return {
        label: isArabic ? 'طلب' : 'Order Update',
        pill: 'bg-blue-50 text-blue-700 border-blue-200',
        iconBg: 'bg-blue-50 text-blue-600',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
          </svg>
        ),
      }
    case 'product':
      return {
        label: isArabic ? 'منتج جديد' : 'New Arrival',
        pill: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        iconBg: 'bg-emerald-50 text-emerald-600',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" />
          </svg>
        ),
      }
    case 'promo':
      return {
        label: isArabic ? 'عرض خاص' : 'Offer',
        pill: 'bg-amber-50 text-amber-700 border-amber-200',
        iconBg: 'bg-amber-50 text-amber-600',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z" />
            <circle cx="7" cy="7" r="1" fill="currentColor" />
          </svg>
        ),
      }
    default:
      return {
        label: isArabic ? 'إشعار المتجر' : 'Store Notice',
        pill: 'bg-red-50 text-action-red border-red-200',
        iconBg: 'bg-red-50 text-action-red',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
          </svg>
        ),
      }
  }
}

export default function ProfileNotificationsTab() {
  const { setUnreadNotificationCount } = useStore()
  const { isArabic } = useLanguage()

  const [notifications, setNotifications] = useState([])
  const [unreadCount, setUnreadCount] = useState(0)
  const [filter, setFilter] = useState('all')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [markingAll, setMarkingAll] = useState(false)

  const loadNotifications = useCallback(async () => {
    try {
      setLoading(true)
      setError('')
      const data = await getMyNotifications(filter)
      const list = Array.isArray(data?.notifications) ? data.notifications : []
      const count = Number(data?.unreadCount || 0)
      setNotifications(list)
      setUnreadCount(count)
      setUnreadNotificationCount(count)
    } catch (err) {
      setError(err.message || 'Could not load notifications')
    } finally {
      setLoading(false)
    }
  }, [filter, setUnreadNotificationCount])

  useEffect(() => {
    loadNotifications()
  }, [loadNotifications])

  const handleMarkRead = async (item) => {
    if (item.isRead) return
    try {
      await markNotificationRead(item._id)
      setNotifications((prev) =>
        prev.map((n) => (n._id === item._id ? { ...n, isRead: true } : n))
      )
      setUnreadCount((prev) => {
        const next = Math.max(0, prev - 1)
        setUnreadNotificationCount(next)
        return next
      })
    } catch {
      // ignore
    }
  }

  const handleMarkAllRead = async () => {
    try {
      setMarkingAll(true)
      await markAllNotificationsRead()
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })))
      setUnreadCount(0)
      setUnreadNotificationCount(0)
    } catch {
      // ignore
    } finally {
      setMarkingAll(false)
    }
  }

  const handleRemove = async (id) => {
    const target = notifications.find((n) => n._id === id)
    try {
      await deleteMyNotification(id)
      setNotifications((prev) => prev.filter((n) => n._id !== id))
      if (target && !target.isRead) {
        setUnreadCount((prev) => {
          const next = Math.max(0, prev - 1)
          setUnreadNotificationCount(next)
          return next
        })
      }
    } catch {
      // ignore
    }
  }

  return (
    <div className="bg-white rounded-2xl border border-border p-5 sm:p-7 shadow-2xs flex flex-col gap-5" dir={isArabic ? 'rtl' : 'ltr'}>
      {/* Top Header */}
      <div className="pb-4 border-b border-border flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="text-[18px] font-bold text-charcoal">
              {isArabic ? 'الإشعارات' : 'Notifications'}
            </h2>
            {unreadCount > 0 && (
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-action-red text-white">
                {unreadCount} {isArabic ? 'جديد' : 'New'}
              </span>
            )}
          </div>
          <p className="text-[12.5px] text-muted-text mt-0.5">
            {isArabic
              ? 'تحديثات الطلبات، المنتجات الجديدة، ورسائل متجر بريستيج كمبيوترز.'
              : 'Live alerts for order status updates, newly added products, and messages from Prestige Computers.'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={loadNotifications}
            style={{ minHeight: '36px', minWidth: 'auto' }}
            className="px-3 py-1.5 rounded-lg border border-border bg-soft-grey hover:bg-gray-200/70 text-[12px] font-bold text-charcoal transition-colors cursor-pointer"
          >
            {isArabic ? 'تحديث' : 'Refresh'}
          </button>
          {unreadCount > 0 && (
            <button
              type="button"
              disabled={markingAll}
              onClick={handleMarkAllRead}
              style={{ minHeight: '36px', minWidth: 'auto' }}
              className="px-3.5 py-1.5 rounded-lg bg-charcoal hover:bg-action-red text-white text-[12px] font-bold transition-colors cursor-pointer disabled:opacity-60"
            >
              {markingAll
                ? (isArabic ? 'جاري التحديد...' : 'Marking...')
                : (isArabic ? 'تحديد الكل كمقروء' : 'Mark All Read')}
            </button>
          )}
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {FILTERS.map((f) => {
          const active = filter === f.id
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              style={{ minHeight: '34px', minWidth: 'auto' }}
              className={`px-3.5 py-1.5 rounded-full text-[12px] font-bold transition-colors cursor-pointer border ${
                active
                  ? 'bg-action-red text-white border-action-red'
                  : 'bg-[#F8FAFC] text-muted-text border-border hover:text-charcoal hover:bg-white'
              }`}
            >
              {isArabic ? f.ar : f.en}
            </button>
          )
        })}
      </div>

      {/* Error */}
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[12.5px] font-semibold text-action-red">
          {error}
        </div>
      )}

      {/* Notifications List */}
      {loading ? (
        <div className="space-y-3 animate-pulse">
          {[1, 2, 3, 4].map((idx) => (
            <div key={idx} className="rounded-2xl border border-border p-4 flex gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-soft-grey shrink-0" />
              <div className="flex-1 space-y-2">
                <div className="h-4 w-48 rounded bg-soft-grey" />
                <div className="h-3.5 w-full max-w-md rounded bg-soft-grey" />
              </div>
            </div>
          ))}
        </div>
      ) : notifications.length === 0 ? (
        <div className="py-12 px-4 rounded-2xl border border-dashed border-border bg-[#F8FAFC] text-center">
          <div className="w-12 h-12 mx-auto rounded-2xl bg-white border border-border flex items-center justify-center text-muted-text mb-3">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
            </svg>
          </div>
          <h3 className="text-[14.5px] font-bold text-charcoal">
            {isArabic ? 'لا توجد إشعارات حالياً' : 'No notifications yet'}
          </h3>
          <p className="text-[12.5px] text-muted-text mt-1 max-w-md mx-auto">
            {isArabic
              ? 'ستظهر هنا تحديثات حالة الطلبات والمنتجات الجديدة ورسائل المتجر فور صدورها.'
              : 'When your order status changes, new products arrive, or our store sends an update, it will appear here.'}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {notifications.map((item) => {
            const meta = TypeBadgeAndIcon({ type: item.type, isArabic })
            return (
              <div
                key={item._id}
                onClick={() => handleMarkRead(item)}
                className={`rounded-2xl border p-4 transition-all flex items-start gap-3.5 ${
                  item.isRead
                    ? 'border-border bg-white hover:border-gray-300'
                    : 'border-action-red/35 bg-red-50/35 shadow-2xs'
                }`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${meta.iconBg}`}>
                  {meta.icon}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`text-[10.5px] font-bold px-2 py-0.5 rounded-md border ${meta.pill}`}>
                        {meta.label}
                      </span>
                      {!item.isRead && (
                        <span className="inline-flex items-center gap-1 text-[10.5px] font-bold text-action-red">
                          <span className="w-2 h-2 rounded-full bg-action-red" />
                          {isArabic ? 'جديد' : 'Unread'}
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] font-medium text-muted-text">
                      {formatRelativeDate(item.createdAt, isArabic)}
                    </span>
                  </div>

                  <h3 className="text-[14px] font-bold text-charcoal mt-1.5 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-[12.5px] text-muted-text mt-1 leading-relaxed">
                    {item.message}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      {item.link && (
                        <Link
                          href={item.link}
                          onClick={() => handleMarkRead(item)}
                          className="text-[12px] font-bold text-action-red hover:underline inline-flex items-center gap-1"
                        >
                          <span>{isArabic ? 'عرض التفاصيل' : 'View Details'}</span>
                          <span aria-hidden="true">&rarr;</span>
                        </Link>
                      )}
                      {!item.isRead && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            handleMarkRead(item)
                          }}
                          style={{ minHeight: '28px', minWidth: 'auto' }}
                          className="text-[11.5px] font-semibold text-charcoal hover:text-action-red cursor-pointer"
                        >
                          {isArabic ? 'تحديد كمقروء' : 'Mark as read'}
                        </button>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleRemove(item._id)
                      }}
                      title={isArabic ? 'حذف' : 'Dismiss'}
                      style={{ minHeight: '28px', minWidth: 'auto' }}
                      className="text-[11.5px] font-medium text-gray-400 hover:text-action-red transition-colors cursor-pointer"
                    >
                      {isArabic ? 'إزالة' : 'Remove'}
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
