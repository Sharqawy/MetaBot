import { getDb } from "../api/queries/connection";
import { products } from "./schema";

async function seed() {
  const db = getDb();

  const existing = await db.select().from(products);
  if (existing.length > 0) {
    console.log("Products already seeded, skipping...");
    return;
  }

  await db.insert(products).values([
    {
      nameEn: "Reception Robot",
      nameAr: "روبوت الاستقبال",
      slug: "reception-robot",
      descriptionEn: "AI-powered humanoid receptionist with natural language processing, facial recognition, and multi-language support. Perfect for hotels, government offices, and corporate headquarters.",
      descriptionAr: "روبوت استقبال بشري مدعوم بالذكاء الاصطناعي مع معالجة اللغة الطبيعية والتعرف على الوجوه ودعم متعدد اللغات. مثالي للفنادق والمكاتب الحكومية والمقرات الرئيسية.",
      price: "75000.00",
      currency: "SAR",
      image: "/images/product-reception.jpg",
      category: "service",
      featured: true,
    },
    {
      nameEn: "Security Patrol Robot",
      nameAr: "روبوت الدورية الأمنية",
      slug: "security-patrol-robot",
      descriptionEn: "Autonomous 24/7 security patrol with real-time threat detection, thermal imaging, and instant alert systems. Ideal for airports, industrial facilities, and critical infrastructure.",
      descriptionAr: "دورية أمنية مستقلة على مدار 24/7 مع كشف التهديدات في الوقت الفعلي والتصوير الحراري وأنظمة الإنذار الفورية. مثالي للمطارات والمنشآت الصناعية والبنية التحتية الحيوية.",
      price: "95000.00",
      currency: "SAR",
      image: "/images/product-security.jpg",
      category: "security",
      featured: true,
    },
    {
      nameEn: "Warehouse Robot",
      nameAr: "روبوت المستودع",
      slug: "warehouse-robot",
      descriptionEn: "Autonomous mobile robot for inventory management, order fulfillment, and logistics optimization. Integrates seamlessly with existing warehouse management systems.",
      descriptionAr: "روبوت جوّال مستقل لإدارة المخزون وإتمام الطلبات وتحسين اللوجستيات. يتكامل بسلاسة مع أنظمة إدارة المستودعات الموجودة.",
      price: "45000.00",
      currency: "SAR",
      image: "/images/product-warehouse.jpg",
      category: "logistics",
      featured: true,
    },
    {
      nameEn: "Medical Assistant Robot",
      nameAr: "روبوت المساعد الطبي",
      slug: "medical-assistant-robot",
      descriptionEn: "Specialized healthcare robot for patient transport, medication delivery, specimen handling, and remote consultation support. Designed to meet strict medical hygiene standards.",
      descriptionAr: "روبوت صحي متخصص لنقل المرضى وتوصيل الأدوية ومعالجة العينات ودعم الاستشارة عن بُعد. مصمم ليتوافق مع معايير النظافة الطبية الصارمة.",
      price: "85000.00",
      currency: "SAR",
      image: "/images/case-hospital.jpg",
      category: "healthcare",
      featured: true,
    },
    {
      nameEn: "Government Service Robot",
      nameAr: "روبوت خدمة الحكومة",
      slug: "government-service-robot",
      descriptionEn: "Purpose-built for government offices and public service centers. Handles citizen inquiries, document processing, appointment scheduling, and service navigation with full Arabic and English support.",
      descriptionAr: "مصمم خصيصاً للمكاتب الحكومية ومراكز الخدمة العامة. يتعامل مع استفسارات المواطنين ومعالجة المستندات وجدولة المواعيد والتنقل في الخدمة بدعم كامل للعربية والإنجليزية.",
      price: "68000.00",
      currency: "SAR",
      image: "/images/industry-government.jpg",
      category: "government",
      featured: false,
    },
    {
      nameEn: "Custom Industrial Robot",
      nameAr: "روبوت صناعي مخصص",
      slug: "custom-industrial-robot",
      descriptionEn: "Fully customized robotic solutions designed and built to your exact specifications. From hazardous environment exploration to precision manufacturing tasks — if you can imagine it, we can build it.",
      descriptionAr: "حلول روبوتية مخصصة بالكامل مصممة ومبنية حسب مواصفاتك الدقيقة. من استكشاف البيئات الخطرة إلى مهام التصنيع الدقيقة — إذا استطعت تخيلها، يمكننا بناؤها.",
      price: "150000.00",
      currency: "SAR",
      image: "/images/solution-industrial.jpg",
      category: "industrial",
      featured: false,
    },
  ]);

  console.log("Seeded 6 products successfully!");
}

seed().catch(console.error);
