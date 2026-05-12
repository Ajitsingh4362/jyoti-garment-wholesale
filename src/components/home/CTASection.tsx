import { FaWhatsapp } from 'react-icons/fa';
import { FiPhone } from 'react-icons/fi';

export default function CTASection() {
  return (
    <section className="py-16 sm:py-20 bg-gradient-to-br from-[#1B2A6B] to-[#0e1530] relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: 'repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)',
        backgroundSize: '30px 30px'
      }} />
      <div className="absolute right-0 top-0 bottom-0 w-1 bg-[#C8102E]" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
        <p className="text-[#D4AF37] text-xs font-bold tracking-[0.3em] uppercase mb-3">Get in Touch</p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
          Ready to Place a Wholesale Order?
        </h2>
        <p className="text-gray-300 text-lg mb-3 max-w-xl mx-auto">
          Contact us for catalog, pricing, and custom orders. Minimum 1 dozen per style.
        </p>
        <div className="inline-flex items-center gap-2 bg-[#D4AF37]/20 border border-[#D4AF37]/40 px-4 py-2 mb-8">
          <span className="text-[#D4AF37] text-sm font-bold">📍 House No. 2154, Kuldeep Nagar, Ludhiana, Punjab – 141007</span>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="https://wa.me/917870863410?text=Hello! I want to place a wholesale order. Please share your catalog."
            target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white px-8 py-4 font-bold tracking-wide text-sm uppercase hover:bg-[#1ea855] transition-all duration-300 shadow-lg">
            <FaWhatsapp size={20} /> WhatsApp Now
          </a>
          <a href="tel:+917870863410"
            className="inline-flex items-center justify-center gap-2 border-2 border-white text-white px-8 py-4 font-bold tracking-wide text-sm uppercase hover:bg-white hover:text-[#1B2A6B] transition-all duration-300">
            <FiPhone size={18} /> Call Us Now
          </a>
        </div>

        <p className="text-gray-500 text-xs mt-6">Available Mon–Sat, 9am–7pm IST</p>
      </div>
    </section>
  );
}
