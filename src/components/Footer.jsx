"use client";
import Image from "next/image";

export default function Footer() {
  const year = new Date().getFullYear();
  const go = (e, href) => { e.preventDefault(); document.querySelector(href)?.scrollIntoView({ behavior: "smooth" }); };

  const socials = [
    { label: "إنستغرام", href: "#", icon: (<><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></>) },
    { label: "تويتر", href: "#", icon: (<path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/>) },
    { label: "لينكدإن", href: "#", icon: (<><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></>) },
    { label: "فيسبوك", href: "#", icon: (<path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>) },
  ];

  return (
    <footer className="bg-white border-t border-gray-200" role="contentinfo">

      <div className="max-w-6xl mx-auto px-6 pt-16 pb-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-10">

          <div className="lg:col-span-4">
            <a href="#home" onClick={(e) => go(e, "#home")} aria-label="BrandMe" className="inline-block mb-6">
              <Image src="/images/logo.webp" alt="BrandMe" width={120} height={40} className="h-9 w-auto" />
            </a>
            <p className="text-sm leading-relaxed mb-8 text-gray-500 max-w-sm">
              نساعد الشركات على بناء هوية رقمية قوية واستراتيجيات تسويقية ذكية تحقق نمواً حقيقياً وقابلاً للقياس.
            </p>

            <div className="flex gap-2 mb-10">
              {socials.map((s, i) => (
                <a key={i} href={s.href} aria-label={s.label} rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-[#f0fce8] hover:border-[#c8e6a0] hover:text-[#6dc924] transition-all duration-300">
                  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    {s.icon}
                  </svg>
                </a>
              ))}
            </div>
            
            <div className="space-y-4">
              <a href="https://wa.me/201002052205" className="flex items-center gap-3 text-sm text-gray-600 hover:text-[#6dc924] transition-colors group" dir="ltr">
                <span className="w-8 h-8 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center group-hover:bg-[#f0fce8] group-hover:border-[#c8e6a0] transition-colors" aria-hidden="true">
                  <svg className="w-4 h-4 text-[#6dc924]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.025.507 3.934 1.397 5.61L0 24l6.545-1.38A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.006-1.369l-.36-.213-3.71.974.99-3.614-.234-.372A9.818 9.818 0 1112 21.818z"/>
                  </svg>
                </span>
                <span className="font-medium">+20 100 205 2205</span>
              </a>
              <a href="mailto:hello@brandme.com" className="flex items-center gap-3 text-sm text-gray-600 hover:text-[#6dc924] transition-colors group" dir="ltr">
                <span className="w-8 h-8 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center group-hover:bg-[#f0fce8] group-hover:border-[#c8e6a0] transition-colors" aria-hidden="true">
                  <svg className="w-4 h-4 text-[#6dc924]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                  </svg>
                </span>
                <span className="font-medium">hello@brandme.com</span>
              </a>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <span className="w-8 h-8 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center" aria-hidden="true">
                  <svg className="w-4 h-4 text-[#6dc924]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
                  </svg>
                </span>
                <span className="font-medium">القاهرة، مصر | الرياض، السعودية</span>
              </div>
            </div>
          </div>

          <nav className="lg:col-span-2" aria-label="خدماتنا">
            <h3 className="text-gray-900 font-black text-sm mb-6 uppercase tracking-wider">خدماتنا</h3>
            <ul className="space-y-4">
              {["التسويق الرقمي","تصميم المواقع","تطوير البرمجيات","تطبيقات الجوال","تحليل البيانات","الهوية البصرية"].map((item) => (
                <li key={item}>
                  <a href="#services" onClick={(e) => go(e, "#services")}
                    className="text-sm font-medium text-gray-500 hover:text-[#6dc924] transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="lg:col-span-2" aria-label="روابط سريعة">
            <h3 className="text-gray-900 font-black text-sm mb-6 uppercase tracking-wider">الشركة</h3>
            <ul className="space-y-4">
              {[{l:"من نحن",h:"#about"},{l:"أعمالنا",h:"#portfolio"},{l:"المدونة",h:"#about"},{l:"الأسعار",h:"#software"},{l:"تواصل معنا",h:"#contact"}].map((item) => (
                <li key={item.l}>
                  <a href={item.h} onClick={(e) => go(e, item.h)} className="text-sm font-medium text-gray-500 hover:text-[#6dc924] transition-colors">
                    {item.l}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <h3 className="text-gray-900 font-black text-sm mb-4 uppercase tracking-wider">النشرة البريدية</h3>
            <p className="text-sm text-gray-500 mb-6 leading-relaxed">
              اشترك للحصول على أحدث نصائح التسويق الرقمي وأخبار القطاع مباشرة في بريدك.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="flex gap-2 mb-10">
              <label htmlFor="footer-email" className="sr-only">البريد الإلكتروني</label>
              <input id="footer-email" type="email" placeholder="بريدك الإلكتروني" dir="ltr" autoComplete="email"
                className="flex-1 bg-white border border-gray-200 text-gray-900 placeholder-gray-400 text-sm px-5 py-3 rounded-full focus:outline-none focus:border-[#6dc924] focus:ring-2 focus:ring-green-100 transition-all shadow-sm" />
              <button type="submit" className="bg-[#6dc924] text-white px-6 py-3 rounded-full text-sm font-bold hover:bg-[#58a71b] transition-colors flex-shrink-0 shadow-md shadow-green-100">
                اشتراك
              </button>
            </form>

            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: "🔒", label: "بيانات آمنة 100%" },
                { icon: "⭐", label: "98% رضا العملاء" },
                { icon: "🌍", label: "12 دولة حول العالم" },
                { icon: "🚀", label: "300+ مشروع ناجح" },
              ].map((b, i) => (
                <div key={i} className="flex items-center gap-2 bg-gray-50 border border-gray-100 rounded-xl px-4 py-2.5">
                  <span className="text-lg" aria-hidden="true">{b.icon}</span>
                  <span className="text-xs text-gray-600 font-bold">{b.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 border-t border-gray-200 py-6">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm font-medium text-gray-500">
          <p>© {year} BrandMe Agency. جميع الحقوق محفوظة.</p>
          <nav className="flex gap-6" aria-label="روابط القانونية">
            <a href="#" className="hover:text-gray-900 transition-colors">سياسة الخصوصية</a>
            <a href="#" className="hover:text-gray-900 transition-colors">شروط الاستخدام</a>
            <a href="#" className="hover:text-gray-900 transition-colors">ملفات تعريف الارتباط</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
