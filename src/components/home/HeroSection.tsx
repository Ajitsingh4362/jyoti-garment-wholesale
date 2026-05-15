'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { FaWhatsapp } from 'react-icons/fa';
import { FiArrowRight } from 'react-icons/fi';

const slides = [
  {
    tag: 'New Collection 2025',
    title: 'Premium',
    titleAccent: 'Jackets',
    subtitle: 'Factory direct wholesale pricing. Minimum 1 dozen per style.',
    cta: 'View Jackets',
    ctaLink: '/shop?category=Jackets',
    bg: 'from-[#0e1530] via-[#1B2A6B] to-[#0e1530]',
    image: 'https://res.cloudinary.com/dsgougicp/image/upload/q_auto/f_auto/v1778866145/ChatGPT_Image_May_15_2026_10_57_25_PM_dm3umw.png?w=800&q=90',
  },
  {
    tag: 'Bulk Orders Welcome',
    title: 'Wholesale',
    titleAccent: 'Kurtas',
    subtitle: 'Premium ethnic wear at factory rates. Trusted by 500+ retailers.',
    cta: 'Shop Kurtas',
    ctaLink: '/shop?category=Kurtas',
    bg: 'from-[#1a0a0a] via-[#4a0d1a] to-[#1a0a0a]',
    image: 'https://res.cloudinary.com/dsgougicp/image/upload/q_auto/f_auto/v1778866128/ChatGPT_Image_May_15_2026_10_53_36_PM_qhngls.png?w=800&q=90',
  },
  {
    tag: 'Winter Collection',
    title: 'Warm &',
    titleAccent: 'Stylish',
    subtitle: 'Winter wear collection for men & kids. Best wholesale prices.',
    cta: 'Winter Collection',
    ctaLink: '/shop?category=Winter+Wear',
    bg: 'from-[#0a1020] via-[#1B2A6B] to-[#0a1020]',
    image: 'https://res.cloudinary.com/dsgougicp/image/upload/q_auto/f_auto/v1778865759/ChatGPT_Image_May_15_2026_10_51_14_PM_wte3d4.png?w=800&q=90',
  },
];

export default function HeroSection() {
  const [active, setActive] = useState(0);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    const t = setInterval(() => {
      setAnimating(true);
      setTimeout(() => {
        setActive((p) => (p + 1) % slides.length);
        setAnimating(false);
      }, 300);
    }, 5000);
    return () => clearInterval(t);
  }, []);

  const slide = slides[active];

  return (
    <section className={`relative min-h-[90vh] md:min-h-screen bg-gradient-to-br ${slide.bg} transition-all duration-1000 overflow-hidden`}>
      {/* Background image */}
      <div
        className="absolute inset-0 opacity-20 bg-cover bg-center transition-all duration-1000"
        style={{ backgroundImage: `url(${slide.image})` }}
      />

      {/* Overlay patterns */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full opacity-5">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="absolute border border-white/20 rounded-full"
              style={{ width: `${(i + 1) * 120}px`, height: `${(i + 1) * 120}px`, top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }} />
          ))}
        </div>
        {/* Diagonal lines */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)',
          backgroundSize: '20px 20px'
        }} />
      </div>

      {/* Red left accent */}
      <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-[#C8102E] via-[#C8102E] to-transparent" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-10 h-full min-h-[90vh] overflow-hidden flex items-center">
        <div className={`w-full max-w-2xl overflow-hidden transition-all duration-500 ${animating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
          {/* Tag */}
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-10 bg-[#C8102E]" />
            <span className="text-[#C8102E] text-xs font-bold tracking-[0.3em] uppercase bg-[#C8102E]/10 px-3 py-1">
              {slide.tag}
            </span>
          </div>

          {/* Heading */}
          <h1 className="font-display font-bold leading-tight mb-4">
            <span className="text-white block" style={{ fontSize: 'clamp(48px, 8vw, 88px)' }}>
              {slide.title}
            </span>
            <span className="text-[#C8102E] block" style={{ fontSize: 'clamp(48px, 8vw, 88px)' }}>
              {slide.titleAccent}
            </span>
          </h1>

          <p className="text-gray-300 text-lg mb-6 leading-relaxed max-w-lg">{slide.subtitle}</p>

          {/* MOQ badge */}
          <div className="inline-flex items-center gap-2 bg-[#D4AF37]/20 border border-[#D4AF37]/40 px-4 py-2 mb-8">
            <span className="text-[#D4AF37] text-xs font-bold tracking-widest">📦 MOQ: 1 DOZEN (12 PCS)</span>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href={slide.ctaLink}
              className="group inline-flex items-center gap-2 bg-[#C8102E] text-white px-8 py-4 font-bold tracking-wide text-sm uppercase hover:bg-white hover:text-[#C8102E] transition-all duration-300">
              {slide.cta}
              <FiArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <a href="https://wa.me/917870863410?text=Hello! I need wholesale catalog"
              target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] text-white px-8 py-4 font-bold tracking-wide text-sm uppercase hover:bg-[#1ea855] transition-all duration-300">
              <FaWhatsapp size={18} /> WhatsApp Order
            </a>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap justify-center sm:justify-start gap-4 sm:gap-8 mt-12 pt-8 border-t border-white/10">
            {[
              { num: '500+', label: 'Retail Partners' },
              { num: '50+', label: 'Product Styles' },
              { num: '15+', label: 'Years Experience' },
              { num: '1 Doz', label: 'Min. Order' },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-xl sm:text-2xl font-bold font-display text-white">{s.num}</p>
                <p className="text-xs text-gray-400 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {slides.map((_, i) => (
          <button key={i} onClick={() => setActive(i)}
            className={`transition-all duration-300 ${i === active ? 'w-8 h-2 bg-[#C8102E]' : 'w-2 h-2 bg-white/40 hover:bg-white/70'}`} />
        ))}
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 right-8 hidden md:flex flex-col items-center gap-2 text-white/30 z-10">
        <div className="w-px h-12 bg-gradient-to-b from-white/30 to-transparent animate-pulse" />
        <span className="text-xs tracking-widest rotate-90 mb-2">SCROLL</span>
      </div>
    </section>
  );
}
