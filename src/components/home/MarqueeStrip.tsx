export default function MarqueeStrip() {
  const items = [
    '🏭 Factory Direct Pricing',
    '📦 Min. Order 1 Dozen',
    '🚀 Pan India Delivery',
    '✦ Premium Quality Fabrics',
    '💼 500+ Retail Partners',
    '📞 +91 78708 63410',
    '🏭 Factory Direct Pricing',
    '📦 Min. Order 1 Dozen',
    '🚀 Pan India Delivery',
    '✦ Premium Quality Fabrics',
  ];

  return (
    <div className="bg-[#C8102E] text-white py-3 overflow-hidden">
      <div className="marquee-container">
        <div className="marquee-content">
          {items.map((item, i) => (
            <span key={i} className="inline-block mx-8 text-sm font-semibold tracking-wide">
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
