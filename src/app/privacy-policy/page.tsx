import StoreLayout from '@/components/layout/StoreLayout';

export default function PrivacyPolicyPage() {
  return (
    <StoreLayout>
      <div className="bg-[#1B2A6B] text-white py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-display text-3xl font-bold">Privacy Policy</h1>
          <p className="text-gray-400 mt-2 text-sm">Last updated: January 1, 2025</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        <div className="prose prose-gray max-w-none space-y-8 text-gray-700 text-[15px] leading-relaxed">

          <section>
            <h2 className="font-display text-xl font-bold text-[#1B2A6B] mb-3">1. Introduction</h2>
            <p>JYOTI GARMENTS ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website jyotigarment.com or make a purchase from us.</p>
            <p className="mt-2">By using our website, you agree to the collection and use of information in accordance with this policy.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[#1B2A6B] mb-3">2. Information We Collect</h2>
            <p><strong>Personal Information:</strong> When you create an account or place an order, we collect your name, email address, phone number, billing/shipping address, and payment information.</p>
            <p className="mt-2"><strong>Usage Data:</strong> We automatically collect information such as your IP address, browser type, pages visited, time spent on pages, and other diagnostic data to improve our services.</p>
            <p className="mt-2"><strong>Cookies:</strong> We use cookies and similar tracking technologies to track activity on our website and store certain information to enhance your experience.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[#1B2A6B] mb-3">3. How We Use Your Information</h2>
            <ul className="list-disc list-inside space-y-2 ml-2">
              <li>To process and fulfill your orders</li>
              <li>To send order confirmations and shipping updates</li>
              <li>To respond to customer service requests</li>
              <li>To send promotional communications (with your consent)</li>
              <li>To improve our website and product offerings</li>
              <li>To detect and prevent fraud and unauthorized transactions</li>
              <li>To comply with legal obligations</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[#1B2A6B] mb-3">4. Sharing Your Information</h2>
            <p>We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except in the following circumstances:</p>
            <ul className="list-disc list-inside space-y-2 ml-2 mt-2">
              <li><strong>Payment Processors:</strong> We share payment information with Razorpay to process transactions securely.</li>
              <li><strong>Shipping Partners:</strong> We share delivery details with logistics partners to fulfill orders.</li>
              <li><strong>Legal Requirements:</strong> We may disclose information when required by law or to protect our rights.</li>
              <li><strong>Business Transfers:</strong> In case of a merger or acquisition, your data may be transferred to the new entity.</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[#1B2A6B] mb-3">5. Data Security</h2>
            <p>We implement industry-standard security measures including SSL encryption, secure servers, and regular security audits. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security of your data.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[#1B2A6B] mb-3">6. Your Rights</h2>
            <p>You have the right to:</p>
            <ul className="list-disc list-inside space-y-2 ml-2 mt-2">
              <li>Access the personal data we hold about you</li>
              <li>Request correction of inaccurate data</li>
              <li>Request deletion of your personal data</li>
              <li>Opt out of marketing communications at any time</li>
              <li>Lodge a complaint with a data protection authority</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[#1B2A6B] mb-3">7. Third-Party Links</h2>
            <p>Our website may contain links to third-party websites. We are not responsible for the privacy practices of those sites and encourage you to review their privacy policies.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[#1B2A6B] mb-3">8. Children's Privacy</h2>
            <p>Our services are not directed to individuals under the age of 18. We do not knowingly collect personal information from children.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[#1B2A6B] mb-3">9. Changes to This Policy</h2>
            <p>We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page with an updated date.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[#1B2A6B] mb-3">10. Contact Us</h2>
            <p>If you have any questions about this Privacy Policy, please contact us:</p>
            <div className="mt-3 bg-[#F8F9FC] p-4 text-sm">
              <p><strong>JYOTI GARMENTS</strong></p>
              <p>123 Textile Market, Surat, Gujarat – 395003</p>
              <p>Email: privacy@jyotigarment.com</p>
              <p>Phone: +91 98765 43210</p>
            </div>
          </section>
        </div>
      </div>
    </StoreLayout>
  );
}
