import { NextResponse } from 'next/server'

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000'

export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const pdfPath = searchParams.get('path') || ''

  const isAllowedPath =
    pdfPath.startsWith('/uploads/offers/') ||
    pdfPath.startsWith('/api/v1/offers/pdfs/file/')

  if (!isAllowedPath) {
    return NextResponse.json({ error: 'Invalid PDF path' }, { status: 400 })
  }

  try {
    const targetUrl = `${BACKEND_URL}${pdfPath}`
    const upstream = await fetch(targetUrl, { cache: 'no-store' })
    if (!upstream.ok) {
      return NextResponse.json({ error: 'Failed to fetch PDF' }, { status: upstream.status })
    }
    return new NextResponse(upstream.body, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Cache-Control': 'no-store',
      },
    })
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
