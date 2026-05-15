import Link from 'next/link';
import Logo from '@/components/ui/Logo';
import { FiMail, FiPhone, FiMapPin, FiInstagram, FiFacebook } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-[#0e1530] text-white">
      {/* Trust strip */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: '🏭', title: 'Factory Direct', desc: 'No middlemen, best price' },
            { icon: '📦', title: 'Bulk Orders', desc: 'Min. 1 Dozen per style' },
            { icon: '🚀', title: 'Pan India Delivery', desc: 'Fast & reliable shipping' },
            { icon: '✦', title: 'Premium Quality', desc: 'ISI certified fabrics' },
          ].map((b) => (
            <div key={b.title} className="flex items-center gap-3">
              <span className="text-2xl">{b.icon}</span>
              <div>
                <p className="font-bold text-sm text-white">{b.title}</p>
                <p className="text-xs text-gray-400 mt-0.5">{b.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <Logo variant="light" size="sm" />
          <p className="mt-4 text-sm text-gray-400 leading-relaxed">
            Leading wholesale clothing manufacturer based in Ludhiana, Punjab. Factory direct pricing for bulk orders across India.
          </p>
          <div className="flex items-center gap-3 mt-5">
            <a href="https://wa.me/917870863410" target="_blank" rel="noopener noreferrer"
              className="w-9 h-9 bg-[#25D366] rounded-full flex items-center justify-center hover:scale-110 transition-transform">
              <FaWhatsapp size={16} />
            </a>
            <a href="#" className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#C8102E] transition-colors">
              <FiInstagram size={15} />
            </a>
            <a href="#" className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#C8102E] transition-colors">
              <FiFacebook size={15} />
            </a>
          </div>
        </div>

        {/* Products */}
        <div>
          <h4 className="font-display font-semibold text-sm tracking-widest text-gray-300 mb-4 uppercase">Products</h4>
          <ul className="space-y-2">
            {['Jackets', 'Shirts', 'T-Shirts', 'Jeans', 'Kurtas', 'Winter Wear', 'Kids Wear'].map((l) => (
              <li key={l}>
                <Link href={`/shop?category=${l}`} className="text-sm text-gray-400 hover:text-white transition-colors">
                  {l}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Company */}
        <div>
          <h4 className="font-display font-semibold text-sm tracking-widest text-gray-300 mb-4 uppercase">Company</h4>
          <ul className="space-y-2">
            {[
              { label: 'About Us', href: '/about' },
              { label: 'Contact Us', href: '/contact' },
              { label: 'Privacy Policy', href: '/privacy-policy' },
              { label: 'Terms & Conditions', href: '/terms-conditions' },
              { label: 'Return Policy', href: '/return-policy' },
              { label: 'Shipping Policy', href: '/shipping-policy' },
            ].map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-display font-semibold text-sm tracking-widest text-gray-300 mb-4 uppercase">Contact</h4>
          <ul className="space-y-3">
            <li className="flex items-start gap-2 text-sm text-gray-400">
              <FiMapPin size={14} className="mt-0.5 text-[#C8102E] flex-shrink-0" />
              House No. 2154, Street No. 3, Kuldeep Nagar, Basti Jodhewal, Ludhiana, Punjab – 141007
            </li>
            <li className="flex items-center gap-2 text-sm text-gray-400">
              <FiPhone size={14} className="text-[#C8102E] flex-shrink-0" />
              +91 78708 63410
            </li>
            <li className="flex items-center gap-2 text-sm text-gray-400">
              <FaWhatsapp size={14} className="text-[#25D366] flex-shrink-0" />
              +91 78708 63410
            </li>
            <li className="flex items-center gap-2 text-sm text-gray-400">
              <FiMail size={14} className="text-[#C8102E] flex-shrink-0" />
              jyotigarment@gmail.com
            </li>
          </ul>

          {/* MOQ info */}
          <div className="mt-5 bg-[#C8102E]/20 border border-[#C8102E]/30 p-3">
            <p className="text-xs font-bold text-[#C8102E] mb-1">MINIMUM ORDER QUANTITY</p>
            <p className="text-xs text-gray-300">1 Dozen (12 Pieces) per style/color</p>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-500">© {new Date().getFullYear()} JYOTI GARMENTS. All rights reserved. | Ludhiana, Punjab</p>
          <p className="text-xs text-gray-600">Made with ♥ in India 🇮🇳</p>
        </div>
      </div>
    </footer>
  );
}
