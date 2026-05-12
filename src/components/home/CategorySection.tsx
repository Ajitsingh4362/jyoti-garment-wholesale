import Link from 'next/link';

const categories = [
  { name: 'Jackets', img: 'https://res.cloudinary.com/dsgougicp/image/upload/q_auto/f_auto/v1778570297/jyoti-garment/products/glnnvfauvferwt0n1h4d.jpg?w=500&q=80', href: '/shop?category=Jackets', count: '20+ Styles' },
  { name: 'Shirts', img: 'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=500&q=80', href: '/shop?category=Shirts', count: '30+ Styles' },
  { name: 'Kurtas', img: 'https://res.cloudinary.com/dsgougicp/image/upload/q_auto/f_auto/v1778582570/WhatsApp_Image_2026-05-12_at_13.04.56_r9q6x6.jpg?w=500&q=80', href: '/shop?category=Kurtas', count: '25+ Styles' },
  { name: 'Winter Wear', img: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&q=80', href: '/shop?category=Winter+Wear', count: '15+ Styles' },
  { name: 'T-Shirts', img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80', href: '/shop?category=T-Shirts', count: '40+ Styles' },
  { name: 'Kids Wear', img: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=500&q=80', href: '/shop?category=Kids', count: '20+ Styles' },
];

export default function CategorySection() {
  return (
    <section className="py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <p className="text-[#C8102E] text-xs font-bold tracking-[0.3em] uppercase mb-3">Browse by Category</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1B2A6B]">Our Collections</h2>
          <div className="section-line max-w-xs mx-auto mt-3" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {categories.map((cat) => (
            <Link key={cat.name} href={cat.href}
              className="group relative overflow-hidden aspect-[4/5] block hover-lift">
              <img src={cat.img} alt={cat.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              {/* MOQ badge */}
              <div className="absolute top-3 right-3 bg-[#D4AF37] text-[#0e1530] text-xs font-bold px-2 py-1">
                {cat.count}
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h3 className="font-display text-white text-xl font-bold">{cat.name}</h3>
                <span className="inline-block mt-1 text-white/70 text-xs group-hover:text-[#C8102E] transition-colors font-semibold tracking-wide">
                  View Collection →
                </span>
              </div>
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#C8102E] transition-all duration-300 pointer-events-none" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
