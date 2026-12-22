import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
      <h1 className="text-6xl font-extrabold text-action-red">404</h1>
      <h2 className="mt-4 text-2xl font-bold text-charcoal">Page Not Found</h2>
      <p className="mt-2 text-muted-text">
        Sorry, the page you are looking for does not exist or has been moved.
      </p>
      <Link
        href="/"
        className="mt-6 px-6 py-2.5 rounded-lg bg-action-red text-white font-semibold hover:bg-action-red transition-colors cursor-pointer"
      >
        Back to Home
      </Link>
    </div>
  )
}
