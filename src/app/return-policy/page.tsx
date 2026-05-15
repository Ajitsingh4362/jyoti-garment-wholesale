import StoreLayout from '@/components/layout/StoreLayout';

export default function ReturnPolicyPage() {
  return (
    <StoreLayout>
      <div className="bg-[#1B2A6B] text-white py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-display text-3xl font-bold">Return & Refund Policy</h1>
          <p className="text-gray-400 mt-2 text-sm">Last updated: January 1, 2025</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-8 text-gray-700 text-[15px] leading-relaxed">

        {/* Quick info */}
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { icon: '↩', title: '15-Day Returns', desc: 'Return within 15 days of delivery' },
            { icon: '⚡', title: 'Quick Refunds', desc: 'Processed within 5–7 business days' },
            { icon: '📦', title: 'Free Pickup', desc: 'We pick up returns from your door' },
          ].map((b) => (
            <div key={b.title} className="bg-[#F8F9FC] p-5 text-center">
              <span className="text-3xl block mb-2">{b.icon}</span>
              <p className="font-bold text-[#1B2A6B] text-sm">{b.title}</p>
              <p className="text-xs text-gray-500 mt-1">{b.desc}</p>
            </div>
          ))}
        </div>

        <section>
          <h2 className="font-display text-xl font-bold text-[#1B2A6B] mb-3">1. Return Eligibility</h2>
          <p>We offer a 15-day return policy from the date of delivery. Items must meet the following conditions to be eligible for return:</p>
          <ul className="list-disc list-inside space-y-2 ml-2 mt-2">
            <li>Item must be unused, unworn, and unwashed</li>
            <li>All original tags must be attached</li>
            <li>Item must be in original packaging</li>
            <li>Return request must be initiated within 15 days of delivery</li>
            <li>Proof of purchase (order number) must be provided</li>
          </ul>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#1B2A6B] mb-3">2. Non-Returnable Items</h2>
          <p>The following items cannot be returned:</p>
          <ul className="list-disc list-inside space-y-2 ml-2 mt-2">
            <li>Items marked as "Final Sale" or "Non-Returnable"</li>
            <li>Innerwear, undergarments, and swimwear (for hygiene reasons)</li>
            <li>Customised or altered garments</li>
            <li>Items damaged due to misuse, improper washing, or negligence</li>
            <li>Items without original tags or packaging</li>
          </ul>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#1B2A6B] mb-3">3. How to Initiate a Return</h2>
          <ol className="list-decimal list-inside space-y-3 ml-2">
            <li>Email us at <strong>returns@jyotigarment.com</strong> with your order number and reason for return</li>
            <li>Our team will review and approve the return within 24–48 hours</li>
            <li>A pickup will be scheduled from your address at no charge</li>
            <li>Once we receive and inspect the item, we'll process your refund</li>
          </ol>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#1B2A6B] mb-3">4. Refund Process</h2>
          <p>Once your return is received and inspected:</p>
          <ul className="list-disc list-inside space-y-2 ml-2 mt-2">
            <li>Approved refunds are processed within <strong>5–7 business days</strong></li>
            <li>Refunds for online payments go back to the original payment method</li>
            <li>COD orders are refunded via bank transfer (NEFT) — please provide bank details</li>
            <li>You will receive an email confirmation once the refund is initiated</li>
          </ul>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#1B2A6B] mb-3">5. Exchange Policy</h2>
          <p>We offer free size exchanges within 15 days of delivery, subject to stock availability. To request an exchange, follow the same process as a return and mention "Exchange" with the desired size in your email.</p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#1B2A6B] mb-3">6. Damaged or Defective Items</h2>
          <p>If you received a damaged, defective, or incorrect item, please contact us within <strong>48 hours of delivery</strong> with photos. We will arrange an immediate pickup and replacement or full refund at no cost to you.</p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#1B2A6B] mb-3">7. Contact for Returns</h2>
          <div className="bg-[#F8F9FC] p-4 text-sm">
            <p><strong>Returns Department – JYOTI GARMENTS</strong></p>
            <p>Email: returns@jyotigarment.com</p>
            <p>Phone: +91 98765 43210 (Mon–Sat, 10am–6pm)</p>
          </div>
        </section>
      </div>
    </StoreLayout>
  );
}
