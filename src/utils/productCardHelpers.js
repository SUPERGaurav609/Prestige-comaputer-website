import { getProductImageUrl } from '../services/productApi'

export function extractProductCardImages(product) {
  if (!product) return []
  const candidates = []
  if (product.image) candidates.push(product.image)
  if (Array.isArray(product.images)) {
    product.images.forEach((img) => {
      const url = typeof img === 'string' ? img : img?.url
      if (url) candidates.push(url)
    })
  }
  const seen = new Set()
  const resolved = []
  candidates.forEach((raw) => {
    const url = getProductImageUrl(raw)
    if (url && !seen.has(url)) {
      seen.add(url)
      resolved.push(url)
    }
  })
  return resolved
}

export function extractCardQuickSpecs(product, isArabic = false) {
  if (!product) return []
  const specs = product.specs && typeof product.specs === 'object' ? product.specs : {}
  const customSpecs = Array.isArray(product.customSpecs) ? product.customSpecs : []

  const lookupCustom = (...keys) => {
    const wanted = keys.map((k) => String(k).toLowerCase().replace(/[^a-z0-9]/g, ''))
    return (
      customSpecs.find((entry) =>
        wanted.includes(String(entry?.key || '').toLowerCase().replace(/[^a-z0-9]/g, ''))
      )?.value || ''
    )
  }

  const cpu = specs.cpu || specs.processor || lookupCustom('CPU', 'Processor', 'CPU model')
  const gpu = specs.graphics || specs.gpu || lookupCustom('GPU', 'Graphics', 'GPU & VRAM')
  const ram = specs.ram || lookupCustom('RAM', 'Memory', 'RAM type & speed')
  const storage = specs.storage || specs.ssd || lookupCustom('Storage', 'SSD', 'Storage type & capacity')

  const rows = [
    { key: 'cpu', label: isArabic ? 'المعالج' : 'CPU', value: cpu },
    { key: 'gpu', label: isArabic ? 'الرسومات' : 'GPU', value: gpu },
    { key: 'ram', label: isArabic ? 'الذاكرة' : 'RAM', value: ram },
    { key: 'storage', label: isArabic ? 'التخزين' : 'Storage', value: storage },
  ].filter((item) => Boolean(String(item.value || '').trim()))

  return rows.slice(0, 4)
}

export function isPreOwnedProduct(product) {
  if (!product) return false
  const text = [
    product.condition,
    product.categorySlug,
    product.categoryName,
    product.category?.slug,
    product.category?.name,
    product.name,
    product.title,
  ]
    .filter(Boolean)
    .join(' ')
  return /pre-?owned|مستعمل/i.test(text)
}

export function getPreOwnedBadgeText(product, isArabic = false) {
  if (!isPreOwnedProduct(product)) return ''
  const parts = []
  if (product.preOwnedGrade) {
    parts.push(String(product.preOwnedGrade).trim())
  } else {
    parts.push(isArabic ? 'مستعمل معتمد' : 'Certified Grade')
  }
  if (product.warranty) {
    parts.push(String(product.warranty).trim())
  } else {
    parts.push(isArabic ? 'ضمان المتجر' : 'Store Warranty')
  }
  return parts.join(' · ')
}
