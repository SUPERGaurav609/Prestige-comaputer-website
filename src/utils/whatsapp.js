/**
 * Helper to generate official Prestige Computers Qatar WhatsApp inquiry link
 * Hotline: +974 6691 9155
 */
export function getWhatsAppInquiryUrl(product) {
  const phone = '97466919155'
  const name = product?.name || product?.title || 'Computer System'
  const stockCode = product?.stockCode || product?.sku || product?.reference
  const sku = stockCode ? ` (Ref: ${stockCode})` : ''
  const price = product?.price ? ` at QAR ${Number(product.price).toLocaleString()}` : ''
  const link = product?.productLink ? ` Product link: ${product.productLink}.` : ''
  const message = `Hello Prestige Computers Doha, I am inquiring about ${name}${sku}${price}.${link} Is this item available in stock at Al-Mirqab Mall showroom?`
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
}

export default getWhatsAppInquiryUrl
