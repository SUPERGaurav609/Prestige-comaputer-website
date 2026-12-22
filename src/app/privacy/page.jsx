import DynamicLegalPage from '../../components/legal/DynamicLegalPage'

export const metadata = {
  title: 'Privacy Policy | Prestige Computers',
  description:
    'Learn how Prestige Computers handles guest shopping, order, delivery, payment-status, warranty and QC data in Qatar.',
  alternates: {
    canonical: '/privacy',
  },
}

export default function PrivacyPage() {
  return (
    <DynamicLegalPage
      slug="privacy"
      fallbackTitle="Privacy Policy"
      fallbackTitleAr="سياسة الخصوصية وحماية البيانات"
      fallbackSubtitle="Your privacy and trust are paramount. Learn how Prestige Computers collects, uses, stores, and protects guest-shopping and purchase information."
      fallbackSubtitleAr="خصوصيتك وثقتك أولويتنا. تعرّف على كيفية جمع بيانات التسوق للضيوف ومشترياتكم واستخدامها وحفظها وحمايتها."
      fallbackLastUpdated="18 November 2026"
      fallbackBadge="Data Protection"
      fallbackBadgeAr="حماية البيانات والخصوصية"
      childrenAr={
        <>
          <h2>1. نظرة عامة والالتزام بالخصوصية</h2>
          <p>تلتزم برستيج للكمبيوتر (Prestige Computer Services / PCS الدوحة)، الموجودة في مول المرقاب بالدوحة، بحماية المعلومات الشخصية المستخدمة في مبيعات الأجهزة والتوصيل والضمان ومراقبة الجودة.</p>

          <h2>2. المعلومات التي نجمعها</h2>
          <p>نجمع فقط المعلومات اللازمة لإكمال طلب شراء كضيف وتوفير دعم موثّق للعملاء:</p>
          <ul>
            <li><strong>تفاصيل الطلب والتوصيل:</strong> الاسم ورقم الهاتف والبريد الإلكتروني والمنطقة ورقم المنطقة والشارع والمبنى والوحدة للتوصيل، أو تفاصيل الاستلام من المعرض.</li>
            <li><strong>سجلات المعاملات:</strong> الأجهزة المشتراة ورموز المخزون أو قطع الغيار والكميات وإجمالي المبلغ بالريال وملاحظات الخصم ورسوم التوصيل وحالة الدفع والتواريخ.</li>
            <li><strong>سجلات الضمان والجودة:</strong> بيانات الفاتورة وملاحظات الفحص والعيوب ومطالبات الضمان والمراسلات عبر qc@pcsdoha.net.</li>
            <li><strong>البيانات التقنية:</strong> نوع المتصفح ومعلومات الجهاز والاستخدام التقريبي والكوكيز الأساسية لحفظ السلة واختيار اللغة.</li>
          </ul>

          <h2>3. كيفية استخدام المعلومات</h2>
          <ul>
            <li>تأكيد المخزون وتجهيز الأجهزة وإصدار الفاتورة وإتمام الشراء.</li>
            <li>ترتيب التوصيل أو الاستلام من المعرض وإرسال تحديثات حالة الطلب.</li>
            <li>توفير التتبع والإرجاع والاستبدال ومطالبات الضمان ودعم مراقبة الجودة.</li>
            <li>التحقق من بيانات التوصيل والمعاملات ومنع الطلبات المكررة أو الاحتيالية والحفاظ على سجلات الفوترة والضريبة.</li>
          </ul>

          <h2>4. أمن الدفع والمعاملات</h2>
          <ul>
            <li><strong>عدم حفظ بيانات البطاقة:</strong> لا تقوم برستيج بالاحتفاظ برموز CVV أو اعتمادات المصادقة غير الضرورية.</li>
            <li><strong>معالجة معتمدة للدفع:</strong> تُدار معلومات الدفع عبر مزوّد دفع معتمد ومتوافق مع PCI عند تفعيل الدفع الإلكتروني.</li>
            <li><strong>الدفع عند الإنجاز:</strong> يُسجّل الدفع نقداً أو عبر نقاط البيع فقط بعد تأكيد المتجر، ولا يُظهر كمدفوع عبر الإنترنت دون تحقق.</li>
          </ul>

          <h2>5. سجلات الضمان والجودة والاحتفاظ بالبيانات</h2>
          <p>يُحتفظ بسجلات الضمان والفحص والمطالبات بالقدر اللازم لدعم العملاء والتحقيقات والفوترة والواجبات النظامية. ترسل طلبات الضمان والإرجاع إلى qc@pcsdoha.net ولا نبيع معلومات العملاء أو نستخدم سجلات الطلبات للتسويق غير المرتبط.</p>

          <h2>6. ملفات الارتباط وتقنيات التتبع</h2>
          <p>قد تحفظ الكوكيز والتخزين المحلي للسلة والعناصر المحددة وتفضيل اللغة ومعرّف إعادة محاولة الطلب. لا يتطلب التسوق إدخال بيانات حساب، ويمكن للمستخدم تقييد التخزين غير الأساسي من إعدادات المتصفح.</p>

          <h2>7. حقوق العميل وطلبات البيانات</h2>
          <ul>
            <li>طلب بيانات الطلب أو الفاتورة أو التوصيل المرتبطة بالشراء.</li>
            <li>طلب تصحيح بيانات العميل أو التوصيل غير الدقيقة متى كان ذلك مناسباً نظامياً وتشغيلياً.</li>
            <li>طلب حذف سجلات الزوار بعد انتهاء واجبات الاحتفاظ بالفواتير والضريبة والضمان.</li>
            <li>تقديم استفسارات الخصوصية والضمان عبر جهات الاتصال أدناه.</li>
          </ul>

          <h2>8. معلومات التواصل</h2>
          <p>
            <strong>مراقبة الجودة والضمان</strong><br />
            البريد: <a href="mailto:qc@pcsdoha.net" className="text-action-red font-semibold">qc@pcsdoha.net</a><br />
            <strong>الاستفسارات العامة:</strong> <a href="mailto:info@pcsdoha.net" className="text-action-red font-semibold">info@pcsdoha.net</a><br />
            الهاتف: <bdi dir="ltr">+974 4145 3868</bdi> أو <bdi dir="ltr">+974 6691 9155</bdi><br />
            واتساب: <bdi dir="ltr">+974 6691 9155</bdi><br />
            العنوان: مكتب 201، الطابق الثاني، البرج 1، مول المرقاب، شارع المرقاب الجديد، الدوحة، قطر<br />
            ساعات العمل: السبت–الخميس 10:00 صباحاً–10:00 مساءً؛ الجمعة 2:30 ظهراً–10:30 مساءً
          </p>
        </>
      }
    >
      <h2>1. Overview &amp; Commitment to Privacy</h2>
      <p>
        Prestige Computers (Prestige Computer Services / PCS Doha), located at Al-Mirqab Mall, Doha, Qatar, is committed to protecting personal information used for hardware sales, delivery, warranty and quality-control support. This policy explains the information collected and the purposes for which it is used.
      </p>

      <h2>2. Information We Collect</h2>
      <p>We collect only the information necessary to complete a guest hardware order and provide verified customer support:</p>
      <ul>
        <li><strong>Order and delivery details:</strong> Customer name, mobile number, email address, and Qatar area/zone, street, building and unit details for delivery, or showroom-pickup details.</li>
        <li><strong>Transaction records:</strong> Purchased hardware, stock or part codes, quantities, QAR subtotal, discount, delivery fee, final total, payment status and transaction timestamps.</li>
        <li><strong>Warranty and QC records:</strong> Invoice data, inspection or defect notes, warranty claims and support correspondence handled through qc@pcsdoha.net.</li>
        <li><strong>Technical data:</strong> Browser type, device information, approximate usage information and essential cookies used to preserve cart and language selections.</li>
      </ul>

      <h2>3. How We Use Your Information</h2>
      <ul>
        <li>To confirm stock, prepare, invoice and fulfil hardware purchases.</li>
        <li>To arrange delivery or showroom collection and send order-status notifications.</li>
        <li>To provide tracking, returns, exchanges, warranty claims and quality-control support.</li>
        <li>To verify delivery and transaction details, prevent duplicate or fraudulent orders, and maintain accurate tax and invoice records.</li>
      </ul>

      <h2>4. Payment and Transaction Security</h2>
      <ul>
        <li><strong>No card-data storage:</strong> Prestige Computers does not needlessly store CVV codes or card authentication credentials.</li>
        <li><strong>Approved payment handling:</strong> Online payment information is handled only through an approved, PCI-compliant payment provider when such a service is enabled.</li>
        <li><strong>At-fulfilment payment records:</strong> Cash or POS payment status is recorded as confirmed by the store, without representing an unverified online transaction as paid.</li>
      </ul>

      <h2>5. Warranty, QC and Record Retention</h2>
      <p>
        Warranty, inspection and claim records are retained only as required for customer support, QC investigations, invoicing and applicable statutory obligations. Requests for warranty or return support should be sent to qc@pcsdoha.net. We do not sell customer information or use order records for unrelated marketing.
      </p>

      <h2>6. Cookies &amp; Tracking Technologies</h2>
      <p>
        Essential local-storage and cookie data may preserve cart items, selected items, language preferences and order-retry identifiers. Guest shopping does not require account details. Browser settings may be used to limit non-essential storage.
      </p>

      <h2>7. Customer Rights &amp; Data Requests</h2>
      <ul>
        <li>Request the order, invoice or delivery information associated with a purchase.</li>
        <li>Request correction of incorrect customer or delivery details where legally and operationally appropriate.</li>
        <li>Request deletion of guest records after statutory tax, invoice and warranty retention duties permit it.</li>
        <li>Submit warranty or privacy enquiries through the QC, general or legal-support contacts below.</li>
      </ul>

      <h2>8. Contact Information</h2>
      <p>
        <strong>Quality Control &amp; Warranty</strong><br />
        Email: <a href="mailto:qc@pcsdoha.net" className="text-action-red font-semibold hover:underline">qc@pcsdoha.net</a><br />
        <strong>General enquiries:</strong> <a href="mailto:info@pcsdoha.net" className="text-action-red font-semibold hover:underline">info@pcsdoha.net</a><br />
        Phone: <bdi dir="ltr">+974 4145 3868</bdi> or <bdi dir="ltr">+974 6691 9155</bdi><br />
        WhatsApp: <bdi dir="ltr">+974 6691 9155</bdi><br />
        Address: Office 201, 2nd Floor, Tower 1, Al Mirqab Mall, Al Mirqab Al Jadeed St, Doha, Qatar<br />
        Hours: Saturday–Thursday 10:00 AM–10:00 PM; Friday 2:30 PM–10:30 PM
      </p>
    </DynamicLegalPage>
  )
}
