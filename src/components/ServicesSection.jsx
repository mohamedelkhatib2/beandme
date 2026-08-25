"use client";
import { useEffect, useRef } from "react";

const services = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-6 h-6">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
      </svg>
    ),
    tag: "التسويق",
    title: "التسويق الرقمي",
    desc: "استراتيجيات مدروسة وبيانات دقيقة لتوسيع وصولك وتحقيق نمو حقيقي وقابل للقياس.",
    items: ["إدارة السوشيال ميديا", "إعلانات مدفوعة (PPC)", "تحسين محركات البحث", "تحليل وتقارير"],
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-6 h-6">
        <rect x="3" y="3" width="18" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
      </svg>
    ),
    tag: "الأكثر طلباً",
    title: "تصميم المواقع",
    desc: "مواقع ويب احترافية فائقة السرعة، مُحسَّنة لمحركات البحث ومتوافقة مع جميع الشاشات.",
    items: ["تصميم UI/UX متقدم", "تطوير Next.js / React", "أداء Core Web Vitals", "SEO من الجذر"],
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-6 h-6">
        <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
      </svg>
    ),
    tag: "البرمجيات",
    title: "تطوير البرمجيات",
    desc: "حلول برمجية مخصصة تناسب احتياجات عملك بالضبط — من أنظمة إدارة حتى منصات متكاملة.",
    items: ["تطوير API", "أنظمة ERP/CRM", "تكامل الأنظمة", "أتمتة العمليات"],
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-6 h-6">
        <rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>
      </svg>
    ),
    tag: "تطبيقات",
    title: "تطبيقات الجوال",
    desc: "تطبيقات iOS وAndroid بتجربة مستخدم مبهرة وأداء استثنائي يضع علامتك في جيوب عملائك.",
    items: ["React Native", "Flutter", "واجهات مستخدم", "إشعارات فورية"],
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-6 h-6">
        <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>
      </svg>
    ),
    tag: "البيانات",
    title: "تحليل البيانات",
    desc: "نحوّل بياناتك الخام إلى رؤى ذكية تمكّنك من اتخاذ قرارات أسرع وأكثر دقة.",
    items: ["لوحات بيانات تفاعلية", "تقارير مخصصة", "ذكاء اصطناعي", "تنبؤات وتوقعات"],
  },
];

export default function ServicesSection() {
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.1 }
    );
    ref.current?.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const go = () => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="services" className="py-24 bg-white border-b border-gray-100" aria-labelledby="services-heading" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16 reveal">
          <span className="section-tag mb-4">خدماتنا</span>
          <h2 id="services-heading" className="text-4xl md:text-5xl font-black text-gray-900 mt-4 mb-4 leading-tight">
            حلول متكاملة لنمو أعمالك
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto leading-relaxed">
            نجمع الإبداع والتقنية في باقة واحدة متكاملة لمساعدتك على الوصول لجمهورك وتحقيق أهدافك.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc, i) => (
            <article
              key={i}
              className="reveal group bg-white rounded-2xl p-7 border border-gray-100 hover:border-[#6dc924]/50 hover:shadow-xl hover:shadow-[#6dc924]/5 transition-all duration-300 cursor-pointer"
              style={{ transitionDelay: `${i * 60}ms` }}
              onClick={go}
            >
              <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold mb-5 bg-gray-50 text-gray-600 border border-gray-100 group-hover:bg-[#f0fce8] group-hover:text-[#3d8a10] group-hover:border-[#c8e6a0] transition-colors">
                {svc.tag}
              </div>

              <div className="w-12 h-12 bg-gray-50 text-gray-600 rounded-xl flex items-center justify-center mb-5 border border-gray-100 group-hover:bg-[#f0fce8] group-hover:text-[#3d8a10] group-hover:border-[#c8e6a0] transition-colors">
                {svc.icon}
              </div>

              <h3 className="text-xl font-black text-gray-900 mb-3 group-hover:text-[#6dc924] transition-colors">
                {svc.title}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-6">
                {svc.desc}
              </p>

              <ul className="space-y-2 mb-7">
                {svc.items.map((item, j) => (
                  <li key={j} className="flex items-center gap-2 text-sm text-gray-600">
                    <span className="text-[#6dc924] font-bold">✓</span>
                    {item}
                  </li>
                ))}
              </ul>

              <button className="flex items-center gap-1.5 text-sm font-bold text-gray-900 group-hover:text-[#6dc924] transition-colors">
                اطلب الخدمة
                <svg className="w-4 h-4 -scale-x-100 transition-transform group-hover:-translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                </svg>
              </button>
            </article>
          ))}

          {/* CTA Card */}
          <article
            className="reveal bg-[#f8fafc] border border-gray-100 rounded-2xl p-7 flex flex-col justify-between cursor-pointer hover:border-[#6dc924]/50 hover:shadow-xl hover:shadow-[#6dc924]/5 transition-all duration-300"
            style={{ transitionDelay: `${services.length * 60}ms` }}
            onClick={go}
          >
            <div>
              <div className="w-12 h-12 bg-[#6dc924]/10 rounded-xl flex items-center justify-center mb-5" aria-hidden="true">
                <svg className="w-6 h-6 text-[#6dc924]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/>
                </svg>
              </div>
              <h3 className="text-xl font-black text-gray-900 mb-3">هل تحتاج حلاً مخصصاً؟</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-8">
                تحدّث معنا مجاناً وسنساعدك في تحديد الحل الأمثل لنمو مشروعك.
              </p>
            </div>
            <div className="flex items-center gap-2 bg-[#6dc924] text-white px-5 py-2.5 rounded-full font-bold text-sm w-fit hover:bg-[#58a71b] transition-colors">
              تواصل الآن
              <svg className="w-4 h-4 -scale-x-100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
              </svg>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
