import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ShoppingCart } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface Product {
  slug: string;
  nameEn: string;
  nameAr: string;
  descriptionEn: string;
  descriptionAr: string;
  price: number;
  currency: string;
  image: string;
  featured: boolean;
}

// المنتجات والأسعار مباشرة (تظهر فوراً بدون backend)
const PRODUCTS: Product[] = [
  {
    slug: "reception-robot",
    nameEn: "Reception Robot",
    nameAr: "روبوت الاستقبال",
    descriptionEn: "AI-powered humanoid receptionist with natural language processing, facial recognition, and multi-language support. Perfect for hotels, government offices, and corporate headquarters.",
    descriptionAr: "روبوت استقبال بشري مدعوم بالذكاء الاصطناعي مع معالجة اللغة الطبيعية والتعرف على الوجوه ودعم متعدد اللغات. مثالي للفنادق والمكاتب الحكومية والمقرات الرئيسية.",
    price: 75000,
    currency: "SAR",
    image: "/images/product-reception.jpg",
    featured: true,
  },
  {
    slug: "security-patrol-robot",
    nameEn: "Security Patrol Robot",
    nameAr: "روبوت الدورية الأمنية",
    descriptionEn: "Autonomous 24/7 security patrol with real-time threat detection, thermal imaging, and instant alert systems. Ideal for airports, industrial facilities, and critical infrastructure.",
    descriptionAr: "دورية أمنية مستقلة على مدار 24/7 مع كشف التهديدات في الوقت الفعلي والتصوير الحراري وأنظمة الإنذار الفورية. مثالي للمطارات والمنشآت الصناعية والبنية التحتية الحيوية.",
    price: 95000,
    currency: "SAR",
    image: "/images/product-security.jpg",
    featured: true,
  },
  {
    slug: "warehouse-robot",
    nameEn: "Warehouse Robot",
    nameAr: "روبوت المستودع",
    descriptionEn: "Autonomous mobile robot for inventory management, order fulfillment, and logistics optimization. Integrates seamlessly with existing warehouse management systems.",
    descriptionAr: "روبوت جوّال مستقل لإدارة المخزون وإتمام الطلبات وتحسين اللوجستيات. يتكامل بسلاسة مع أنظمة إدارة المستودعات الموجودة.",
    price: 45000,
    currency: "SAR",
    image: "/images/product-warehouse.jpg",
    featured: true,
  },
  {
    slug: "medical-assistant-robot",
    nameEn: "Medical Assistant Robot",
    nameAr: "روبوت المساعد الطبي",
    descriptionEn: "Specialized healthcare robot for patient transport, medication delivery, specimen handling, and remote consultation support. Designed to meet strict medical hygiene standards.",
    descriptionAr: "روبوت صحي متخصص لنقل المرضى وتوصيل الأدوية ومعالجة العينات ودعم الاستشارة عن بُعد. مصمم ليتوافق مع معايير النظافة الطبية الصارمة.",
    price: 85000,
    currency: "SAR",
    image: "/images/case-hospital.jpg",
    featured: true,
  },
  {
    slug: "government-service-robot",
    nameEn: "Government Service Robot",
    nameAr: "روبوت خدمة الحكومة",
    descriptionEn: "Purpose-built for government offices and public service centers. Handles citizen inquiries, document processing, appointment scheduling, and service navigation with full Arabic and English support.",
    descriptionAr: "مصمم خصيصاً للمكاتب الحكومية ومراكز الخدمة العامة. يتعامل مع استفسارات المواطنين ومعالجة المستندات وجدولة المواعيد والتنقل في الخدمة.",
    price: 68000,
    currency: "SAR",
    image: "/images/industry-government.jpg",
    featured: false,
  },
  {
    slug: "custom-industrial-robot",
    nameEn: "Custom Industrial Robot",
    nameAr: "روبوت صناعي مخصص",
    descriptionEn: "Fully customized robotic solutions designed and built to your exact specifications. From hazardous environment exploration to precision manufacturing tasks — if you can imagine it, we can build it.",
    descriptionAr: "حلول روبوتية مخصصة بالكامل مصممة ومبنية حسب مواصفاتك الدقيقة. من استكشاف البيئات الخطرة إلى مهام التصنيع الدقيقة — إذا استطعت تخيلها، يمكننا بناؤها.",
    price: 150000,
    currency: "SAR",
    image: "/images/solution-industrial.jpg",
    featured: false,
  },
];

