"use client";
import { useState, useEffect } from "react";
import Image from "next/image";

const navItems = [
  { label: "الرئيسية", href: "#home" },
  { label: "خدماتنا", href: "#services" },
  { label: "أعمالنا", href: "#portfolio" },
  { label: "الأسعار", href: "#software" },
  { label: "المدونة", href: "#about" },
  { label: "من نحن", href: "#about" },
  { label: "تواصل معنا", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const sections = document.querySelectorAll("section[id]");
      let cur = "home";
      sections.forEach((s) => {
        if (window.scrollY >= s.offsetTop - 120) cur = s.id;
      });
      setActive(cur);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (e, href) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
      scrolled ? "bg-white shadow-sm py-3" : "bg-white py-4"
    }`}>
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">

        {/* Logo */}
        <a href="#home" onClick={(e) => go(e, "#home")} aria-label="BrandMe">
          <Image src="/images/logo.webp" alt="BrandMe" width={120} height={40} className="h-9 w-auto" priority />
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="القائمة">
          {navItems.map((item) => (
            <a
              key={item.href + item.label}
              href={item.href}
              onClick={(e) => go(e, item.href)}
              className={`px-3.5 py-2 text-sm font-semibold rounded-lg transition-all ${
                active === item.href.slice(1)
                  ? "text-[#6dc924]"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              {item.label}
              {active === item.href.slice(1) && (
                <span className="block h-0.5 bg-[#6dc924] rounded-full mt-0.5" />
              )}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <a href="#contact" onClick={(e) => go(e, "#contact")}
            className="bg-[#6dc924] text-white text-sm font-bold px-5 py-2.5 rounded-full hover:bg-[#58a71b] transition-colors shadow-md shadow-green-100">
            احصل على عرض مجاني
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className={`hamburger lg:hidden flex flex-col gap-1.5 p-2 text-gray-700 ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="القائمة"
        >
          <span className="hamburger-line" />
          <span className="hamburger-line" />
          <span className="hamburger-line" />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`lg:hidden bg-white border-t border-gray-100 overflow-hidden transition-all duration-300 ${
        menuOpen ? "max-h-screen" : "max-h-0"
      }`}>
        <nav className="max-w-6xl mx-auto px-6 py-4 flex flex-col gap-1">
          {navItems.map((item) => (
            <a key={item.href + item.label} href={item.href} onClick={(e) => go(e, item.href)}
              className="text-gray-700 font-semibold px-3 py-3 rounded-lg hover:bg-gray-50 transition-colors">
              {item.label}
            </a>
          ))}
          <a href="#contact" onClick={(e) => go(e, "#contact")}
            className="mt-2 text-center bg-[#6dc924] text-white px-6 py-3 rounded-full font-bold text-sm">
            احصل على عرض مجاني
          </a>
        </nav>
      </div>
    </header>
  );
}
