import { Link } from "react-router-dom";
import { CheckCircle, ArrowRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function OrderSuccess() {
  const { lang, isRTL } = useLanguage();

  return (
    <div className="pt-[72px] max-md:pt-16 min-h-screen flex items-center justify-center">
      <div className="container-md text-center py-20">
        <div className="w-20 h-20 mx-auto mb-8 rounded-full bg-[rgba(74,222,128,0.1)] flex items-center justify-center">
          <CheckCircle size={48} className="text-green-400" />
        </div>
        <h1 className={`text-[56px] max-md:text-[34px] font-bold uppercase tracking-[0.03em] leading-[1.05] text-white mb-6 ${isRTL ? "leading-[1.15]" : ""}`}>
          {lang === "en" ? "PAYMENT SUCCESSFUL" : "تم الدفع بنجاح"}
        </h1>
        <p className={`text-lg text-[#b4bcd0] max-w-[560px] mx-auto mb-4 ${isRTL ? "leading-[1.8]" : ""}`}>
          {lang === "en"
            ? "Thank you for your purchase! Your order has been confirmed. Our team will contact you within 24 hours to arrange delivery and installation."
            : "شكراً لشرائك! تم تأكيد طلبك. سيتواصل فريقنا معك خلال 24 ساعة لترتيب التوصيل والتركيب."}
        </p>
        <p className="text-sm text-[#0eafff] mb-10">
          {lang === "en"
            ? "A confirmation email has been sent to your inbox."
            : "تم إرسال بريد تأكيد إلى صندوق الوارد الخاص بك."}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/pricing"
            className="px-8 py-4 border border-[#0eafff] text-[#0eafff] text-sm font-semibold uppercase tracking-[0.06em] transition-all duration-300 hover:bg-[#0eafff] hover:text-[#171717]"
          >
            {lang === "en" ? "BACK TO PRICING" : "العودة إلى الأسعار"}
          </Link>
          <Link
            to="/"
            className={`inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.04em] text-white hover:text-[#0eafff] transition-colors duration-300 group ${isRTL ? "flex-row-reverse" : ""}`}
          >
            {lang === "en" ? "BACK TO HOME" : "العودة إلى الرئيسية"}
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
          </Link>
        </div>
      </div>
    </div>
  );
}