export default function Pricing() {
  const { lang, isRTL } = useLanguage();
  const [showForm, setShowForm] = useState<string | null>(null);
  const [buyingSlug, setBuyingSlug] = useState<string | null>(null);

  const handleBuy = (e: React.FormEvent<HTMLFormElement>, product: Product) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = form.get("name") as string;
    const email = form.get("email") as string;
    const phone = form.get("phone") as string;
    const company = form.get("company") as string;

    // لعرض فوري — نرسل بيانات الطلب
    setBuyingSlug(product.slug);

    // في النسخة الكاملة (fullstack) سيتم الاتصال بـ Stripe
    // حالياً نعرض تأكيد الطلب
    setTimeout(() => {
      setBuyingSlug(null);
      setShowForm(null);
      // حفظ في localStorage لتتبع الطلب
      const orders = JSON.parse(localStorage.getItem("orders") || "[]");
      orders.push({
        product: product.slug,
        name,
        email,
        phone,
        company,
        price: product.price,
        currency: product.currency,
        date: new Date().toISOString(),
      });
      localStorage.setItem("orders", JSON.stringify(orders));
      alert(
        lang === "en"
          ? `Thank you ${name}! Your order for ${product.nameEn} has been received. Our team will contact you within 24 hours at ${email} to complete the payment and arrange delivery.`
          : `شكراً ${name}! تم استلام طلبك لـ ${product.nameAr}. سيتواصل فريقنا معك خلال 24 ساعة على ${email} لإتمام الدفع وترتيب التوصيل.`
      );
    }, 1500);
  };

  return (
    <div className="pt-[72px] max-md:pt-16">
      {/* Hero */}
      <section className="relative py-32 max-md:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[rgba(14,175,255,0.03)]" />
        <div className="container-lg relative z-[1] text-center">
          <span className="text-caption text-[#0eafff] block mb-4">// {lang === "en" ? "PRICING" : "الأسعار"}</span>
          <h1 className={`text-[80px] max-lg:text-[56px] max-md:text-[42px] font-bold uppercase tracking-[0.03em] text-white mb-6 ${isRTL ? "leading-[1.15]" : ""}`}>
            {lang === "en" ? (
              <>PRODUCT<br />PRICING</>
            ) : (
              <>أسعار<br />المنتجات</>
            )}
          </h1>
          <p className={`text-lg text-[#b4bcd0] max-w-[640px] mx-auto leading-relaxed ${isRTL ? "leading-[1.8]" : ""}`}>
            {lang === "en"
              ? "Transparent pricing for our robotic solutions. All prices in SAR (Saudi Riyal). Contact us for enterprise bulk pricing."
              : "أسعار شفافة لحلولنا الروبوتية. جميع الأسعار بالريال السعودي. تواصل معنا للحصول على أسعار الجملة للمؤسسات."}
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="section-padding-lg border-t border-[rgba(255,255,255,0.1)]">
        <div className="container-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PRODUCTS.map((product) => (
              <div
                key={product.slug}
                className="border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.02)] overflow-hidden group hover:border-[rgba(255,255,255,0.2)] hover:-translate-y-1 transition-all duration-400 flex flex-col"
              >
                <div className="aspect-[16/10] overflow-hidden relative">
                  <img
                    src={product.image}
                    alt={lang === "en" ? product.nameEn : product.nameAr}
                    className="w-full h-full object-cover transition-transform duration-400 group-hover:scale-105"
                  />
                  <div className={`absolute top-4 ${isRTL ? "left-4" : "right-4"} bg-[#0eafff] text-[#171717] text-sm font-bold uppercase tracking-wider px-4 py-2`}>
                    {product.price.toLocaleString()} {product.currency}
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-2xl font-semibold text-white mb-2">
                    {lang === "en" ? product.nameEn : product.nameAr}
                  </h3>
                  <p className={`text-sm text-[#b4bcd0] leading-relaxed mb-6 flex-1 ${isRTL ? "leading-[1.8]" : ""}`}>
                    {lang === "en" ? product.descriptionEn : product.descriptionAr}
                  </p>

                  {/* Checkout Form */}
                  {showForm === product.slug ? (
                    <form onSubmit={(e) => handleBuy(e, product)} className="space-y-3 border-t border-[rgba(255,255,255,0.1)] pt-4">
                      <p className="text-sm text-[#0eafff] font-medium mb-2">
                        {lang === "en" ? "Complete your order" : "أكمل طلبك"}
                      </p>
                      <input
                        name="name"
                        required
                        placeholder={lang === "en" ? "Full Name *" : "الاسم الكامل *"}
                        className="w-full px-4 py-3 bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.2)] text-white text-sm placeholder:text-[rgba(255,255,255,0.4)] focus:border-[#0eafff] outline-none"
                      />
                      <input
                        name="email"
                        type="email"
                        required
                        placeholder={lang === "en" ? "Email Address *" : "البريد الإلكتروني *"}
                        className="w-full px-4 py-3 bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.2)] text-white text-sm placeholder:text-[rgba(255,255,255,0.4)] focus:border-[#0eafff] outline-none"
                      />
                      <input
                        name="phone"
                        placeholder={lang === "en" ? "Phone Number" : "رقم الهاتف"}
                        className="w-full px-4 py-3 bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.2)] text-white text-sm placeholder:text-[rgba(255,255,255,0.4)] focus:border-[#0eafff] outline-none"
                      />
                      <input
                        name="company"
                        placeholder={lang === "en" ? "Company Name" : "اسم الشركة"}
                        className="w-full px-4 py-3 bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.2)] text-white text-sm placeholder:text-[rgba(255,255,255,0.4)] focus:border-[#0eafff] outline-none"
                      />
                      <div className="flex gap-2">
                        <button
                          type="submit"
                          disabled={buyingSlug === product.slug}
                          className="flex-1 px-6 py-3 bg-[#0eafff] text-[#171717] text-sm font-semibold uppercase tracking-[0.06em] transition-all duration-300 hover:bg-transparent hover:text-[#0eafff] border border-[#0eafff] disabled:opacity-50 flex items-center justify-center gap-2"
                        >
                          {buyingSlug === product.slug ? (
                            <>
                              <span className="w-4 h-4 border-2 border-[#171717] border-t-transparent rounded-full animate-spin" />
                              {lang === "en" ? "Processing..." : "جاري المعالجة..."}
                            </>
                          ) : (
                            <>
                              <ShoppingCart size={16} />
                              {lang === "en" ? "Submit Order" : "تأكيد الطلب"}
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => setShowForm(null)}
                          className="px-4 py-3 border border-[rgba(255,255,255,0.2)] text-[#b4bcd0] text-sm hover:border-[#0eafff] hover:text-[#0eafff] transition-all"
                        >
                          {lang === "en" ? "Cancel" : "إلغاء"}
                        </button>
                      </div>
                    </form>
                  ) : (
                    <button
                      onClick={() => setShowForm(product.slug)}
                      className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-[#0eafff] text-[#171717] text-sm font-semibold uppercase tracking-[0.06em] transition-all duration-300 hover:bg-transparent hover:text-[#0eafff] border border-[#0eafff]"
                    >
                      <ShoppingCart size={16} />
                      {lang === "en" ? `Order Now - ${product.price.toLocaleString()} ${product.currency}` : `اطلب الآن - ${product.price.toLocaleString()} ${product.currency}`}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enterprise CTA */}
      <section className="section-padding-lg border-t border-[rgba(255,255,255,0.1)]">
        <div className="container-md text-center">
          <h2 className={`text-[40px] max-md:text-[28px] font-semibold uppercase tracking-[0.02em] leading-[1.1] text-white mb-6 ${isRTL ? "leading-[1.2]" : ""}`}>
            {lang === "en" ? "NEED ENTERPRISE PRICING?" : "هل تحتاج أسعار مؤسسات؟"}
          </h2>
          <p className={`text-lg text-[#b4bcd0] max-w-[600px] mx-auto mb-8 ${isRTL ? "leading-[1.8]" : ""}`}>
            {lang === "en"
              ? "We offer volume discounts, leasing options, and custom pricing for large deployments. Contact our sales team for a tailored quote."
              : "نقدم خصومات على الحجم وخيارات التأجير وأسعار مخصصة للنشرات الكبيرة. تواصل مع فريق المبيعات للحصول على عرض سعر مخصص."}
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#0eafff] text-[#171717] text-sm font-semibold uppercase tracking-[0.06em] transition-all duration-300 hover:bg-transparent hover:text-[#0eafff] border border-[#0eafff]"
          >
            {lang === "en" ? "CONTACT SALES" : "تواصل مع المبيعات"}
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
