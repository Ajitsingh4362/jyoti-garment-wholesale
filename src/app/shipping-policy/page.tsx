import StoreLayout from '@/components/layout/StoreLayout';

export default function ShippingPolicyPage() {
  return (
    <StoreLayout>
      <div className="bg-[#1B2A6B] text-white py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-display text-3xl font-bold">Shipping Policy</h1>
          <p className="text-gray-400 mt-2 text-sm">Last updated: January 1, 2025</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-8 text-gray-700 text-[15px] leading-relaxed">

        {/* Quick Shipping Info */}
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { icon: '🚀', title: '3–7 Business Days', desc: 'Standard delivery across India' },
            { icon: '✅', title: 'Free Shipping', desc: 'On orders above ₹999' },
            { icon: '📍', title: 'Pan India', desc: 'We ship to all 29 states' },
          ].map((b) => (
            <div key={b.title} className="bg-[#F8F9FC] p-5 text-center">
              <span className="text-3xl block mb-2">{b.icon}</span>
              <p className="font-bold text-[#1B2A6B] text-sm">{b.title}</p>
              <p className="text-xs text-gray-500 mt-1">{b.desc}</p>
            </div>
          ))}
        </div>

        <section>
          <h2 className="font-display text-xl font-bold text-[#1B2A6B] mb-3">1. Shipping Charges</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-[#1B2A6B] text-white">
                  <th className="px-4 py-3 text-left">Order Value</th>
                  <th className="px-4 py-3 text-left">Shipping Charge</th>
                  <th className="px-4 py-3 text-left">Estimated Delivery</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="px-4 py-3">Below ₹999</td>
                  <td className="px-4 py-3">₹99</td>
                  <td className="px-4 py-3">5–7 business days</td>
                </tr>
                <tr className="border-b bg-gray-50">
                  <td className="px-4 py-3">₹999 and above</td>
                  <td className="px-4 py-3 text-green-600 font-semibold">FREE</td>
                  <td className="px-4 py-3">3–5 business days</td>
                </tr>
                <tr className="border-b">
                  <td className="px-4 py-3">Express Delivery (select cities)</td>
                  <td className="px-4 py-3">₹199</td>
                  <td className="px-4 py-3">1–2 business days</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#1B2A6B] mb-3">2. Order Processing Time</h2>
          <p>Orders are processed Monday to Saturday. Orders placed before 2:00 PM IST are dispatched the same day. Orders placed after 2:00 PM or on Sundays/public holidays are processed the next business day.</p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#1B2A6B] mb-3">3. Shipping Partners</h2>
          <p>We ship via trusted logistics partners including:</p>
          <ul className="list-disc list-inside space-y-1 ml-2 mt-2">
            <li>Delhivery</li>
            <li>Blue Dart</li>
            <li>DTDC</li>
            <li>India Post (for remote areas)</li>
          </ul>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#1B2A6B] mb-3">4. Tracking Your Order</h2>
          <p>Once your order is shipped, you will receive an email and SMS with a tracking number. You can track your shipment on our website or on the shipping partner's website. Tracking updates may take 24 hours to appear after dispatch.</p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#1B2A6B] mb-3">5. Delivery Attempts</h2>
          <p>Our delivery partners will attempt delivery up to 3 times. If all attempts fail, the package will be returned to our warehouse. Re-delivery will incur an additional shipping charge of ₹99.</p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#1B2A6B] mb-3">6. Damaged in Transit</h2>
          <p>If your order arrives damaged, please photograph the packaging and the item immediately and contact us within 48 hours at <strong>support@jyotigarment.com</strong>. We will arrange a replacement or refund at no extra cost.</p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#1B2A6B] mb-3">7. Remote Areas</h2>
          <p>Delivery to remote, hilly, or north-eastern regions may take an additional 3–5 business days. Certain PIN codes may have limited serviceability. You will be notified at the time of checkout if your PIN code is unserviceable.</p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#1B2A6B] mb-3">8. Contact for Shipping Issues</h2>
          <div className="bg-[#F8F9FC] p-4 text-sm">
            <p><strong>JYOTI GARMENTS – Shipping Support</strong></p>
            <p>Email: shipping@jyotigarment.com</p>
            <p>Phone: +91 98765 43210 (Mon–Sat, 10am–6pm)</p>
          </div>
        </section>
      </div>
    </StoreLayout>
  );
}
