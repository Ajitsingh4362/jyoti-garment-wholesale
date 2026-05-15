import StoreLayout from '@/components/layout/StoreLayout';

export default function TermsPage() {
  return (
    <StoreLayout>
      <div className="bg-[#1B2A6B] text-white py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-display text-3xl font-bold">Terms & Conditions</h1>
          <p className="text-gray-400 mt-2 text-sm">Last updated: January 1, 2025</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-8 text-gray-700 text-[15px] leading-relaxed">

        <section>
          <h2 className="font-display text-xl font-bold text-[#1B2A6B] mb-3">1. Acceptance of Terms</h2>
          <p>By accessing and using jyotigarment.com (the "Website"), you accept and agree to be bound by these Terms and Conditions. If you do not agree, please do not use our Website.</p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#1B2A6B] mb-3">2. Use of the Website</h2>
          <p>You agree to use this website only for lawful purposes. You must not:</p>
          <ul className="list-disc list-inside space-y-1 ml-2 mt-2">
            <li>Use the site in any way that violates applicable laws or regulations</li>
            <li>Transmit any unsolicited or unauthorized advertising material</li>
            <li>Attempt to gain unauthorized access to any part of the website</li>
            <li>Use the site to harm or defraud JYOTI GARMENTS or other users</li>
          </ul>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#1B2A6B] mb-3">3. Product Information</h2>
          <p>We strive to ensure all product descriptions, images, and prices are accurate. However, we reserve the right to correct any errors and cancel orders in case of incorrect pricing. Product colors may slightly vary due to screen display differences.</p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#1B2A6B] mb-3">4. Orders & Payment</h2>
          <p>All orders are subject to acceptance and availability. By placing an order, you confirm that all details you provide are accurate and complete. We accept payment via Razorpay (UPI, credit/debit cards, net banking) and Cash on Delivery (COD) for eligible orders.</p>
          <p className="mt-2">We reserve the right to refuse or cancel any order at our sole discretion, including orders that appear fraudulent or abusive.</p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#1B2A6B] mb-3">5. Pricing</h2>
          <p>All prices are listed in Indian Rupees (INR) and are inclusive of applicable taxes unless stated otherwise. Shipping charges are calculated at checkout. Prices are subject to change without prior notice.</p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#1B2A6B] mb-3">6. Intellectual Property</h2>
          <p>All content on this website including logos, text, graphics, images, and software is the property of JYOTI GARMENTS and is protected by applicable intellectual property laws. You may not reproduce, distribute, or create derivative works without our express written permission.</p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#1B2A6B] mb-3">7. Limitation of Liability</h2>
          <p>To the maximum extent permitted by law, JYOTI GARMENTS shall not be liable for any indirect, incidental, special, or consequential damages arising from the use of our website or products, even if we have been advised of the possibility of such damages.</p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#1B2A6B] mb-3">8. Governing Law</h2>
          <p>These terms shall be governed by and construed in accordance with the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the courts of Surat, Gujarat.</p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#1B2A6B] mb-3">9. Changes to Terms</h2>
          <p>We reserve the right to modify these terms at any time. Continued use of the website after any changes constitutes acceptance of the new terms.</p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#1B2A6B] mb-3">10. Contact</h2>
          <div className="bg-[#F8F9FC] p-4 text-sm">
            <p><strong>JYOTI GARMENTS</strong> | 123 Textile Market, Surat, Gujarat – 395003</p>
            <p>Email: legal@jyotigarment.com | Phone: +91 98765 43210</p>
          </div>
        </section>
      </div>
    </StoreLayout>
  );
}
