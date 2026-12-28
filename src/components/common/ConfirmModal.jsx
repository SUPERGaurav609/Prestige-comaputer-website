'use client'

import { useEffect } from 'react'

/**
 * Reusable accessible confirmation modal styled with crisp 5px corners.
 */
export default function ConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  title = 'Confirm Action',
  message = 'Are you sure you want to continue?',
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  variant = 'danger',
}) {
  useEffect(() => {
    if (!isOpen) return undefined
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const confirmBtnClass =
    variant === 'danger'
      ? 'bg-action-red hover:bg-[#a81228] text-white'
      : 'bg-charcoal hover:bg-black text-white'

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-xs p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-white rounded-[5px] border border-slate-200 shadow-[0_24px_56px_-12px_rgba(16,19,24,0.38)] overflow-hidden text-charcoal"
      >
        <div className="p-6 flex items-start gap-4">
          <span className="w-11 h-11 rounded-[5px] bg-[#FEF2F2] border border-red-200 text-action-red flex items-center justify-center shrink-0">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
              <path d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15" />
              <path d="M12 9l-3 3m0 0l3 3m-3-3h12.75" />
            </svg>
          </span>

          <div className="min-w-0 flex-1">
            <h3 id="confirm-modal-title" className="text-[17px] font-bold text-charcoal leading-snug">
              {title}
            </h3>
            <p className="mt-1.5 text-[13.5px] text-slate-600 leading-relaxed">
              {message}
            </p>
          </div>
        </div>

        <div className="bg-[#F8FAFC] border-t border-slate-200 px-6 py-4 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="min-h-10 px-4 py-2 rounded-[5px] border border-slate-300 bg-white hover:bg-slate-100 text-[13px] font-semibold text-charcoal transition-colors cursor-pointer"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirm?.()
              onClose?.()
            }}
            className={`min-h-10 px-5 py-2 rounded-[5px] text-[13px] font-bold shadow-xs transition-colors cursor-pointer ${confirmBtnClass}`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}
