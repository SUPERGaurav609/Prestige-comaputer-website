'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useStore } from '../../context/StoreContext'
import { useLanguage } from '../../context/LanguageContext'
import { formatCurrency } from '../../utils/formatCurrency'
import { isProductReadyForSale } from '../../services/productApi'
import { getWhatsAppInquiryUrl } from '../../utils/whatsapp'
import AnimatedCounter from '../common/AnimatedCounter'
import { CartAddMorphIcon, MorphHeartIcon } from '../common/MorphIcons'

const normalizeSpecKey = (value) => String(value || '').toLowerCase().replace(/[^a-z0-9]/g, '')

const SPEC_HEADING_AR = {
  specifications: 'المواصفات',
  display: 'الشاشة',
  connectivityports: 'الاتصال والمنافذ',
  physicalbattery: 'المواصفات الفيزيائية والطاقة',
  chassispower: 'الهيكل والتبريد',
  additionaldetails: 'تفاصيل إضافية',
  displayspecifications: 'مواصفات الشاشة',
  general: 'عام',
  performance: 'الأداء',
  storage: 'التخزين',
  memory: 'الذاكرة',
  ports: 'المنافذ',
  battery: 'البطارية',
  warranty: 'الضمان',
}

const SPEC_LABEL_AR = {
  cpu: 'المعالج',
  processor: 'المعالج',
  cpumodel: 'طراز المعالج',
  gpu: 'بطاقة الرسومات',
  graphics: 'بطاقة الرسومات',
  gpuvram: 'بطاقة الرسومات وذاكرتها',
  ram: 'الذاكرة العشوائية',
  memory: 'الذاكرة',
  ramtype: 'نوع الذاكرة',
  ramspeed: 'سرعة الذاكرة',
  ramtypespeed: 'نوع وسرعة الذاكرة',
  storage: 'التخزين',
  ssd: 'قرص التخزين SSD',
  hdd: 'القرص الصلب HDD',
  storagetype: 'نوع التخزين',
  storagecapacity: 'سعة التخزين',
  storagetypecapacity: 'نوع وسعة التخزين',
  display: 'الشاشة',
  screen: 'الشاشة',
  screensize: 'حجم الشاشة',
  resolution: 'الدقة',
  refreshrate: 'معدل التحديث',
  panel: 'نوع اللوحة',
  paneltype: 'نوع اللوحة',
  os: 'نظام التشغيل',
  operatingsystem: 'نظام التشغيل',
  osedition: 'إصدار نظام التشغيل',
  warranty: 'الضمان',
  durability: 'المتانة',
  keyboard: 'لوحة المفاتيح',
  battery: 'البطارية',
  ports: 'المنافذ',
  connectivity: 'الاتصال',
  weight: 'الوزن',
  motherboard: 'اللوحة الأم',
  psu: 'مزود الطاقة',
  powersupply: 'مزود الطاقة',
  case: 'الصندوق',
  cooling: 'التبريد',
  inputs: 'المداخل',
  connector: 'الموصل',
  connectors: 'الموصلات',
  compatibility: 'التوافق',
  dimensions: 'الأبعاد',
  includeditems: 'المحتويات المرفقة',
  boxcontents: 'محتويات الصندوق',
  color: 'اللون',
  colour: 'اللون',
  condition: 'الحالة',
  webcam: 'كاميرا الويب',
  camera: 'الكاميرا',
  audio: 'الصوت',
  speakers: 'مكبرات الصوت',
  wifi: 'واي فاي',
  bluetooth: 'بلوتوث',
  network: 'الشبكة',
  ethernet: 'إيثرنت',
  touchscreen: 'شاشة لمس',
  fingerprint: 'بصمة الإصبع',
  charger: 'الشاحن',
  adapter: 'محول الطاقة',
  model: 'الموديل',
  series: 'السلسلة',
  brand: 'العلامة التجارية',
  generation: 'الجيل',
  chipset: 'مجموعة الشرائح',
  cardreader: 'قارئ البطاقات',
  security: 'الأمان',
  microphone: 'الميكروفون',
}

