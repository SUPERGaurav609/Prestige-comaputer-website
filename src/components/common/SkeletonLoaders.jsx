export function PageSkeleton() {
  return (
    <div className="w-full bg-[#F8FAFC] min-h-[65vh] pb-12 animate-pulse">
      <div className="w-full h-44 sm:h-52 bg-slate-200/80" />
      <div className="max-w-[1450px] mx-auto px-4 lg:px-6 pt-8 space-y-6">
        <div className="h-8 w-56 rounded-lg bg-slate-200/80" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="rounded-xl bg-white border border-slate-200/80 p-4 space-y-3">
              <div className="h-44 rounded-lg bg-slate-200/70" />
              <div className="h-4 w-2/3 rounded bg-slate-200/70" />
              <div className="h-3.5 w-full rounded bg-slate-100" />
              <div className="h-9 w-full rounded-lg bg-slate-200/60" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function ProductsCatalogSkeleton() {
  return (
    <div className="w-full bg-[#F5F6F8] min-h-screen pb-14 animate-pulse">
      <div className="w-full h-[220px] sm:h-[250px] bg-slate-200/80" />
      <div className="max-w-[1450px] mx-auto px-4 lg:px-6 py-4 flex gap-3 overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="h-10 w-28 shrink-0 rounded-full bg-white border border-slate-200/70" />
        ))}
      </div>
      <div className="max-w-[1450px] mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-3 hidden lg:block rounded-2xl bg-white border border-slate-200/70 p-5 space-y-4 h-[460px]">
          <div className="h-5 w-1/2 rounded bg-slate-200/70" />
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-4 w-full rounded bg-slate-100" />
          ))}
        </div>
        <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="rounded-2xl bg-white border border-slate-200/70 p-4 space-y-3">
              <div className="h-44 rounded-xl bg-slate-200/70" />
              <div className="h-4 w-3/4 rounded bg-slate-200/70" />
              <div className="h-3 w-full rounded bg-slate-100" />
              <div className="h-3 w-2/3 rounded bg-slate-100" />
              <div className="h-10 w-full rounded-xl bg-slate-200/60" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function ProfilePageSkeleton() {
  return (
    <div className="w-full bg-soft-grey min-h-[70vh] pb-12 animate-pulse">
      <div className="w-full h-36 sm:h-44 bg-slate-200/80" />
      <div className="max-w-[1450px] mx-auto px-4 lg:px-6 py-7 flex flex-col lg:flex-row gap-6">
        <div className="w-full lg:w-72 rounded-2xl bg-white border border-slate-200/80 p-5 space-y-3 h-72">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-10 rounded-xl bg-slate-100" />
          ))}
        </div>
        <div className="flex-1 rounded-2xl bg-white border border-slate-200/80 p-6 space-y-5">
          <div className="h-6 w-48 rounded bg-slate-200/70" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-12 rounded-xl bg-slate-100" />
            ))}
          </div>
          <div className="h-11 w-40 rounded-xl bg-slate-200/70" />
        </div>
      </div>
    </div>
  )
}

export function CheckoutSkeleton() {
  return (
    <div className="w-full bg-[#F6F7F9] min-h-[70vh] py-8 animate-pulse">
      <div className="max-w-[1450px] mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 space-y-5">
          <div className="rounded-2xl bg-white border border-slate-200/80 p-6 space-y-4">
            <div className="h-6 w-52 rounded bg-slate-200/70" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="h-11 rounded-xl bg-slate-100" />
              <div className="h-11 rounded-xl bg-slate-100" />
            </div>
            <div className="h-11 rounded-xl bg-slate-100" />
          </div>
          <div className="rounded-2xl bg-white border border-slate-200/80 p-6 h-48 space-y-3">
            <div className="h-6 w-44 rounded bg-slate-200/70" />
            <div className="h-24 rounded-xl bg-slate-100" />
          </div>
        </div>
        <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200/80 p-6 space-y-4 h-80">
          <div className="h-6 w-40 rounded bg-slate-200/70" />
          <div className="h-20 rounded-xl bg-slate-100" />
          <div className="h-4 w-full rounded bg-slate-100" />
          <div className="h-12 w-full rounded-xl bg-slate-200/70" />
        </div>
      </div>
    </div>
  )
}

export function AuthCardSkeleton() {
  return (
    <div className="w-full min-h-[70vh] bg-[#F5F6F8] py-10 px-4 flex items-center justify-center animate-pulse">
      <div className="w-full max-w-[960px] rounded-3xl bg-white border border-slate-200/80 overflow-hidden grid grid-cols-1 md:grid-cols-12">
        <div className="md:col-span-5 bg-slate-200/80 min-h-[240px] md:min-h-[460px]" />
        <div className="md:col-span-7 p-6 sm:p-8 space-y-4">
          <div className="h-7 w-44 rounded bg-slate-200/70" />
          <div className="h-4 w-64 rounded bg-slate-100" />
          <div className="h-11 rounded-xl bg-slate-100" />
          <div className="h-11 rounded-xl bg-slate-100" />
          <div className="h-11 rounded-xl bg-slate-200/70" />
        </div>
      </div>
    </div>
  )
}

export function ReviewsSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-pulse">
      {[...Array(3)].map((_, i) => (
        <div key={i} className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
          <div className="h-4 w-24 rounded bg-slate-200/70" />
          <div className="h-3.5 w-full rounded bg-slate-100" />
          <div className="h-3.5 w-5/6 rounded bg-slate-100" />
          <div className="h-3 w-1/2 rounded bg-slate-200/60" />
        </div>
      ))}
    </div>
  )
}
