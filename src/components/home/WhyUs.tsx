export default function WhyUs() {
  const features = [
    { icon: '🏭', title: 'Factory Direct', desc: 'No middlemen. Buy directly from our Ludhiana factory at the best wholesale rates.', color: 'border-[#C8102E]' },
    { icon: '💎', title: 'Premium Quality', desc: 'ISI certified fabrics. Every piece goes through strict quality control before dispatch.', color: 'border-[#1B2A6B]' },
    { icon: '📦', title: 'Flexible MOQ', desc: 'Start with just 1 dozen (12 pcs) per style. Scale up as your business grows.', color: 'border-[#D4AF37]' },
    { icon: '🚀', title: 'Fast Dispatch', desc: 'Orders dispatched within 48 hours. Pan India delivery via trusted logistics.', color: 'border-[#C8102E]' },
    { icon: '🤝', title: 'Trusted Partner', desc: '500+ retailers trust us across India. 15+ years of manufacturing experience.', color: 'border-[#1B2A6B]' },
    { icon: '📱', title: 'Easy Ordering', desc: 'Order via WhatsApp, phone or our website. Catalog available on request.', color: 'border-[#D4AF37]' },
  ];

  return (
    <section className="py-16 sm:py-20 bg-[#F8F9FC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-[#C8102E] text-xs font-bold tracking-[0.3em] uppercase mb-3">Why Retailers Choose Us</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1B2A6B] mb-3">
            Your Trusted Wholesale Partner
          </h2>
          <div className="section-line max-w-xs mx-auto" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div
              key={f.title}
              className={`bg-white p-6 border-l-4 ${f.color} hover-lift shadow-card group`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <span className="text-4xl block mb-4 group-hover:animate-wiggle">{f.icon}</span>
              <h3 className="font-display font-bold text-[#1B2A6B] text-lg mb-2">{f.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
