'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSession } from 'next-auth/react';
import { useSearchParams, useRouter } from 'next/navigation';
import StoreLayout from '@/components/layout/StoreLayout';
import Link from 'next/link';
import axios from 'axios';
import { FiPackage, FiCheckCircle } from 'react-icons/fi';

const STATUS_COLORS: Record<string, string> = {
  Pending: 'bg-yellow-100 text-yellow-700',
  Confirmed: 'bg-blue-100 text-blue-700',
  Shipped: 'bg-purple-100 text-purple-700',
  Delivered: 'bg-green-100 text-green-700',
  Cancelled: 'bg-red-100 text-red-700',
};

function OrdersContent() {
  const { data: session } = useSession();
  const router = useRouter();
  const searchParams = useSearchParams();
  const successId = searchParams.get('success');
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!session) { router.push('/login'); return; }
    axios.get('/api/orders').then(r => setOrders(r.data)).finally(() => setLoading(false));
  }, [session]);

  return (
    <StoreLayout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {successId && (
          <div className="bg-green-50 border border-green-200 p-4 mb-6 flex items-center gap-3">
            <FiCheckCircle size={24} className="text-green-600 flex-shrink-0" />
            <div>
              <p className="font-bold text-green-800">Order Placed Successfully!</p>
              <p className="text-sm text-green-600">Order ID: #{successId.slice(-8).toUpperCase()}</p>
            </div>
          </div>
        )}
        <h1 className="font-display text-3xl font-bold text-[#1B2A6B] mb-8">My Orders</h1>
        {loading ? (
          <div className="space-y-4">{[1,2,3].map(i => <div key={i} className="skeleton h-32 w-full" />)}</div>
        ) : orders.length === 0 ? (
          <div className="text-center py-20">
            <FiPackage size={64} className="mx-auto text-gray-200 mb-4" />
            <h3 className="font-display text-xl font-bold text-[#1B2A6B] mb-2">No orders yet</h3>
            <Link href="/shop" className="btn-navy mt-4 inline-block">Browse Products</Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order: any) => (
              <Link href={`/orders/${order._id}`} key={order._id} className="block bg-white shadow-card p-5 hover:shadow-card-hover transition-shadow">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                  <div>
                    <p className="text-xs text-gray-400">Order ID</p>
                    <p className="font-mono font-bold text-[#1B2A6B]">#{order._id.slice(-10).toUpperCase()}</p>
                  </div>
                  <div><p className="text-xs text-gray-400">Date</p><p className="font-semibold text-sm">{new Date(order.createdAt).toLocaleDateString('en-IN')}</p></div>
                  <div><p className="text-xs text-gray-400">Total</p><p className="font-bold text-[#1B2A6B]">₹{order.total.toLocaleString('en-IN')}</p></div>
                  <span className={`inline-block px-3 py-1 text-xs font-bold rounded-full ${STATUS_COLORS[order.orderStatus] || 'bg-gray-100'}`}>{order.orderStatus}</span>
                </div>
                <div className="flex gap-3 flex-wrap border-t pt-3">
                  {order.items.slice(0, 3).map((item: any, i: number) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-gray-600">
                      {item.image && <img src={item.image} alt={item.name} className="w-10 h-12 object-cover" />}
                      <div><p className="font-medium text-xs text-[#1B2A6B] line-clamp-1">{item.name}</p><p className="text-xs text-gray-400">Qty: {item.quantity} · {item.size}</p></div>
                    </div>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </StoreLayout>
  );
}

export default function OrdersPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="skeleton w-32 h-8" /></div>}>
      <OrdersContent />
    </Suspense>
  );
}
