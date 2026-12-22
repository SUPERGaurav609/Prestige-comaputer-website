import DynamicLegalPage from '../../components/legal/DynamicLegalPage'

export const metadata = {
  title: 'Terms & Conditions | Prestige Computers',
  description:
    'Read the Terms and Conditions for purchasing computer hardware from Prestige Computers in Qatar.',
  alternates: {
    canonical: '/terms',
  },
}

export default function TermsPage() {
  return (
    <DynamicLegalPage
      slug="terms"
      fallbackTitle="Terms & Conditions"
      fallbackTitleAr="الشروط والأحكام العامة"
      fallbackSubtitle="Please read these terms and conditions before placing a purchase order with Prestige Computers."
      fallbackSubtitleAr="يرجى قراءة هذه الشروط والأحكام قبل تقديم طلب شراء من برستيج كمبيوترز."
      fallbackLastUpdated="18 November 2026"
      fallbackBadge="Legal Contract"
      fallbackBadgeAr="عقد وشروط قانونية"
    >
      <h2>1. Introduction & Acceptance of Terms</h2>
      <p>
        These Terms and Conditions (&ldquo;Terms&rdquo;) govern your access to and use of the website, retail showroom, and online services provided by <strong>Prestige Computers</strong> (also operating publicly as <strong>Prestige Computer Services / PCS Doha</strong>, &ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;), established in 2020 at Al-Mirqab Mall, Doha, Qatar.
      </p>
      <p>
        By accessing our website or placing a purchase order, you agree to be bound by these Terms and our Privacy Policy. Guest checkout is available; an account is not required to purchase or track an order.
      </p>

      <h2>2. Guest Orders & Customer Information</h2>
      <p>
        Provide accurate contact and delivery information when placing an order. Order tracking is available using the order number and checkout email address.
      </p>

      <h2>3. Product Pricing, Specifications & Availability</h2>
      <p>
        We make every effort to display accurate pricing, technical specifications, and inventory availability for laptops, desktops, and components.
      </p>
      <ul>
        <li>All prices displayed are in Qatari Riyal (QAR) unless explicitly stated otherwise.</li>
        <li>In the event of an inadvertent typographical error or technical glitch where a product is listed at an incorrect price, Prestige Computers reserves the right to cancel or refuse the order and issue a full refund.</li>
        <li>Images are for illustrative representation; actual chassis color, thermal finish, and packaging may vary slightly depending on OEM batches.</li>
      </ul>

      <h2>4. Custom PC Assembly & Hardware Orders</h2>
      <p>
        Orders for custom liquid-cooled gaming PCs and enterprise workstations require component reservation and specialized labor.
      </p>
      <ul>
        <li>Every custom build undergoes a compulsory 48-hour thermal benchmark burn-in test before dispatch.</li>
        <li>Once assembly and hardware testing commence, custom rig orders cannot be cancelled without a 10% restocking and labor fee.</li>
      </ul>

      <h2>5. Payments, Invoicing & Corporate Orders</h2>
      <p>
        We support secure payments via Credit/Debit Cards (Visa, Mastercard), QNB / Local Bank Transfer, Cash on Delivery/Pickup at our Al-Mirqab Mall showroom, and POS card terminal.
      </p>
      <ul>
        <li>In accordance with store policy, approved refunds on POS/Credit card transactions are subject to a 2% processing fee deduction.</li>
        <li>Corporate clients can provide their Company CR and Tax card for official corporate invoicing.</li>
      </ul>

      <h2>6. Limitation of Liability & Governing Law</h2>
      <p>
        Prestige Computers shall not be liable for any indirect, incidental, punitive, or consequential damages resulting from data loss, business interruption, or software incompatibilities arising from the use of our hardware or services.
      </p>
      <p>
        These Terms shall be governed by and construed in accordance with the laws of the State of Qatar. Any disputes arising out of or related to these Terms shall be subject to the exclusive jurisdiction of the competent courts in <strong>Doha, Qatar</strong>.
      </p>

      <h2>7. Contact Information</h2>
      <p>
        For inquiries regarding these Terms and Conditions, please contact:
      </p>
      <p>
        <strong>Legal Desk — Prestige Computers (PCS Doha)</strong><br />
        Tower I, 2nd Floor, Office No 201, Al-Mirqab Mall, Al Mirqab Al Jadeed St, Doha, Qatar<br />
        Email: <a href="mailto:info@pcsdoha.net" className="text-action-red font-semibold hover:underline">info@pcsdoha.net</a> | Phone: +974 4145 3868 | WhatsApp: +974 6691 9155
      </p>
    </DynamicLegalPage>
  )
}
