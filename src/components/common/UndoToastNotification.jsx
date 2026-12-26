'use client'

import { useEffect, useState } from 'react'
import { useStore } from '../../context/StoreContext'
import { useLanguage } from '../../context/LanguageContext'

export default function UndoToastNotification() {
  const { undoToast, undoLastAction, dismissUndoToast } = useStore()
  const { isArabic } = useLanguage()
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    setPaused(false)
  }, [undoToast?.id])

  useEffect(() => {
    if (!undoToast?.show || paused) return undefined
    const timer = window.setTimeout(() => {
      dismissUndoToast()
    }, 10000)
    return () => window.clearTimeout(timer)
  }, [undoToast?.show, undoToast?.id, paused, dismissUndoToast])

  if (!undoToast?.show) return null

  return (
    <div
      role="status"
      aria-live="polite"
      dir={isArabic ? 'rtl' : 'ltr'}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className="pcs-menu-enter fixed bottom-5 left-1/2 -translate-x-1/2 z-[9998] w-[calc(100vw-24px)] max-w-[440px] rounded-2xl bg-charcoal text-white px-4 py-3 shadow-2xl border border-white/10 flex items-center justify-between gap-3"
    >
      <div className="min-w-0 flex items-center gap-2.5">
        <span className="w-2 h-2 rounded-full bg-action-red shrink-0" aria-hidden="true" />
        <p className="text-[13px] font-medium truncate">
          {isArabic
            ? `تمت إزالة ${undoToast.label}`
            : `Removed ${undoToast.label}`}
        </p>
      </div>

      <div className="flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={undoLastAction}
          className="min-h-9 px-3.5 py-1.5 rounded-full bg-action-red hover:bg-[#a81228] text-white text-[12.5px] font-bold transition-colors cursor-pointer"
        >
          {isArabic ? 'تراجع' : 'Undo'}
        </button>
        <button
          type="button"
          onClick={dismissUndoToast}
          aria-label={isArabic ? 'إغلاق' : 'Dismiss'}
          className="min-h-9 min-w-9 rounded-full text-white/70 hover:text-white hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer"
        >
          <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4" aria-hidden="true">
            <path
              fillRule="evenodd"
              d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      </div>
    </div>
  )
}
