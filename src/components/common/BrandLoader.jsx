'use client'

export default function BrandLoader({
  title = 'L o a d i n g . . .',
  className = '',
  size = 340,
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className={`flex flex-col items-center justify-center gap-5 ${className}`}
      style={{ width: `${size}px`, maxWidth: '90vw' }}
    >
      <img
        src="/logo.png"
        alt="Prestige Computers"
        width={195}
        height={87}
        className="h-auto w-[195px] max-w-full object-contain"
      />
      <span
        aria-hidden="true"
        className="h-8 w-8 animate-spin rounded-full border-[3px] border-border border-t-action-red"
      />
      <span className="text-sm font-semibold tracking-[0.2em] text-muted-text">
        {title}
      </span>
    </div>
  )
}

export function FullscreenLoader({
  isOpen = true,
  isFading = false,
  title = 'L o a d i n g . . .',
}) {
  if (!isOpen) return null

  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-white p-4 transition-opacity duration-200 ease-out ${
        isFading ? 'pointer-events-none opacity-0' : 'pointer-events-auto opacity-100'
      }`}
    >
      <BrandLoader title={title} />
    </div>
  )
}
