'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import StoreLayout from '@/components/layout/StoreLayout';
import Link from 'next/link';
import axios from 'axios';
import { FiArrowLeft, FiPackage, FiTruck, FiCheckCircle, FiXCircle, FiClock } from 'react-icons/fi';

const STATUS_STEPS = ['Pending', 'Confirmed', 'Shipped', 'Delivered'];

const STATUS_ICONS: Record<string, any> = {
  Pending: FiClock,
  Confirmed: FiCheckCircle,
  Shipped: FiTruck,
  Delivered: FiPackage,
  Cancelled: FiXCircle,
};

export default function OrderDetailPage() {
  const { id } = useParams();
  const { data: session } = useSession();
  const router = useRouter();
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!session) { router.push('/login'); return; }
    axios.get(`/api/orders/${id}`).then(r => setOrder(r.data)).finally(() => setLoading(false));
  }, [session, id]);

  if (loading) return (
    <StoreLayout>
      <div className="max-w-4xl mx-auto px-4 py-12 space-y-4">
        <div className="skeleton h-10 w-1/3" />
        <div className="skeleton h-64 w-full" />
      </div>
    </StoreLayout>
  );

  if (!order) return (
    <StoreLayout>
      <div className="text-center py-20">
        <p className="text-gray-500">Order not found.</p>
        <Link href="/orders" className="btn-navy mt-4 inline-block">My Orders</Link>
      </div>
    </StoreLayout>
  );

  const statusIndex = STATUS_STEPS.indexOf(order.orderStatus);
  const isCancelled = order.orderStatus === 'Cancelled';

  return (
    <StoreLayout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Back */}
        <Link href="/orders" className="flex items-center gap-2 text-sm text-[#1B2A6B] font-semibold mb-6 hover:text-[#C8102E] transition-colors">
          <FiArrowLeft size={16} /> Back to My Orders
        </Link>

        {/* Header */}
        <div className="bg-[#1B2A6B] text-white p-6 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-gray-300 text-xs mb-1">Order ID</p>
              <p className="font-mono font-bold text-lg">#{order._id.slice(-10).toUpperCase()}</p>
            </div>
            <div className="text-left sm:text-right">
              <p className="text-gray-300 text-xs mb-1">Placed on</p>
              <p className="font-semibold">{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
            </div>
          </div>
        </div>

        {/* Order Status Tracker */}
        {!isCancelled ? (
          <div className="bg-white shadow-card p-6 mb-6">
            <h3 className="font-display font-bold text-[#1B2A6B] mb-6">Order Tracking</h3>
            <div className="relative">
              {/* Progress line */}
              <div className="absolute top-5 left-5 right-5 h-0.5 bg-gray-200 z-0" />
              <div
                className="absolute top-5 left-5 h-0.5 bg-[#1B2A6B] z-0 transition-all duration-700"
                style={{ width: statusIndex >= 0 ? `${(statusIndex / (STATUS_STEPS.length - 1)) * 100}%` : '0%' }}
              />
              <div className="relative z-10 flex justify-between">
                {STATUS_STEPS.map((step, i) => {
                  const done = i <= statusIndex;
                  const Icon = STATUS_ICONS[step];
                  return (
                    <div key={step} className="flex flex-col items-center gap-2">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${done ? 'bg-[#1B2A6B] border-[#1B2A6B] text-white' : 'bg-white border-gray-300 text-gray-400'}`}>
                        <Icon size={16} />
                      </div>
                      <span className={`text-xs font-semibold ${done ? 'text-[#1B2A6B]' : 'text-gray-400'}`}>{step}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-red-50 border border-red-200 p-4 mb-6 flex items-center gap-3">
            <FiXCircle size={24} className="text-red-500" />
            <div>
              <p className="font-semibold text-red-700">Order Cancelled</p>
              <p className="text-sm text-red-500">This order has been cancelled. Refund will be processed in 5–7 days if applicable.</p>
            </div>
          </div>
        )}

        <div className="grid md:grid-cols-3 gap-6">
          {/* Items */}
          <div className="md:col-span-2 space-y-4">
            <div className="bg-white shadow-card p-5">
              <h3 className="font-display font-bold text-[#1B2A6B] mb-4 pb-3 border-b">Items Ordered</h3>
              <div className="space-y-4">
                {order.items.map((item: any, i: number) => (
                  <div key={i} className="flex gap-4">
                    {item.image && (
                      <img src={item.image} alt={item.name} className="w-16 h-20 object-cover flex-shrink-0" />
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-[#1B2A6B] line-clamp-2">{item.name}</p>
                      <div className="text-xs text-gray-500 mt-1 flex gap-3">
                        <span>Size: {item.size}</span>
                        <span>Color: {item.color}</span>
                        <span>Qty: {item.quantity}</span>
                      </div>
                      <p className="font-bold text-[#1B2A6B] mt-1">₹{(item.price * item.quantity).toLocaleString('en-IN')}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Shipping Address */}
            <div className="bg-white shadow-card p-5">
              <h3 className="font-display font-bold text-[#1B2A6B] mb-3">Delivery Address</h3>
              <div className="text-sm text-gray-600 leading-relaxed">
                <p className="font-semibold text-[#1B2A6B]">{order.shippingAddress.fullName}</p>
                <p>{order.shippingAddress.address}</p>
                <p>{order.shippingAddress.city}, {order.shippingAddress.state} – {order.shippingAddress.pincode}</p>
                <p className="mt-1">📞 {order.shippingAddress.phone}</p>
              </div>
            </div>
          </div>

          {/* Summary */}
          <div>
            <div className="bg-white shadow-card p-5">
              <h3 className="font-display font-bold text-[#1B2A6B] mb-4 pb-3 border-b">Order Summary</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Subtotal</span>
                  <span>₹{order.subtotal?.toLocaleString('en-IN')}</span>
                </div>
                {order.discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount</span>
                    <span>−₹{order.discount?.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-gray-500">Shipping</span>
                  <span className={order.shippingCharge === 0 ? 'text-green-600 font-medium' : ''}>
                    {order.shippingCharge === 0 ? 'FREE' : `₹${order.shippingCharge}`}
                  </span>
                </div>
                <div className="flex justify-between font-bold text-base border-t pt-2 mt-2">
                  <span>Total</span>
                  <span className="text-[#1B2A6B]">₹{order.total?.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t space-y-2 text-xs text-gray-500">
                <div className="flex justify-between">
                  <span>Payment</span>
                  <span className="font-medium uppercase">{order.paymentMethod}</span>
                </div>
                <div className="flex justify-between">
                  <span>Payment Status</span>
                  <span className={`font-semibold ${order.paymentStatus === 'paid' ? 'text-green-600' : 'text-yellow-600'}`}>
                    {order.paymentStatus}
                  </span>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t">
                <p className="text-xs text-gray-400 mb-3">Need help with this order?</p>
                <Link href="/contact" className="block text-center border border-[#1B2A6B] text-[#1B2A6B] py-2.5 text-sm font-semibold hover:bg-[#1B2A6B] hover:text-white transition-colors">
                  Contact Support
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </StoreLayout>
  );
}
