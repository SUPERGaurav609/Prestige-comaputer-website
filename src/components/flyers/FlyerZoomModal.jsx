'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

const MIN_SCALE = 1
const MAX_SCALE = 4
const ZOOM_STEP = 0.5

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max)
}

function getTouchDistance(touches) {
  const dx = touches[0].clientX - touches[1].clientX
  const dy = touches[0].clientY - touches[1].clientY
  return Math.hypot(dx, dy)
}

/**
 * Full-screen interactive lightbox modal for inspecting flyer images with zoom & pan.
 */
export default function FlyerZoomModal({ isOpen, imageUrl, title, isArabic, onClose }) {
  const [scale, setScale] = useState(1)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)

  const dragStartRef = useRef({ x: 0, y: 0, offsetX: 0, offsetY: 0, moved: false })
  const pinchStartRef = useRef({ distance: 0, scale: 1 })
  const lastTapRef = useRef(0)

  const resetZoom = useCallback(() => {
    setScale(1)
    setOffset({ x: 0, y: 0 })
  }, [])

  const updateScale = useCallback((nextScale) => {
    const clamped = clamp(Number(nextScale.toFixed(2)), MIN_SCALE, MAX_SCALE)
    setScale(clamped)
    if (clamped === 1) {
      setOffset({ x: 0, y: 0 })
    }
  }, [])

  useEffect(() => {
    if (!isOpen) {
      resetZoom()
      return
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
      else if (event.key === '+' || event.key === '=') updateScale(scale + ZOOM_STEP)
      else if (event.key === '-') updateScale(scale - ZOOM_STEP)
      else if (event.key === '0') resetZoom()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose, resetZoom, scale, updateScale])

  if (!isOpen) return null

  const handleWheel = (event) => {
    event.preventDefault()
    const delta = event.deltaY < 0 ? 0.25 : -0.25
    updateScale(scale + delta)
  }

  const handlePointerDown = (event) => {
    if (event.pointerType === 'touch') return
    if (scale <= 1) return
    event.preventDefault()
    setIsDragging(true)
    dragStartRef.current = {
      x: event.clientX,
      y: event.clientY,
      offsetX: offset.x,
      offsetY: offset.y,
      moved: false,
    }
  }

  const handlePointerMove = (event) => {
    if (!isDragging || event.pointerType === 'touch') return
    const dx = event.clientX - dragStartRef.current.x
    const dy = event.clientY - dragStartRef.current.y
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
      dragStartRef.current.moved = true
    }
    setOffset({
      x: dragStartRef.current.offsetX + dx,
      y: dragStartRef.current.offsetY + dy,
    })
  }

  const handlePointerUp = () => {
    setIsDragging(false)
  }

  const handleTouchStart = (event) => {
    if (event.touches.length === 2) {
      pinchStartRef.current = {
        distance: getTouchDistance(event.touches),
        scale,
      }
      return
    }

    if (event.touches.length === 1) {
      const now = Date.now()
      if (now - lastTapRef.current < 280) {
        updateScale(scale > 1 ? 1 : 2.5)
        lastTapRef.current = 0
        return
      }
      lastTapRef.current = now

      if (scale > 1) {
        dragStartRef.current = {
          x: event.touches[0].clientX,
          y: event.touches[0].clientY,
          offsetX: offset.x,
          offsetY: offset.y,
          moved: false,
        }
      }
    }
  }

  const handleTouchMove = (event) => {
    if (event.touches.length === 2 && pinchStartRef.current.distance > 0) {
      const currentDistance = getTouchDistance(event.touches)
      const ratio = currentDistance / pinchStartRef.current.distance
      updateScale(pinchStartRef.current.scale * ratio)
      return
    }

    if (event.touches.length === 1 && scale > 1) {
      const dx = event.touches[0].clientX - dragStartRef.current.x
      const dy = event.touches[0].clientY - dragStartRef.current.y
      setOffset({
        x: dragStartRef.current.offsetX + dx,
        y: dragStartRef.current.offsetY + dy,
      })
    }
  }

  const handleDoubleClick = () => {
    updateScale(scale > 1 ? 1 : 2.5)
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title || (isArabic ? 'معاينة النشرة' : 'Flyer preview')}
      className="fixed inset-0 z-50 flex flex-col bg-black/92 text-white backdrop-blur-sm select-none"
    >
      {/* Top Controls Bar */}
      <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-black/60 px-3 py-2.5 sm:px-5">
        <p className="truncate text-sm font-semibold text-white/95 sm:text-base">{title}</p>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => updateScale(scale - ZOOM_STEP)}
            disabled={scale <= MIN_SCALE}
            aria-label={isArabic ? 'تصغير' : 'Zoom out'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-lg font-bold text-white transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
          >
            −
          </button>

          <button
            type="button"
            onClick={resetZoom}
            aria-label={isArabic ? 'إعادة ضبط التكبير' : 'Reset zoom'}
            className="inline-flex h-10 min-w-16 items-center justify-center rounded-lg border border-white/20 bg-white/10 px-2.5 text-xs font-semibold text-white transition hover:bg-white/20 sm:text-sm cursor-pointer"
          >
            {Math.round(scale * 100)}%
          </button>

          <button
            type="button"
            onClick={() => updateScale(scale + ZOOM_STEP)}
            disabled={scale >= MAX_SCALE}
            aria-label={isArabic ? 'تكبير' : 'Zoom in'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-lg font-bold text-white transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
          >
            +
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label={isArabic ? 'إغلاق' : 'Close'}
            className="ms-1 inline-flex h-10 items-center gap-1.5 rounded-lg bg-action-red px-3.5 text-sm font-semibold text-white transition hover:brightness-110 cursor-pointer"
          >
            <span aria-hidden="true" className="text-base leading-none">✕</span>
            <span className="hidden sm:inline">{isArabic ? 'إغلاق' : 'Close'}</span>
          </button>
        </div>
      </div>

      {/* Interactive Zoom & Pan Viewport */}
      <div
        onWheel={handleWheel}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onDoubleClick={handleDoubleClick}
        onClick={(event) => {
          if (event.target === event.currentTarget && !dragStartRef.current.moved) {
            onClose()
          }
        }}
        style={{ touchAction: 'none' }}
        className={`relative flex flex-1 items-center justify-center overflow-hidden p-3 sm:p-6 ${
          scale > 1 ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-zoom-in'
        }`}
      >
        <img
          src={imageUrl}
          alt={title}
          draggable={false}
          onClick={(event) => event.stopPropagation()}
          style={{
            transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${scale})`,
            transition: isDragging ? 'none' : 'transform 160ms ease-out',
          }}
          className="max-h-full max-w-full rounded-lg object-contain shadow-2xl will-change-transform"
        />
      </div>

      {/* Subtle Bottom Hint */}
      <div className="border-t border-white/10 bg-black/60 px-4 py-2 text-center text-xs text-white/75">
        {isArabic
          ? 'انقر مرتين أو استخدم أزرار + / − للتكبير، واسحب للتنقل'
          : 'Double-tap/click, pinch, or use + / − to zoom • Drag to pan • Press Esc or Close to exit'}
      </div>
    </div>
  )
}
