const baseUrl = process.env.ACCEPTANCE_URL || 'http://localhost:3000'
const routes = ['/', '/products', '/checkout', '/track-order', '/wishlist', '/policies', '/privacy']
const forbidden = [
  /it\s*rentals?/i,
  /\brentals?\b/i,
  /\bleasing\b/i,
  /hot\s*deals?/i,
  /free\s*(shipping|delivery)/i,
  /\bsign\s*up\s*free\b/i,
]

let failed = false
for (const route of routes) {
  try {
    const response = await fetch(`${baseUrl}${route}`, { cache: 'no-store' })
    const html = await response.text()
    if (!response.ok) {
      console.error(`FAIL ${route}: HTTP ${response.status}`)
      failed = true
      continue
    }

    const policyChecks = [
      ['Brand-new 7-day sealed return', /7 days|7-day|7 أيام/i],
      ['Pre-owned 3-day return', /3 days|3-day|3 أيام/i],
      ['Pre-owned 15-day exchange', /15 days|15-day|15 يوم/i],
      ['2% card/POS fee', /2%/],
      ['qc@pcsdoha.net', /qc@pcsdoha\.net/i],
    ]
    try {
      const policyResponse = await fetch(`${baseUrl}/policies`, { cache: 'no-store' })
      const policyHtml = await policyResponse.text()
      for (const [label, pattern] of policyChecks) {
        if (!pattern.test(policyHtml)) {
          console.error(`FAIL policy parity: missing ${label}`)
          failed = true
        } else {
          console.log(`PASS policy parity: ${label}`)
        }
      }
    } catch (error) {
      console.error(`FAIL policy parity: ${error.message}`)
      failed = true
    }

    try {
      const key = `acceptance-${Date.now()}`
      const backendUrl = process.env.ACCEPTANCE_BACKEND_URL || 'http://localhost:5000/api/v1'
      const failedPayload = {
        orderItems: [{ productId: 'nonexistent-acceptance-product', name: 'Acceptance Test', price: 1, quantity: 1, stockCode: 'PCS-TEST-NONE' }],
        customer: { name: 'Acceptance Test', email: 'acceptance@example.invalid', phone: '+974 00000000' },
        shippingAddress: { street: 'Test', city: 'Doha', state: 'Doha', country: 'Qatar' },
        deliveryMethod: 'pickup',
        paymentMethod: 'Cash on Delivery',
        itemsPrice: 1,
        shippingPrice: 0,
        discountPrice: 0,
        totalPrice: 1,
      }
      const responses = []
      for (let i = 0; i < 2; i++) {
        responses.push(await fetch(`${backendUrl}/orders`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Idempotency-Key': key },
          body: JSON.stringify(failedPayload),
        }).then((r) => r.status).catch(() => 0))
      }
      if (responses.every((status) => status >= 400 && status < 500) && new Set(responses).size === 1) {
        console.log(`PASS failed-order retry/idempotency: repeated key returned ${responses.join('/')}`)
      } else {
        console.error(`FAIL failed-order retry/idempotency: statuses ${responses.join('/')}`)
        failed = true
      }
    } catch (error) {
      console.error(`FAIL failed-order retry/idempotency: ${error.message}`)
      failed = true
    }
    const matches = forbidden.filter((pattern) => pattern.test(html)).map((pattern) => pattern.toString())
    if (matches.length) {
      console.error(`FAIL ${route}: forbidden strings ${matches.join(', ')}`)
      failed = true
    } else {
      console.log(`PASS ${route}: HTTP 200, forbidden-string check clear`)
    }
  } catch (error) {
    console.error(`FAIL ${route}: ${error.message}`)
    failed = true
  }
}

if (failed) process.exit(1)
