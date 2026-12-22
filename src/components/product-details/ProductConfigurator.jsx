'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useStore } from '../../context/StoreContext'
import { useLanguage } from '../../context/LanguageContext'
import { formatCurrency } from '../../utils/formatCurrency'
import { isProductReadyForSale } from '../../services/productApi'
import { getWhatsAppInquiryUrl } from '../../utils/whatsapp'

const normalizeSpecKey = (value) => String(value || '').toLowerCase().replace(/[^a-z0-9]/g, '')

export function ProductSpecificationTable({ product = {} }) {
  const { isArabic } = useLanguage()
  const saleReady = isProductReadyForSale(product)
  const specs = product.specs || {}
  const customSpecs = Array.isArray(product.customSpecs) ? product.customSpecs : []
  const category = `${product.categorySlug || ''} ${product.category || ''}`.toLowerCase()
  const isLaptop = category.includes('laptop')
  const isMonitor = category.includes('monitor')
  const isAccessory = ['accessor', 'keyboard', 'mouse', 'mice', 'charger', 'bag', 'cable'].some((key) => category.includes(key))
  const isDesktop = ['desktop', 'computer', 'gaming', 'workstation', 'pc'].some((key) => category.includes(key))
  const missingValue = isArabic ? 'يرجى التواصل مع المتجر للتأكيد' : 'Contact the store to confirm'
  const customValue = (...keys) => {
    const wanted = keys.map(normalizeSpecKey)
    return customSpecs.find((entry) => wanted.includes(normalizeSpecKey(entry.key)))?.value || ''
  }
  const joinValues = (...values) => [...new Set(values.filter(Boolean))].join(' · ')

  const computerRows = [
    ['CPU model', 'طراز المعالج', specs.cpu || specs.processor || customValue('CPU', 'Processor', 'CPU model')],
    ['GPU & VRAM', 'بطاقة الرسومات وذاكرتها', specs.graphics || customValue('GPU', 'Graphics', 'GPU & VRAM')],
    ['RAM type & speed', 'نوع وسرعة الذاكرة', joinValues(specs.ram, specs.ramType, specs.ramSpeed) || customValue('RAM', 'Memory', 'RAM type & speed')],
    ['Storage type & capacity', 'نوع وسعة التخزين', joinValues(specs.storage, specs.storageType, specs.storageCapacity) || customValue('Storage', 'Storage type & capacity')],
    ['Ports', 'المنافذ', specs.ports || customValue('Ports')],
    ['Connectivity', 'الاتصال', specs.connectivity || customValue('Connectivity')],
    ['OS edition', 'إصدار نظام التشغيل', specs.os || customValue('OS', 'Operating system', 'OS edition')],
  ]
  const laptopRows = [
    ...computerRows,
    ['Screen size', 'حجم الشاشة', specs.screenSize || customValue('Screen size') || specs.display],
    ['Resolution', 'الدقة', specs.resolution || customValue('Resolution')],
    ['Refresh rate', 'معدل التحديث', specs.refreshRate || customValue('Refresh rate')],
    ['Keyboard', 'لوحة المفاتيح', specs.keyboard || customValue('Keyboard')],
    ['Battery', 'البطارية', specs.battery || customValue('Battery')],
    ['Weight', 'الوزن', specs.weight || customValue('Weight')],
  ]
  const monitorRows = [
    ['Panel type', 'نوع اللوحة', specs.panelType || customValue('Panel', 'Panel type')],
    ['Screen size', 'حجم الشاشة', specs.screenSize || customValue('Screen size') || specs.display],
    ['Resolution', 'الدقة', specs.resolution || customValue('Resolution')],
    ['Refresh rate', 'معدل التحديث', specs.refreshRate || customValue('Refresh rate')],
    ['Inputs', 'المداخل', specs.inputs || customValue('Inputs')],
  ]
  const accessoryRows = [
    ['Connectors', 'الموصلات', specs.connectors || customValue('Connectors', 'Connector')],
    ['Compatibility', 'التوافق', specs.compatibility || customValue('Compatibility')],
    ['Dimensions', 'الأبعاد', specs.dimensions || customValue('Dimensions')],
    ['Included items', 'المحتويات المرفقة', specs.includedItems || customValue('Included items', 'Box contents')],
  ]
  const desktopRows = [
    ...computerRows,
    ['Motherboard', 'اللوحة الأم', specs.motherboard || customValue('Motherboard')],
    ['Power supply', 'مزود الطاقة', specs.psu || customValue('PSU', 'Power supply')],
    ['Case', 'الصندوق', specs.case || customValue('Case')],
    ['Cooling', 'التبريد', specs.cooling || customValue('Cooling')],
  ]
  const rows = isAccessory ? accessoryRows : isMonitor ? monitorRows : isLaptop ? laptopRows : isDesktop ? desktopRows : computerRows
  const knownCustomKeys = new Set([
    'cpu', 'processor', 'cpumodel', 'gpu', 'graphics', 'gpuvram', 'ram', 'memory', 'ramtypespeed',
    'storage', 'storagetypecapacity', 'storagetype', 'storagecapacity', 'ports', 'connectivity',
    'os', 'operatingsystem', 'osedition', 'screensize', 'resolution', 'refreshrate', 'keyboard',
    'battery', 'weight', 'panel', 'paneltype', 'inputs', 'connector', 'connectors',
    'compatibility', 'dimensions', 'includeditems', 'boxcontents', 'motherboard', 'psu',
    'powersupply', 'case', 'cooling',
  ])
  rows.forEach(([label]) => knownCustomKeys.add(normalizeSpecKey(label)))
  const additionalRows = customSpecs.filter((entry) =>
    entry.key && entry.value && !knownCustomKeys.has(normalizeSpecKey(entry.key))
  )

  return (
    <section dir={isArabic ? 'rtl' : 'ltr'}>
      <h2 className="text-xl sm:text-2xl font-bold text-charcoal">
        {isArabic ? 'المواصفات الكاملة' : 'Full Specifications'}
      </h2>
      <table className="product-specs mt-4 w-full border-collapse text-sm">
        <tbody>
          {rows.map(([label, labelAr, value]) => (
            <tr key={label} className="border-b border-border">
              <th scope="row" className="w-[38%] py-3 pe-3 text-start align-top font-semibold text-muted-text">
                {isArabic ? labelAr : label}
              </th>
              <td className="py-3 text-charcoal break-words" dir="auto">
                {saleReady ? value || missingValue : missingValue}
              </td>
            </tr>
          ))}
          {additionalRows.map((entry) => (
            <tr key={entry.key} className="border-b border-border">
              <th scope="row" className="w-[38%] py-3 pe-3 text-start align-top font-semibold text-muted-text">{entry.key}</th>
              <td className="py-3 text-charcoal break-words" dir="auto">
                {saleReady ? entry.value : missingValue}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}

export default function ProductConfigurator({ product = {} }) {
  const router = useRouter()
  const { isArabic } = useLanguage()
  const { addToCart, buyNow } = useStore()
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)
  const price = Number(product.price ?? 0)
  const stock = Number(product.stock ?? 0)
  const inStock = stock > 0 && product.inStock !== false && price > 0
  const canPurchase = inStock && isProductReadyForSale(product)
  const stockCode = product.stockCode || product.sku || product.reference || ''
  const specs = product.specs || {}

  const exactItem = {
    id: product.slug || product._id || product.id || stockCode,
    name: product.name || product.title,
    price,
    image: product.image,
    stock,
    stockCode: product.stockCode || product.sku || '',
    sku: product.sku || product.stockCode || '',
    specs,
    condition: product.condition,
    quantity,
  }

  const handleAdd = () => {
    if (!canPurchase) return
    if (addToCart(exactItem) !== false) {
      setAdded(true)
      setTimeout(() => setAdded(false), 1800)
    }
  }

  const handleBuyNow = () => {
    if (!canPurchase) return
    if (buyNow(exactItem)) router.push('/checkout')
  }

  const notProvided = isArabic ? 'يُرجى التأكيد مع المتجر قبل الطلب' : 'Confirm with the store before ordering'
  const facts = [
    [isArabic ? 'رمز المخزون' : 'Stock code', stockCode || notProvided],
    [isArabic ? 'الحالة' : 'Condition', product.condition === 'Brand-New'
      ? (isArabic ? 'جديد' : 'Brand-New')
      : product.condition === 'Pre-Owned'
        ? (isArabic ? 'مستعمل' : 'Pre-Owned')
        : notProvided],
    [isArabic ? 'السعر' : 'Price', formatCurrency(price, isArabic)],
    [isArabic ? 'المخزون' : 'Live stock', inStock ? `${stock} ${isArabic ? 'متوفر' : 'available'}` : (isArabic ? 'غير متوفر' : 'Out of stock')],
  ]
  const prePurchaseRows = [
    [isArabic ? 'الحالة والدرجة' : 'Condition / grade', [product.condition, product.preOwnedGrade].filter(Boolean).join(' · ') || notProvided],
    [isArabic ? 'حالة الفحص' : 'Tested condition', product.testedCondition || notProvided],
    [isArabic ? 'العيوب المعروفة' : 'Known defects', product.knownDefects || notProvided],
    [isArabic ? 'محتويات الصندوق' : 'Box contents', product.boxContents || notProvided],
    [isArabic ? 'مزود الضمان ومدته' : 'Warranty provider / duration', product.warrantyProvider && product.warranty ? `${product.warrantyProvider} · ${product.warranty}` : notProvided],
    [isArabic ? 'الإرجاع والاستبدال' : 'Returns / exchanges', product.returnsTerms || notProvided],
    [isArabic ? 'التوصيل والفحص' : 'Delivery / inspection', product.deliveryTerms || (isArabic ? 'تظهر رسوم ومدة التوصيل حسب المنطقة عند إتمام الطلب.' : 'Area-specific delivery fee and window are shown at checkout.')],
  ]
  const productDescription = isProductReadyForSale(product) && product.description?.trim()
    ? product.description.trim()
    : (isArabic
    ? 'لم يتوفر وصف موثق لهذا المنتج. يرجى التواصل مع المتجر لتأكيد مدى ملاءمته ومعلوماته قبل الطلب.'
    : 'A verified description is not available for this item. Contact the store to confirm its suitability and product details before ordering.')
  const productLink = typeof window === 'undefined'
    ? ''
    : `${window.location.origin}/products/${encodeURIComponent(product.slug || product.id || '')}`
  const quantityOptions = Array.from({ length: Math.min(5, Math.max(1, stock)) }, (_, index) => index + 1)

  return (
    <div className="flex flex-col gap-5" dir={isArabic ? 'rtl' : 'ltr'}>
      <div>
        <h1 className="page-title font-bold">{product.name || product.title}</h1>
        <p className="body-copy mt-2 text-muted-text">{productDescription}</p>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {facts.map(([label, value]) => (
          <div key={label} className="rounded-xl border border-border p-3 min-w-0">
            <div className="text-sm text-muted-text">{label}</div>
            <div className="mt-1 text-[15px] font-semibold break-words" dir="auto">{value}</div>
          </div>
        ))}
      </div>

      <div className="text-[30px] font-extrabold text-action-red" dir="ltr">{formatCurrency(price, isArabic)}</div>

      <div className="rounded-card border border-border bg-soft-grey p-4">
        <h2 className="text-base font-semibold text-charcoal">
          {isArabic ? 'معلومات ما قبل الشراء' : 'Pre-purchase information'}
        </h2>
        <dl className="mt-3 grid gap-2 text-sm">
          {prePurchaseRows.map(([label, value]) => (
            <div key={label} className="grid grid-cols-1 sm:grid-cols-[170px_1fr] gap-1 sm:gap-3">
              <dt className="font-semibold text-muted-text">{label}</dt>
              <dd className="text-charcoal break-words">{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="flex items-center gap-3">
        <label className="text-sm font-semibold">{isArabic ? 'الكمية' : 'Quantity'}</label>
        <select value={quantity} onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
          className="min-h-11 rounded-lg border border-gray-300 px-3 py-2 bg-white">
          {quantityOptions.map((n) => <option key={n} value={n}>{n}</option>)}
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button type="button" onClick={handleAdd} disabled={!canPurchase}
          className="h-12 rounded-lg border-2 border-action-red text-action-red font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action-red disabled:opacity-50">
          {added ? (isArabic ? 'تمت الإضافة' : 'Added') : (isArabic ? 'أضف إلى السلة' : 'Add to Cart')}
        </button>
        <button type="button" onClick={handleBuyNow} disabled={!canPurchase}
          className="h-12 rounded-lg bg-action-red text-white font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action-red disabled:opacity-50">
          {isArabic ? 'اشتري الآن' : 'Buy Now'}
        </button>
      </div>
      {inStock && !canPurchase && (
        <p role="status" className="mt-2 text-sm text-muted-text">
          {isArabic
            ? 'هذا المنتج غير متاح للطلب عبر الإنترنت حتى يتم التحقق من الصور والحالة والضمان وشروط الإرجاع. يمكنك الاستفسار عبر واتساب.'
            : 'This item cannot be ordered online until its photos, condition, warranty, and return terms are verified. You can enquire on WhatsApp.'}
        </p>
      )}

      <a href={getWhatsAppInquiryUrl({ ...product, stockCode, productLink })} target="_blank" rel="noopener noreferrer"
        className="min-h-11 inline-flex items-center text-sm font-semibold text-charcoal underline decoration-action-red underline-offset-4">
        {isArabic ? 'اسأل عبر واتساب عن هذا الكود' : 'Ask on WhatsApp about this stock code'}
      </a>
    </div>
  )
}
