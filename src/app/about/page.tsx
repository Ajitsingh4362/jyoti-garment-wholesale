import StoreLayout from '@/components/layout/StoreLayout';
import { FaWhatsapp } from 'react-icons/fa';
import { FiPhone } from 'react-icons/fi';

export default function AboutPage() {
  return (
    <StoreLayout>
      <div className="bg-gradient-to-br from-[#0e1530] to-[#1B2A6B] text-white py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)', backgroundSize: '20px 20px' }} />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <p className="text-[#C8102E] text-xs font-bold tracking-[0.3em] uppercase mb-3">Factory Direct</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold mb-4">About JYOTI GARMENTS</h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">Premium wholesale clothing manufacturer — Ludhiana, Punjab.</p>
        </div>
      </div>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-[#C8102E] text-xs font-bold tracking-[0.3em] uppercase mb-3">Our Story</p>
          <h2 className="font-display text-3xl font-bold text-[#1B2A6B] mb-5">15+ Years of Manufacturing Excellence</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            JYOTI GARMENTS was established in Ludhiana — India's premier textile hub — with a single mission: to provide retailers across India with premium quality garments at factory direct prices.
          </p>
          <p className="text-gray-600 leading-relaxed mb-4">
            Our state-of-the-art manufacturing facility handles everything from fabric sourcing to finished garments. We produce jackets, kurtas, shirts, jeans, and kids wear.
          </p>
          <p className="text-gray-600 leading-relaxed">
            500+ retailers across India trust JYOTI GARMENTS as their primary clothing supplier. We offer flexible MOQ starting from just 1 dozen (12 pieces) per style.
          </p>
          <div className="mt-8 flex gap-4 flex-wrap">
            <a href="https://wa.me/917870863410" target="_blank" rel="noopener noreferrer"
              className="btn-primary flex items-center gap-2 text-sm">
              <FaWhatsapp size={16} /> WhatsApp Us
            </a>
            <a href="tel:+917870863410" className="btn-outline flex items-center gap-2 text-sm">
              <FiPhone size={16} /> Call Now
            </a>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <img src="https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&q=80" alt="Jackets" className="w-full aspect-[3/4] object-cover" />
          <img src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&q=80" alt="Kurtas" className="w-full aspect-[3/4] object-cover mt-8" />
        </div>
      </section>

      <section className="bg-[#1B2A6B] py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { num: '15+', label: 'Years Experience' },
            { num: '500+', label: 'Retail Partners' },
            { num: '50+', label: 'Product Styles' },
            { num: '1 Doz', label: 'Min. Order' },
          ].map(s => (
            <div key={s.label}>
              <p className="font-display text-4xl font-bold text-[#C8102E]">{s.num}</p>
              <p className="text-gray-300 text-sm mt-2">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16 text-center">
        <p className="text-[#C8102E] text-xs font-bold tracking-[0.3em] uppercase mb-3">Visit Us</p>
        <h2 className="font-display text-3xl font-bold text-[#1B2A6B] mb-6">Factory Location</h2>
        <div className="bg-[#F8F9FC] p-8 inline-block text-left shadow-card">
          <p className="font-bold text-[#1B2A6B] text-lg mb-2">JYOTI GARMENTS</p>
          <p className="text-gray-600">House No. 2154, Street No. 3</p>
          <p className="text-gray-600">Kuldeep Nagar, Basti Jodhewal</p>
          <p className="text-gray-600">Ludhiana, Punjab – 141007</p>
          <p className="text-gray-600 mt-3">📞 +91 78708 63410</p>
          <p className="text-gray-600">🕐 Mon–Sat: 9am–7pm</p>
        </div>
      </section>
    </StoreLayout>
  );
}
