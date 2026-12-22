import DynamicLegalPage from '../../components/legal/DynamicLegalPage'

export const metadata = {
  title: 'Shipping & Delivery Policy | Prestige Computers',
  description:
    'Learn how delivery availability, fees, and estimated delivery windows are confirmed for your area at checkout.',
  alternates: {
    canonical: '/shipping-policy',
  },
}

export default function ShippingPolicyPage() {
  return (
    <DynamicLegalPage
      slug="shipping-policy"
      fallbackTitle="Shipping & Delivery Policy"
      fallbackTitleAr="سياسة الشحن والتوصيل في قطر"
      fallbackSubtitle="Delivery availability, fees, and estimated timing depend on your selected Qatar area and are shown before payment."
      fallbackSubtitleAr="يعتمد توفر التوصيل ورسومه والمدة التقديرية على المنطقة المحددة في قطر، وتظهر التفاصيل قبل الدفع."
      fallbackLastUpdated="18 November 2026"
      fallbackBadge="Logistics & Delivery"
      fallbackBadgeAr="الخدمات اللوجستية والتوصيل"
    >
      <h2>1. Serviceable Areas & Coverage</h2>
      <p>
        Delivery availability depends on the Qatar area and zone selected during checkout. Available delivery options for the entered address are shown before payment.
      </p>

      <h2>2. Delivery Timelines & Charges</h2>
      <p>
        The delivery fee and estimated delivery window are calculated for the selected area and zone. Review both in the order summary before payment. Store pickup is offered only when it is available for the selected order.
      </p>

      <h2>3. Industrial-Grade Packaging for Fragile Hardware</h2>
      <p>
        High-performance gaming laptops and custom desktop towers contain delicate silicon, heavy graphics cards, and glass panels. We employ specialized packing protocols:
      </p>
      <ul>
        <li><strong>Expanding Internal Foam (Custom PCs):</strong> Custom desktop towers are packed with expanding chemical foam bags inside the chassis that harden around the graphics card (RTX 4070/4080/4090) and CPU tower heatsink, eliminating PCIe slot stress during courier movement.</li>
        <li><strong>Double-Walled Heavy Corrugated Boxes:</strong> High-burst strength outer boxes surrounded by high-density polyethylene (EPE) corner protectors.</li>
        <li><strong>Holographic Tamper-Proof Seals:</strong> Every box is secured with serial-numbered security tape. If the tape appears broken or tampered with, customers are advised to refuse delivery.</li>
      </ul>

      <h2>4. Delivery Issues</h2>
      <p>
        If an order is delayed, lost, or damaged in transit, contact the store with your order number so the team can review the shipment and explain the available next steps.
      </p>

      <h2>5. Delivery Verification & Mandatory OTP Handover</h2>
      <p>
        If delivery verification is required for your order, instructions will be sent to the mobile number provided at checkout.
      </p>

      <h2>6. Damaged or Tampered Package on Arrival</h2>
      <p>
        If the outer packaging shows visible tears, crushing, or tampered tape upon arrival:
      </p>
      <ol>
        <li>Do NOT accept the delivery or share the delivery OTP.</li>
        <li>Ask the delivery executive to mark &ldquo;Damaged in Transit / Delivery Refused&rdquo;.</li>
        <li>Notify our support team immediately at <code>+974 4145 3868</code> or <code>info@pcsdoha.net</code> (WhatsApp: <code>+974 6691 9155</code>). A replacement will be prioritized for dispatch.</li>
      </ol>
    </DynamicLegalPage>
  )
}
