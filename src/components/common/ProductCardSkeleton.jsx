export default function ProductCardSkeleton({ count = 4, gridClass = 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5' }) {
  return (
    <div className={gridClass} aria-hidden="true">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="bg-white rounded-2xl p-3.5 sm:p-4 flex flex-col justify-between shadow-xs border border-border/50"
        >
          <div>
            {/* Fixed photo placeholder */}
            <div className="rounded-xl bg-[#F5F5F7] p-2.5 mb-3">
              <div className="flex items-center justify-between min-h-[28px] mb-1">
                <div className="h-4 w-16 rounded-full bg-slate-200/80 animate-pulse" />
                <div className="w-6 h-6 rounded-full bg-slate-200/80 animate-pulse" />
              </div>
              <div className="h-[175px] sm:h-[190px] w-full rounded-lg bg-slate-200/60 animate-pulse" />
            </div>

            {/* Text placeholders */}
            <div className="space-y-2 px-0.5">
              <div className="h-3 w-14 rounded bg-slate-200/80 animate-pulse" />
              <div className="h-4 w-full rounded bg-slate-200/80 animate-pulse" />
              <div className="h-4 w-3/4 rounded bg-slate-200/80 animate-pulse" />
              <div className="pt-1 space-y-1.5">
                <div className="h-3 w-5/6 rounded bg-slate-100 animate-pulse" />
                <div className="h-3 w-2/3 rounded bg-slate-100 animate-pulse" />
              </div>
              <div className="pt-2 h-6 w-24 rounded bg-slate-200/90 animate-pulse" />
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2">
            <div className="h-10 rounded-xl bg-slate-100 animate-pulse" />
            <div className="h-10 rounded-xl bg-slate-200/80 animate-pulse" />
          </div>
        </div>
      ))}
    </div>
  )
}
