'use client'

export function MorphHeartIcon({ filled = false, className = 'w-[18px] h-[18px]' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`${className} transition-transform duration-250 ease-out ${
        filled ? 'pcs-heart-pop scale-105' : 'scale-100'
      }`}
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 20.4s-7.5-4.8-9.3-9.3C1.4 7.8 3.6 4.5 7.1 4.5c2 0 3.7 1.1 4.9 2.7 1.2-1.6 2.9-2.7 4.9-2.7 3.5 0 5.7 3.3 4.4 6.6-1.8 4.5-9.3 9.3-9.3 9.3Z" />
    </svg>
  )
}

export function CartAddMorphIcon({ added = false, className = 'w-[18px] h-[18px]' }) {
  return (
    <span className={`relative inline-flex items-center justify-center ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`absolute inset-0 w-full h-full transition-all duration-220 ease-out ${
          added ? 'opacity-0 scale-50 -rotate-12' : 'opacity-100 scale-100 rotate-0'
        }`}
      >
        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
        <path d="M3 6h18" />
        <path d="M16 10a4 4 0 0 1-8 0" />
      </svg>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`absolute inset-0 w-full h-full transition-all duration-220 ease-out ${
          added ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-50 rotate-12'
        }`}
      >
        <path d="M20 6 9 17l-5-5" />
      </svg>
    </span>
  )
}

export function MenuMorphIcon({ open = false, className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4 6.5h16"
        className={`origin-center transition-transform duration-220 ease-out ${
          open ? 'translate-y-[5.5px] rotate-45' : ''
        }`}
      />
      <path
        d="M4 12h16"
        className={`origin-center transition-all duration-180 ease-out ${
          open ? 'opacity-0 scale-x-0' : 'opacity-100 scale-x-100'
        }`}
      />
      <path
        d="M4 17.5h16"
        className={`origin-center transition-transform duration-220 ease-out ${
          open ? '-translate-y-[5.5px] -rotate-45' : ''
        }`}
      />
    </svg>
  )
}
