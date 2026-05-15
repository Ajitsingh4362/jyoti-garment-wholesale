'use client';

import { useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useCartStore } from '@/lib/cartStore';
import StoreLayout from '@/components/layout/StoreLayout';
import Link from 'next/link';
import axios from 'axios';
import toast from 'react-hot-toast';
import { FiTag, FiCheckCircle } from 'react-icons/fi';

declare global { interface Window { Razorpay: any } }

export default function CheckoutPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const { items, totalPrice, clearCart } = useCartStore();
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'razorpay' | 'cod'>('razorpay');
  const [address, setAddress] = useState({ fullName: '', phone: '', address: '', city: '', state: '', pincode: '' });
  const [couponCode, setCouponCode] = useState('');
  const [couponLoading, setCouponLoading] = useState(false);
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discount: number } | null>(null);

  const shipping = totalPrice() >= 999 ? 0 : 99;
  const finalDiscount = appliedCoupon?.discount || 0;
  const total = totalPrice() + shipping - finalDiscount;

  if (!session) return (
    <StoreLayout>
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <h2 className="font-display text-2xl font-bold text-[#1B2A6B] mb-4">Sign in to Checkout</h2>
        <Link href="/login" className="btn-navy">Sign In</Link>
      </div>
    </StoreLayout>
  );

  if (items.length === 0) { router.push('/cart'); return null; }

  const applyCoupon = async () => {
    if (!couponCode.trim()) return;
    setCouponLoading(true);
    try {
      const { data } = await axios.post('/api/coupons', { code: couponCode, orderTotal: totalPrice() });
      setAppliedCoupon({ code: data.code, discount: data.discount });
      toast.success(`Coupon applied! You saved ₹${data.discount}`);
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Invalid coupon');
      setAppliedCoupon(null);
    } finally { setCouponLoading(false); }
  };

  const handleOrder = async () => {
    const required = ['fullName', 'phone', 'address', 'city', 'state', 'pincode'] as const;
    for (const f of required) {
      if (!address[f]) { toast.error(`Please fill in: ${f}`); return; }
    }
    setLoading(true);
    try {
      const orderPayload = {
        items: items.map(i => ({
          product: i.id, name: i.name, image: i.image,
          price: i.discountPrice || i.price, size: i.size, color: i.color, quantity: i.quantity,
        })),
        shippingAddress: address, paymentMethod,
        subtotal: totalPrice(), shippingCharge: shipping,
        discount: finalDiscount, total,
        couponCode: appliedCoupon?.code || '',
      };

      const { data } = await axios.post('/api/orders', orderPayload);

      if (paymentMethod === 'cod') {
        clearCart();
        toast.success('Order placed successfully!');
        router.push(`/orders/${data.order._id}?success=true`);
        return;
      }

      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      document.body.appendChild(script);
      script.onload = () => {
        const rzp = new window.Razorpay({
          key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
          amount: total * 100,
          currency: 'INR',
          name: 'JYOTI GARMENTS',
          description: 'Premium Clothing Order',
          order_id: data.razorpayOrderId,
          handler: async (response: any) => {
            await axios.put(`/api/orders/${data.order._id}`, {
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
            });
            await axios.post('/api/send-email', {
              type: 'order_confirmation',
              to: session.user?.email,
              name: session.user?.name,
              orderId: data.order._id,
              orderTotal: total,
              items: orderPayload.items,
              shippingAddress: address,
            }).catch(() => {});
            clearCart();
            toast.success('Payment successful! 🎉');
            router.push(`/orders/${data.order._id}?success=true`);
          },
          modal: { ondismiss: () => { toast.error('Payment cancelled'); setLoading(false); } },
          prefill: { name: address.fullName, contact: address.phone, email: session.user?.email },
          theme: { color: '#1B2A6B' },
        });
        rzp.open();
      };
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Order failed');
      setLoading(false);
    }
  };

  return (
    <StoreLayout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <h1 className="font-display text-3xl font-bold text-[#1B2A6B] mb-8">Checkout</h1>
        <div className="grid lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3 space-y-5">
            {/* Shipping */}
            <div className="bg-white shadow-card p-6">
              <h3 className="font-display font-bold text-[#1B2A6B] mb-4 pb-3 border-b">Delivery Address</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { name: 'fullName', label: 'Full Name', placeholder: 'John Doe' },
                  { name: 'phone', label: 'Phone', placeholder: '9876543210' },
                  { name: 'address', label: 'Address', placeholder: 'House No., Street, Area', full: true },
                  { name: 'city', label: 'City', placeholder: 'Mumbai' },
                  { name: 'state', label: 'State', placeholder: 'Maharashtra' },
                  { name: 'pincode', label: 'Pincode', placeholder: '400001' },
                ].map((f: any) => (
                  <div key={f.name} className={f.full ? 'sm:col-span-2' : ''}>
                    <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide block mb-1.5">{f.label}</label>
                    <input name={f.name} value={(address as any)[f.name]} onChange={e => setAddress(p => ({ ...p, [e.target.name]: e.target.value }))} placeholder={f.placeholder} className="input-field text-sm" />
                  </div>
                ))}
              </div>
            </div>

            {/* Coupon */}
            <div className="bg-white shadow-card p-5">
              <h3 className="font-display font-bold text-[#1B2A6B] mb-3 flex items-center gap-2">
                <FiTag size={18} className="text-[#C8102E]" /> Apply Coupon
              </h3>
              {appliedCoupon ? (
                <div className="flex items-center gap-3 bg-green-50 border border-green-200 p-3">
                  <FiCheckCircle size={20} className="text-green-600" />
                  <div className="flex-1">
                    <p className="font-bold text-green-700 text-sm">{appliedCoupon.code}</p>
                    <p className="text-xs text-green-600">Saved ₹{appliedCoupon.discount.toLocaleString('en-IN')}</p>
                  </div>
                  <button onClick={() => { setAppliedCoupon(null); setCouponCode(''); }} className="text-xs text-red-500 font-semibold">Remove</button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <input value={couponCode} onChange={e => setCouponCode(e.target.value.toUpperCase())} placeholder="Enter coupon code e.g. JYOTI10" className="input-field flex-1 text-sm uppercase" />
                  <button onClick={applyCoupon} disabled={couponLoading || !couponCode} className="bg-[#1B2A6B] text-white px-5 py-3 text-sm font-bold hover:bg-[#C8102E] transition-colors disabled:opacity-50">
                    {couponLoading ? '...' : 'Apply'}
                  </button>
                </div>
              )}
            </div>

            {/* Payment */}
            <div className="bg-white shadow-card p-6">
              <h3 className="font-display font-bold text-[#1B2A6B] mb-4 pb-3 border-b">Payment Method</h3>
              <div className="space-y-3">
                {[
                  { value: 'razorpay', label: 'Pay Online', sub: 'UPI, Cards, Netbanking via Razorpay', icon: '🔒' },
                  { value: 'cod', label: 'Cash on Delivery', sub: 'Pay when your order arrives', icon: '💵' },
                ].map(p => (
                  <label key={p.value} className={`flex items-center gap-4 p-4 border-2 cursor-pointer transition-all ${paymentMethod === p.value ? 'border-[#1B2A6B] bg-blue-50' : 'border-gray-200 hover:border-gray-300'}`}>
                    <input type="radio" name="payment" value={p.value} checked={paymentMethod === p.value as any} onChange={() => setPaymentMethod(p.value as any)} className="accent-[#1B2A6B]" />
                    <span className="text-2xl">{p.icon}</span>
                    <div>
                      <p className="font-semibold text-sm">{p.label}</p>
                      <p className="text-xs text-gray-500">{p.sub}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="lg:col-span-2">
            <div className="bg-white shadow-card p-6 sticky top-24">
              <h3 className="font-display font-bold text-[#1B2A6B] mb-4 pb-3 border-b">Order Summary</h3>
              <div className="space-y-2 mb-4 max-h-48 overflow-y-auto">
                {items.map(item => (
                  <div key={`${item.id}-${item.size}`} className="flex justify-between text-sm">
                    <span className="text-gray-600 flex-1 pr-2 line-clamp-1">{item.name} ({item.size}) ×{item.quantity}</span>
                    <span className="font-semibold flex-shrink-0">₹{((item.discountPrice || item.price) * item.quantity).toLocaleString('en-IN')}</span>
                  </div>
                ))}
              </div>
              <div className="border-t pt-3 space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-gray-500">Subtotal</span><span>₹{totalPrice().toLocaleString('en-IN')}</span></div>
                {finalDiscount > 0 && (
                  <div className="flex justify-between text-green-600 font-medium">
                    <span>Coupon ({appliedCoupon?.code})</span>
                    <span>−₹{finalDiscount.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-gray-500">Shipping</span>
                  <span className={shipping === 0 ? 'text-green-600 font-medium' : ''}>{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
                </div>
                <div className="border-t pt-2 flex justify-between font-bold text-base">
                  <span>Total</span>
                  <span className="text-[#1B2A6B]">₹{total.toLocaleString('en-IN')}</span>
                </div>
              </div>
              <button onClick={handleOrder} disabled={loading} className="w-full bg-[#C8102E] text-white py-4 font-bold tracking-wide text-sm uppercase mt-5 hover:bg-[#a00d24] transition-colors disabled:opacity-60">
                {loading ? 'Processing...' : paymentMethod === 'cod' ? 'Place Order (COD)' : 'Pay Now'}
              </button>
              <p className="text-xs text-gray-400 text-center mt-3">🔒 Safe & secure checkout</p>
            </div>
          </div>
        </div>
      </div>
    </StoreLayout>
  );
}
