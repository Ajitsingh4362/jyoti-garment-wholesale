'use client';

import { useEffect, useState } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import axios from 'axios';
import toast from 'react-hot-toast';
import { FiEye, FiX } from 'react-icons/fi';

const STATUSES = ['Pending','Confirmed','Shipped','Delivered','Cancelled'];

const STATUS_COLORS: Record<string, string> = {
  Pending: 'bg-yellow-100 text-yellow-700',
  Confirmed: 'bg-blue-100 text-blue-700',
  Shipped: 'bg-purple-100 text-purple-700',
  Delivered: 'bg-green-100 text-green-700',
  Cancelled: 'bg-red-100 text-red-700',
};

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<any>(null);
  const [filterStatus, setFilterStatus] = useState('');

  const fetchOrders = () => {
    setLoading(true);
    axios.get('/api/orders').then(r => setOrders(r.data)).finally(() => setLoading(false));
  };

  useEffect(() => { fetchOrders(); }, []);

  const updateStatus = async (id: string, status: string) => {
    await axios.put(`/api/orders/${id}`, { orderStatus: status });
    toast.success(`Order marked as ${status}`);
    setSelected((p: any) => p ? { ...p, orderStatus: status } : null);
    fetchOrders();
  };

  const filtered = filterStatus ? orders.filter(o => o.orderStatus === filterStatus) : orders;

  return (
    <AdminLayout>
      <div className="space-y-4">
        {/* Filter */}
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setFilterStatus('')} className={`px-3 py-1.5 text-xs font-semibold border transition-all ${!filterStatus ? 'bg-[#1B2A6B] text-white border-[#1B2A6B]' : 'border-gray-300 hover:border-[#1B2A6B]'}`}>
            All ({orders.length})
          </button>
          {STATUSES.map(s => (
            <button key={s} onClick={() => setFilterStatus(s)} className={`px-3 py-1.5 text-xs font-semibold border transition-all ${filterStatus === s ? 'bg-[#1B2A6B] text-white border-[#1B2A6B]' : 'border-gray-300 hover:border-[#1B2A6B]'}`}>
              {s} ({orders.filter(o => o.orderStatus === s).length})
            </button>
          ))}
        </div>

        <div className="bg-white shadow-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-[#1B2A6B] text-white">
                <tr>
                  <th className="px-4 py-3 text-left">Order ID</th>
                  <th className="px-4 py-3 text-left">Customer</th>
                  <th className="px-4 py-3 text-left">Items</th>
                  <th className="px-4 py-3 text-left">Total</th>
                  <th className="px-4 py-3 text-left">Payment</th>
                  <th className="px-4 py-3 text-left">Status</th>
                  <th className="px-4 py-3 text-left">Date</th>
                  <th className="px-4 py-3 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {loading ? (
                  <tr><td colSpan={8} className="text-center py-10 text-gray-400">Loading orders...</td></tr>
                ) : filtered.map((o) => (
                  <tr key={o._id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-mono font-bold text-xs text-[#1B2A6B]">
                      #{o._id.slice(-8).toUpperCase()}
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-medium">{o.user?.name || o.shippingAddress?.fullName}</p>
                      <p className="text-xs text-gray-400">{o.shippingAddress?.city}, {o.shippingAddress?.state}</p>
                    </td>
                    <td className="px-4 py-3 text-gray-600">{o.items.length} items</td>
                    <td className="px-4 py-3 font-semibold">₹{o.total.toLocaleString('en-IN')}</td>
                    <td className="px-4 py-3">
                      <div>
                        <span className="text-xs uppercase font-medium">{o.paymentMethod}</span>
                        <br />
                        <span className={`text-xs ${o.paymentStatus === 'paid' ? 'text-green-600' : 'text-yellow-600'}`}>{o.paymentStatus}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={o.orderStatus}
                        onChange={(e) => updateStatus(o._id, e.target.value)}
                        className={`text-xs font-semibold px-2 py-1 border-0 cursor-pointer focus:outline-none rounded-full ${STATUS_COLORS[o.orderStatus]}`}
                      >
                        {STATUSES.map(s => <option key={s}>{s}</option>)}
                      </select>
                    </td>
                    <td className="px-4 py-3 text-xs text-gray-400">
                      {new Date(o.createdAt).toLocaleDateString('en-IN')}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <button onClick={() => setSelected(o)} className="p-2 hover:bg-blue-50 hover:text-blue-600 transition-colors rounded">
                        <FiEye size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {!loading && filtered.length === 0 && (
              <p className="text-center text-gray-400 py-10">No orders found.</p>
            )}
          </div>
        </div>
      </div>

      {/* Order Detail Modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-luxury-lg">
            <div className="flex items-center justify-between p-5 border-b bg-[#1B2A6B] text-white">
              <div>
                <h3 className="font-display font-bold">Order #{selected._id.slice(-8).toUpperCase()}</h3>
                <p className="text-xs text-gray-300">{new Date(selected.createdAt).toLocaleString('en-IN')}</p>
              </div>
              <button onClick={() => setSelected(null)}><FiX size={20} /></button>
            </div>
            <div className="p-5 space-y-4">
              {/* Status */}
              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold text-gray-600">Status:</span>
                <select
                  value={selected.orderStatus}
                  onChange={(e) => updateStatus(selected._id, e.target.value)}
                  className="input-field py-1.5 text-sm w-auto"
                >
                  {STATUSES.map(s => <option key={s}>{s}</option>)}
                </select>
              </div>

              {/* Customer */}
              <div className="bg-gray-50 p-3">
                <p className="text-xs font-bold text-gray-500 uppercase mb-1">Customer</p>
                <p className="font-semibold">{selected.user?.name || selected.shippingAddress?.fullName}</p>
                <p className="text-sm text-gray-500">{selected.user?.email}</p>
              </div>

              {/* Shipping */}
              <div className="bg-gray-50 p-3">
                <p className="text-xs font-bold text-gray-500 uppercase mb-1">Shipping Address</p>
                <p className="text-sm">{selected.shippingAddress?.fullName}</p>
                <p className="text-sm text-gray-500">{selected.shippingAddress?.address}, {selected.shippingAddress?.city}, {selected.shippingAddress?.state} – {selected.shippingAddress?.pincode}</p>
                <p className="text-sm text-gray-500">📞 {selected.shippingAddress?.phone}</p>
              </div>

              {/* Items */}
              <div>
                <p className="text-xs font-bold text-gray-500 uppercase mb-2">Items Ordered</p>
                <div className="space-y-2">
                  {selected.items.map((item: any, i: number) => (
                    <div key={i} className="flex items-center gap-3 border-b pb-2">
                      {item.image && <img src={item.image} alt={item.name} className="w-12 h-14 object-cover" />}
                      <div className="flex-1">
                        <p className="font-medium text-sm">{item.name}</p>
                        <p className="text-xs text-gray-400">{item.size} · {item.color} · Qty: {item.quantity}</p>
                      </div>
                      <p className="font-semibold text-sm">₹{(item.price * item.quantity).toLocaleString('en-IN')}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Summary */}
              <div className="bg-[#F8F9FC] p-3 text-sm space-y-1">
                <div className="flex justify-between"><span className="text-gray-500">Subtotal</span><span>₹{selected.subtotal?.toLocaleString('en-IN')}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Shipping</span><span>{selected.shippingCharge ? `₹${selected.shippingCharge}` : 'FREE'}</span></div>
                <div className="flex justify-between font-bold border-t pt-1 mt-1"><span>Total</span><span className="text-[#1B2A6B]">₹{selected.total?.toLocaleString('en-IN')}</span></div>
                <div className="flex justify-between text-xs text-gray-400 pt-1">
                  <span>Payment: {selected.paymentMethod?.toUpperCase()}</span>
                  <span className={selected.paymentStatus === 'paid' ? 'text-green-600' : 'text-yellow-600'}>{selected.paymentStatus}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