export function ProductSpecificationTable({ product = {} }) {
  const { isArabic } = useLanguage()
  const saleReady = isProductReadyForSale(product)
  const specs = product.specs || {}
  const customSpecs = Array.isArray(product.customSpecs) ? product.customSpecs : []
  const structuredSpecRows = Object.entries(specs)
    .flatMap(([groupName, groupValue]) => {
      if (groupValue && typeof groupValue === 'object' && !Array.isArray(groupValue)) {
        return Object.entries(groupValue).map(([label, value]) => [label, value])
      }
      return groupValue == null || groupValue === '' ? [] : [[groupName, groupValue]]
    })
  const allSpecRows = [
    ...structuredSpecRows,
    ...customSpecs.filter((entry) => entry?.key && entry?.value).map((entry) => [entry.key, entry.value]),
  ]
  const inferSpecComponentGroup = (label) => {
    const key = normalizeSpecKey(label)
    if (/(cpu|processor|gpu|graphics|vram|ram|memory|storage|ssd|hdd|os|operating)/.test(key)) {
      return 'Specifications'
    }
    if (/(screen|display|resolution|refresh|panel)/.test(key)) {
      return 'Display'
    }
    if (/(port|connectivity|wifi|bluetooth|ethernet|network|input|connector)/.test(key)) {
      return 'Connectivity & Ports'
    }
    if (/(motherboard|psu|powersupply|case|cooling)/.test(key)) {
      return 'Chassis & Power'
    }
    if (/(battery|weight|keyboard|webcam|camera|audio|speaker|microphone|security|fingerprint|touchscreen|dimension|included|box)/.test(key)) {
      return 'Physical & Battery'
    }
    return 'Additional Details'
  }

  const specGroups = []
  allSpecRows.forEach(([label, value]) => {
    const hasExplicitGroup = typeof label === 'string' && label.includes('::')
    const cleanLabel = hasExplicitGroup ? label.split('::').slice(1).join('::').trim() : label
    const group = hasExplicitGroup ? label.split('::')[0].trim() : inferSpecComponentGroup(cleanLabel)
    let found = specGroups.find((item) => item.heading === group)
    if (!found) {
      found = { heading: group, items: [] }
      specGroups.push(found)
    }
    if (!found.items.some(([existing]) => normalizeSpecKey(existing) === normalizeSpecKey(cleanLabel))) {
      found.items.push([cleanLabel, cleanLabel, Array.isArray(value) ? value.join(', ') : String(value)])
    }
  })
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
    ['OS edition', 'إصدار نظام التشغيل', specs.os || customValue('OS', 'Operating system', 'OS edition')],
  ]
  const connectivityRows = [
    ['Ports', 'المنافذ', specs.ports || customValue('Ports')],
    ['Connectivity', 'الاتصال', specs.connectivity || customValue('Connectivity')],
  ]
  const laptopDisplayRows = [
    ['Screen size', 'حجم الشاشة', specs.screenSize || customValue('Screen size') || specs.display],
    ['Resolution', 'الدقة', specs.resolution || customValue('Resolution')],
    ['Refresh rate', 'معدل التحديث', specs.refreshRate || customValue('Refresh rate')],
  ]
  const laptopHardwareRows = [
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
    ['Motherboard', 'اللوحة الأم', specs.motherboard || customValue('Motherboard')],
    ['Power supply', 'مزود الطاقة', specs.psu || customValue('PSU', 'Power supply')],
    ['Case', 'الصندوق', specs.case || customValue('Case')],
    ['Cooling', 'التبريد', specs.cooling || customValue('Cooling')],
  ]
  const rows = isAccessory
    ? accessoryRows
    : isMonitor
      ? monitorRows
      : isLaptop
        ? [...computerRows, ...laptopDisplayRows, ...connectivityRows, ...laptopHardwareRows]
        : isDesktop
          ? [...computerRows, ...connectivityRows, ...desktopRows]
          : [...computerRows, ...connectivityRows]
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

  const groups = isAccessory
    ? [{ heading: isArabic ? 'مواصفات الملحقات' : 'Specifications', items: accessoryRows }]
    : isMonitor
      ? [{ heading: isArabic ? 'مواصفات الشاشة' : 'Display Specifications', items: monitorRows }]
      : isLaptop
        ? [
            { heading: isArabic ? 'المواصفات الأساسية' : 'Specifications', items: computerRows },
            { heading: isArabic ? 'الشاشة' : 'Display', items: laptopDisplayRows },
            { heading: isArabic ? 'الاتصال والمنافذ' : 'Connectivity & Ports', items: connectivityRows },
            { heading: isArabic ? 'المواصفات الفيزيائية والطاقة' : 'Physical & Battery', items: laptopHardwareRows },
          ]
        : isDesktop
          ? [
              { heading: isArabic ? 'المواصفات الأساسية' : 'Specifications', items: computerRows },
              { heading: isArabic ? 'الاتصال والمنافذ' : 'Connectivity & Ports', items: connectivityRows },
              { heading: isArabic ? 'الهيكل والتبريد' : 'Chassis & Power', items: desktopRows },
            ]
          : [
              { heading: isArabic ? 'المواصفات الأساسية' : 'Specifications', items: computerRows },
              { heading: isArabic ? 'الاتصال والمنافذ' : 'Connectivity & Ports', items: connectivityRows },
            ]

  if (additionalRows.length > 0 && specGroups.length === 0) {
    groups.push({
      heading: isArabic ? 'تفاصيل إضافية' : 'Additional Details',
      items: additionalRows.map((entry) => [entry.key, entry.key, entry.value]),
    })
  }

  const formatSpecLabel = (key) => {
    const normalized = normalizeSpecKey(key)
    if (isArabic && SPEC_LABEL_AR[normalized]) {
      return SPEC_LABEL_AR[normalized]
    }
    const map = {
      cpu: isArabic ? 'المعالج' : 'CPU',
      processor: isArabic ? 'المعالج' : 'Processor',
      ram: isArabic ? 'الذاكرة' : 'RAM',
      storage: isArabic ? 'التخزين' : 'Storage',
      display: isArabic ? 'الشاشة' : 'Display',
      graphics: isArabic ? 'الرسومات' : 'Graphics',
      os: isArabic ? 'نظام التشغيل' : 'Operating System',
      warranty: isArabic ? 'الضمان' : 'Warranty',
      durability: isArabic ? 'المتانة' : 'Durability',
      keyboard: isArabic ? 'لوحة المفاتيح' : 'Keyboard',
    }
    const lower = String(key || '').toLowerCase().trim()
    if (map[lower]) return map[lower]
    return String(key || '')
      .replace(/([a-z])([A-Z])/g, '$1 $2')
      .replace(/[_-]+/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase())
  }

  const formatGroupHeading = (heading) => {
    if (!isArabic) return heading
    return SPEC_HEADING_AR[normalizeSpecKey(heading)] || heading
  }

  return (
    <section dir={isArabic ? 'rtl' : 'ltr'} className="divide-y divide-[#EEF2F6]">
      {!saleReady && (
        <div className="mb-4 rounded-xl bg-[#FEFCE8] px-4 py-3 text-xs sm:text-[13px] font-medium text-[#854D0E] flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#EAB308] shrink-0" />
          <span>
            {isArabic
              ? 'بعض المواصفات بانتظار التحقق النهائي من المتجر. يمكنك التواصل معنا عبر واتساب للتأكيد.'
              : 'Full specification details are awaiting final store verification. Contact us on WhatsApp to confirm.'}
          </span>
        </div>
      )}
      {(specGroups.length ? specGroups : groups).map((group) => (
        <div key={group.heading} className="py-5 first:pt-1 last:pb-1 grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-3 lg:gap-8 items-start">
          <div className="flex items-center gap-2.5 pt-1">
            <span className="w-1.5 h-5 rounded-full bg-action-red shrink-0" aria-hidden="true" />
            <h3 className="text-[16px] font-bold text-charcoal">
              {formatGroupHeading(group.heading)}
            </h3>
          </div>
          <div className="overflow-hidden rounded-[15px] bg-white border border-slate-200/90 shadow-[0_6px_20px_-4px_rgba(16,19,24,0.06)] hover:shadow-[0_14px_30px_-8px_rgba(16,19,24,0.10)] transition-shadow duration-200">
            <table className="product-specs w-full border-collapse text-sm">
              <tbody>
                {group.items.map(([label, labelAr, value], idx) => {
                  const displayVal = saleReady ? (value || missingValue) : missingValue
                  const isMissing = !saleReady || !value
                  return (
                    <tr
                      key={label}
                      className={`border-b border-slate-100 last:border-b-0 transition-colors hover:bg-slate-50/90 ${
                        idx % 2 === 0 ? 'bg-[#F8FAFC]' : 'bg-white'
                      }`}
                    >
                      <th scope="row" className="w-[38%] px-4 sm:px-5 py-3.5 text-start align-top font-semibold text-charcoal">
                        {isArabic && labelAr !== label ? labelAr : formatSpecLabel(label)}
                      </th>
                      <td className={`px-4 sm:px-5 py-3.5 break-words ${isMissing ? 'text-muted-text italic text-xs sm:text-[13px]' : 'text-charcoal font-medium'}`} dir="auto">
                        {displayVal}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </section>
  )
}

export default function ProductConfigurator({ product = {} }) {
  const router = useRouter()
  const { isArabic } = useLanguage()
  const { addToCart, buyNow, wishlistIds, toggleWishlist } = useStore()
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)
  const [copiedLink, setCopiedLink] = useState(false)
  const [showPrePurchase, setShowPrePurchase] = useState(false)
  const [productLink, setProductLink] = useState('')

  useEffect(() => {
    setProductLink(`${window.location.origin}/products/${encodeURIComponent(product.slug || product.id || '')}`)
  }, [product.slug, product.id])

  const price = Number(product.price ?? 0)
  const stock = Number(product.stock ?? 0)
  const maxQty = Math.min(5, Math.max(1, stock))
  const inStock = stock > 0 && product.inStock !== false && price > 0
  const canPurchase = inStock && isProductReadyForSale(product)
  const stockCode = product.stockCode || product.sku || product.reference || ''
  const specs = product.specs || {}
  const productId = product.slug || product._id || product.id || stockCode
  const isWishlisted = wishlistIds?.includes(productId)

  const exactItem = {
    id: productId,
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

  const handleShare = async () => {
    const shareUrl = productLink || (typeof window !== 'undefined' ? window.location.href : '')
    if (navigator?.share) {
      try {
        await navigator.share({ title: product.name || product.title, url: shareUrl })
        return
      } catch {
        // Fall through to clipboard
      }
    }
    if (navigator?.clipboard && shareUrl) {
      await navigator.clipboard.writeText(shareUrl)
      setCopiedLink(true)
      setTimeout(() => setCopiedLink(false), 1800)
    }
  }

  const notProvided = isArabic ? 'يُرجى التأكيد مع المتجر قبل الطلب' : 'Confirm with the store before ordering'
  const conditionLabel = product.condition === 'Brand-New'
    ? (isArabic ? 'جديد' : 'Brand-New')
    : product.condition === 'Pre-Owned'
      ? (isArabic ? 'مستعمل مضمون' : 'Pre-Owned')
      : notProvided

  const prePurchaseRows = [
    [isArabic ? 'رمز المخزون' : 'Stock code', stockCode || notProvided],
    [isArabic ? 'الحالة والدرجة' : 'Condition / grade', [conditionLabel, product.preOwnedGrade].filter(Boolean).join(' · ') || notProvided],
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

  const numericPrice = Number(price) || 0
  const totalPriceForQty = numericPrice * quantity
  const installmentAmount = totalPriceForQty / 4
  const formattedInstallment = Number.isInteger(installmentAmount)
    ? installmentAmount.toLocaleString()
    : installmentAmount.toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })

  return (
    <div className="flex flex-col gap-4" dir={isArabic ? 'rtl' : 'ltr'}>
      {/* 1. Brand Pill + Title + Circular Wishlist Button */}
      <div>
        {product.brand && (
          <div className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#F8FAFC] border border-slate-200/80 text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-2">
            {product.brand}
          </div>
        )}
        <div className="flex items-start justify-between gap-3">
          <h1 className="text-xl sm:text-[26px] font-extrabold text-charcoal leading-[1.25] tracking-tight">
            {product.name || product.title}
          </h1>
          <button
            type="button"
            onClick={() => toggleWishlist?.(productId)}
            aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            className={`w-11 h-11 shrink-0 rounded-full border shadow-xs hover:shadow-md hover:scale-105 flex items-center justify-center transition-all cursor-pointer ${
              isWishlisted
                ? 'text-action-red bg-[#FEF2F2] border-red-200'
                : 'text-charcoal bg-white border-slate-200 hover:text-action-red hover:border-red-200'
            }`}
          >
            <MorphHeartIcon filled={isWishlisted} className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* 2. Sale Price + Live Stock Status */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="text-[32px] sm:text-[38px] font-black text-action-red tracking-tight leading-none" dir="ltr">
          {formatCurrency(price, isArabic)}
        </div>
        {inStock ? (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-700 text-xs font-bold">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            {isArabic ? `متوفر (${stock})` : `In Stock (${stock})`}
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-600 text-xs font-bold">
            {isArabic ? 'غير متوفر حالياً' : 'Out of Stock'}
          </span>
        )}
      </div>

      {/* 2b. Buy Now, Pay Later (4 Equal Installments) */}
      {numericPrice > 0 && (
        <div className="rounded-2xl border border-slate-200/90 bg-[#F8FAFC] p-3.5 sm:p-4 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-charcoal text-white text-[10.5px] font-bold uppercase tracking-wider">
                {isArabic ? 'اشترِ الآن وادفع لاحقاً' : 'Buy Now, Pay Later'}
              </span>
              <span className="text-xs font-semibold text-slate-600">
                {isArabic ? '4 دفعات متساوية' : '4 equal installments'}
              </span>
            </div>
            <p className="text-sm sm:text-[15px] font-extrabold text-charcoal" dir="ltr">
              4 × {isArabic ? `${formattedInstallment} ر.ق` : `QAR ${formattedInstallment}`}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              isArabic ? 'الدفعة 1 (اليوم)' : '1st (Today)',
              isArabic ? 'الدفعة 2' : '2nd Payment',
              isArabic ? 'الدفعة 3' : '3rd Payment',
              isArabic ? 'الدفعة 4' : '4th Payment',
            ].map((label, idx) => (
              <div
                key={label}
                className={`rounded-xl border px-2.5 py-2 text-center ${
                  idx === 0
                    ? 'bg-white border-action-red/40 shadow-2xs'
                    : 'bg-white/80 border-slate-200/80'
                }`}
              >
                <span className="block text-[10.5px] font-semibold text-slate-500">{label}</span>
                <span className="mt-0.5 block text-xs sm:text-[13px] font-extrabold text-charcoal tabular-nums" dir="ltr">
                  {isArabic ? `${formattedInstallment} ر.ق` : `QAR ${formattedInstallment}`}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. Warranty / Condition Info + Item Code Badge */}
      <div className="flex flex-wrap items-center gap-2.5">
        <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#F8FAFC] border border-slate-200/90 text-[12.5px] font-semibold text-slate-700">
          {product.warrantyProvider && product.warranty
            ? `${product.warrantyProvider} · ${product.warranty}`
            : conditionLabel}
        </span>
        {stockCode && (
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-white border border-slate-200/90 text-charcoal text-[12.5px] font-bold shadow-2xs">
            {isArabic ? `رمز الصنف: ${stockCode}` : `Item Code: ${stockCode}`}
          </span>
        )}
      </div>

      {/* 4. Quantity Stepper + Brand Red Add to Cart + Charcoal Buy It Now (Single Row) */}
      <div className="space-y-2.5 pt-2 border-t border-slate-100">
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
          {isArabic ? 'الكمية' : 'Quantity'}
        </label>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          <div className="inline-flex items-center justify-between sm:justify-center rounded-full bg-[#F8FAFC] border border-slate-200/90 shadow-2xs px-2 h-11 shrink-0">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              disabled={quantity <= 1}
              aria-label={isArabic ? 'تقليل الكمية' : 'Decrease quantity'}
              className="w-8 h-8 rounded-full flex items-center justify-center text-charcoal font-bold hover:bg-white hover:shadow-2xs disabled:opacity-40 cursor-pointer transition-all"
            >
              −
            </button>
            <span className="w-8 text-center text-sm font-bold text-charcoal select-none">
              <AnimatedCounter value={quantity} />
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.min(maxQty, q + 1))}
              disabled={quantity >= maxQty}
              aria-label={isArabic ? 'زيادة الكمية' : 'Increase quantity'}
              className="w-8 h-8 rounded-full flex items-center justify-center text-charcoal font-bold hover:bg-white hover:shadow-2xs disabled:opacity-40 cursor-pointer transition-all"
            >
              +
            </button>
          </div>

          <div className="flex-1 grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={handleAdd}
              disabled={!canPurchase}
              className="h-11 min-w-0 px-4 rounded-full bg-action-red hover:bg-[#a81228] text-white text-sm font-bold inline-flex items-center justify-center gap-2 whitespace-nowrap shadow-[0_6px_16px_-4px_rgba(197,22,48,0.45)] hover:shadow-[0_10px_24px_-4px_rgba(197,22,48,0.55)] hover:-translate-y-0.5 active:scale-[0.99] transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
            >
              <CartAddMorphIcon added={added} className="w-4 h-4 shrink-0" />
              <span className="truncate">{added ? (isArabic ? 'تمت الإضافة' : 'Added to cart') : (isArabic ? 'أضف إلى السلة' : 'Add to cart')}</span>
            </button>

            <button
              type="button"
              onClick={handleBuyNow}
              disabled={!canPurchase}
              className="h-11 min-w-0 px-4 rounded-full bg-charcoal hover:bg-black text-white text-sm font-bold inline-flex items-center justify-center whitespace-nowrap shadow-[0_6px_16px_-4px_rgba(16,19,24,0.3)] hover:shadow-[0_10px_24px_-4px_rgba(16,19,24,0.42)] hover:-translate-y-0.5 active:scale-[0.99] transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
            >
              <span className="truncate">{isArabic ? 'اشتري الآن' : 'Buy it now'}</span>
            </button>
          </div>
        </div>
      </div>

      {inStock && !canPurchase && (
        <p role="status" className="text-xs text-muted-text bg-[#F8FAFC] border border-slate-200/80 rounded-[12px] px-3.5 py-2.5">
          {isArabic
            ? 'هذا المنتج غير متاح للطلب عبر الإنترنت حتى يتم التحقق من الصور والحالة والضمان وشروط الإرجاع. يمكنك الاستفسار عبر واتساب.'
            : 'This item cannot be ordered online until its photos, condition, warranty, and return terms are verified. You can enquire on WhatsApp.'}
        </p>
      )}

      {/* 5. Check In-Store Availability Pill */}
      <div>
        <button
          type="button"
          onClick={() => setShowPrePurchase((prev) => !prev)}
          className="w-full h-11 rounded-full bg-[#F8FAFC] hover:bg-white text-charcoal border border-slate-200/90 hover:border-slate-300 shadow-xs hover:shadow-md text-sm font-semibold inline-flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-action-red shrink-0" aria-hidden="true">
            <path d="M3 9l2.4-4.8A2 2 0 0 1 7.2 3h9.6a2 2 0 0 1 1.8 1.2L21 9" />
            <path d="M3 9h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9Z" />
          </svg>
          <span>
            {inStock
              ? (isArabic ? `التحقق من التوفر بالمعرض (${stock} متوفر)` : `Check In-Store Availability (${stock} in stock)`)
              : (isArabic ? 'التحقق من التوفر بالمعرض (غير متوفر)' : 'Check In-Store Availability (Out of stock)')}
          </span>
          <svg
            viewBox="0 0 20 20"
            fill="currentColor"
            className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${showPrePurchase ? 'rotate-180' : ''}`}
            aria-hidden="true"
          >
            <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
          </svg>
        </button>

        {showPrePurchase && (
          <dl className="mt-2.5 rounded-[15px] bg-[#F8FAFC] border border-slate-200/90 shadow-xs p-4 grid gap-2 text-xs sm:text-[13px]">
            {prePurchaseRows.map(([label, value]) => (
              <div key={label} className="grid grid-cols-1 sm:grid-cols-[175px_1fr] gap-0.5 sm:gap-3">
                <dt className="font-semibold text-slate-500">{label}</dt>
                <dd className="text-charcoal font-medium break-words">{value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>

      {/* 6. Order By Call & WhatsApp Us */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
        <a
          href="tel:+97441453868"
          className="h-11 min-w-0 px-3 rounded-full bg-white hover:bg-[#F8FAFC] text-charcoal border border-slate-200/90 hover:border-charcoal/50 text-sm font-bold inline-flex items-center justify-center gap-2 whitespace-nowrap overflow-hidden shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-action-red shrink-0" aria-hidden="true">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
          <span className="truncate">{isArabic ? 'اطلب عبر الاتصال' : 'Order By Call'}</span>
        </a>

        <a
          href={getWhatsAppInquiryUrl({ ...product, stockCode, productLink })}
          target="_blank"
          rel="noopener noreferrer"
          className="h-11 min-w-0 px-3 rounded-full bg-white hover:bg-emerald-50/60 text-charcoal border border-slate-200/90 hover:border-emerald-500/50 hover:text-emerald-800 text-sm font-bold inline-flex items-center justify-center gap-2 whitespace-nowrap overflow-hidden shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-[#25D366] shrink-0" aria-hidden="true">
            <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.23 8.23 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 11.64c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.26-1.5-1.41-1.75-.15-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.12-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.78 2.72 4.31 3.81.6.26 1.07.42 1.44.54.61.19 1.16.17 1.6.1.49-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.17-.48-.29" />
          </svg>
          <span>{isArabic ? 'واتساب' : 'WhatsApp Us'}</span>
        </a>
      </div>

      {/* 8. Description Summary & Share Utility Row */}
      <div className="rounded-[15px] bg-[#F8FAFC] border border-slate-200/80 p-4 mt-1">
        <p className="text-[13.5px] leading-relaxed text-slate-600">
          {productDescription}
        </p>
      </div>

      <div className="flex items-center gap-4 pt-1">
        <button
          type="button"
          onClick={handleShare}
          className="min-h-10 px-4 rounded-full bg-white border border-slate-200/90 hover:border-action-red/50 shadow-2xs hover:shadow-sm inline-flex items-center gap-2 text-[13px] font-semibold text-charcoal hover:text-action-red transition-all cursor-pointer"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 shrink-0" aria-hidden="true">
            <circle cx="18" cy="5" r="3" />
            <circle cx="6" cy="12" r="3" />
            <circle cx="18" cy="19" r="3" />
            <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
            <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
          </svg>
          <span>{copiedLink ? (isArabic ? 'تم النسخ' : 'Link copied') : (isArabic ? 'مشاركة المنتج' : 'Share')}</span>
        </button>
      </div>
    </div>
  )
}
