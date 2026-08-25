"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";

const softwareProjects = [
  {
    id: 1,
    type: "app",
    title: "تطبيق أوردرات (Ordart)",
    tech: ["تطبيق جوال", "تجارة إلكترونية"],
    desc: "تطبيق ذكي لتسهيل الطلبات وتقديم تجربة مستخدم سلسة وعصرية.",
    img: "/images/httpsplay.google.comstoreappsdetailsid=com.ordart.app.png",
    color: "from-blue-500 to-cyan-400",
    link: "https://play.google.com/store/apps/details?id=com.ordart.app"
  },
  {
    id: 2,
    type: "app",
    title: "تطبيق صيدلية سمارت",
    tech: ["تطبيق صحي", "صيدلية رقمية"],
    desc: "تطبيق متكامل لتوفير خدمات الصيدلية الذكية والأدوية بسرعة وأمان.",
    img: "/images/httpsplay.google.comstoreappsdetailsid=com.pharmacysmarts.app.png",
    color: "from-green-500 to-emerald-400",
    link: "https://play.google.com/store/apps/details?id=com.pharmacysmarts.app"
  },
  {
    id: 3,
    type: "web",
    title: "منصة إشراق الإعلانية",
    tech: ["تطوير ويب", "منصة إعلانية"],
    desc: "موقع إلكتروني احترافي لوكالة إشراق الإعلانية يعرض خدماتهم وأعمالهم بقوة.",
    img: "/images/httpsishraq-adv.com.png",
    color: "from-orange-500 to-red-500",
    link: "https://ishraq-adv.com/"
  },
  {
    id: 4,
    type: "web",
    title: "موقع جنة (Ganna1)",
    tech: ["متجر إلكتروني", "ويب"],
    desc: "واجهة متجر إلكتروني حديثة توفر تجربة تسوق ممتازة للعملاء.",
    img: "/images/httpsganna1.com.png",
    color: "from-pink-500 to-rose-400",
    link: "https://ganna1.com/"
  },
  {
    id: 5,
    type: "web",
    title: "منصة ذاكرلي أونلاين",
    tech: ["منصة تعليمية", "ويب"],
    desc: "منصة تعليمية متكاملة للتعلم عن بعد توفر حلولاً دراسية للطلاب.",
    img: "/images/httpszakrly.online.png",
    color: "from-purple-500 to-indigo-500",
    link: "https://zakrly.online/"
  },
  {
    id: 6,
    type: "web",
    title: "موقع Smart Pharmacy",
    tech: ["منصة طبية", "ويب"],
    desc: "الواجهة الرقمية لمنصة الصيدلية الذكية عبر الويب لتصفح وشراء المنتجات.",
    img: "/images/httpssmartpharmacy.app.png",
    color: "from-teal-400 to-emerald-500",
    link: "https://smartpharmacy.app"
  }
];

export default function SoftwareSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.1 }
    );
    sectionRef.current?.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="software" className="py-24 bg-[#111111] relative overflow-hidden" ref={sectionRef}>
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#6dc924]/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[150px]" />
      </div>

      <div className="container mx-auto px-5 relative z-10">
        <div className="text-center mb-16 reveal">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <div className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4 backdrop-blur-sm inline-block">
              <Image
                src="/images/logo.webp"
                alt="BrandMe"
                width={180}
                height={60}
                className="h-14 w-auto object-contain"
              />
            </div>
          </div>
          <span className="inline-flex items-center gap-2 bg-white/10 text-white text-sm font-bold px-5 py-2 rounded-full mb-4 border border-white/10 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-[#6dc924] animate-pulse"></span>
            قسم البرمجيات
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
            حلول برمجية <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6dc924] to-emerald-400">مبتكرة</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            استعرض أحدث المواقع والتطبيقات التي قمنا بتطويرها بأحدث التقنيات البرمجية لتلبية احتياجات السوق الرقمي وتحقيق نمو حقيقي.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {softwareProjects.map((project, index) => (
            <a 
              key={project.id}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="reveal group relative bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:bg-white/10 transition-all duration-500 flex flex-col h-full cursor-pointer block"
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Image Container */}
              <div className="relative h-64 w-full overflow-hidden p-6 pb-0 flex justify-center items-end">
                <div className={`absolute inset-0 bg-gradient-to-b ${project.color} opacity-20 group-hover:opacity-30 transition-opacity duration-500`} />
                <div className="relative w-full h-full rounded-t-xl overflow-hidden transform group-hover:translate-y-[-10px] transition-transform duration-500 shadow-2xl">
                  <Image
                    src={project.img}
                    alt={project.title}
                    fill
                    className="object-cover object-top"
                  />
                </div>
              </div>

              {/* Content */}
              <div className="p-8 flex-1 flex flex-col">
                <div className="flex gap-2 mb-4 flex-wrap">
                  {project.tech.map((t, i) => (
                    <span key={i} className="text-xs font-bold text-gray-300 bg-white/5 px-3 py-1 rounded-full border border-white/10">
                      {t}
                    </span>
                  ))}
                </div>
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-[#6dc924] transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-1">
                  {project.desc}
                </p>
                <div className="flex items-center justify-between w-full text-white font-bold group/btn">
                  <span>زيارة المشروع</span>
                  <span className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover/btn:bg-[#6dc924] transition-colors">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5 -scale-x-100">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
