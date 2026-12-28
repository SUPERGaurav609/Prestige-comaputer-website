'use client'

export default function BrandLoader({
  title = 'L o a d i n g . . .',
  subtitle = '',
  className = '',
  size = 340,
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className={`flex flex-col items-center justify-center gap-4 ${className}`}
      style={{ width: `${size}px`, maxWidth: '90vw' }}
    >
      <img
        src="/logo.png"
        alt="Prestige Computers"
        width={195}
        height={87}
        className="h-auto w-[195px] max-w-full object-contain"
      />
      <div className="w-full max-w-[260px] space-y-2.5 animate-pulse" aria-hidden="true">
        <div className="h-2.5 w-full rounded-full bg-slate-200" />
        <div className="h-2.5 w-4/5 mx-auto rounded-full bg-slate-200/80" />
        <div className="h-2 w-2/3 mx-auto rounded-full bg-action-red/40" />
      </div>
      <span className="text-sm font-semibold tracking-[0.12em] text-muted-text text-center">
        {title}
      </span>
      {subtitle && (
        <span className="text-xs text-slate-500 text-center max-w-[280px]">
          {subtitle}
        </span>
      )}
    </div>
  )
}

export function FullscreenLoader({
  isOpen = true,
  isFading = false,
  title = 'L o a d i n g . . .',
  subtitle = '',
}) {
  if (!isOpen) return null

  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-white p-4 transition-opacity duration-200 ease-out ${
        isFading ? 'pointer-events-none opacity-0' : 'pointer-events-auto opacity-100'
      }`}
    >
      <BrandLoader title={title} subtitle={subtitle} />
    </div>
  )
}
