'use client';

import { useEffect, useState } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import axios from 'axios';
import { FiPackage, FiShoppingCart, FiUsers, FiDollarSign, FiTrendingUp, FiClock } from 'react-icons/fi';

const STATUS_COLORS: Record<string, string> = {
  Pending: 'text-yellow-600 bg-yellow-50',
  Confirmed: 'text-blue-600 bg-blue-50',
  Shipped: 'text-purple-600 bg-purple-50',
  Delivered: 'text-green-600 bg-green-50',
  Cancelled: 'text-red-600 bg-red-50',
};

export default function DashboardPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      axios.get('/api/orders'),
      axios.get('/api/products?limit=100'),
      axios.get('/api/users'),
    ]).then(([o, p, u]) => {
      setOrders(o.data);
      setProducts(p.data.products);
      setUsers(u.data);
    }).finally(() => setLoading(false));
  }, []);

  const totalRevenue = orders.filter(o => o.paymentStatus === 'paid' || o.paymentMethod === 'cod').reduce((s, o) => s + o.total, 0);
  const pendingOrders = orders.filter(o => o.orderStatus === 'Pending').length;
  const recentOrders = orders.slice(0, 8);

  const stats = [
    { label: 'Total Revenue', value: `₹${totalRevenue.toLocaleString('en-IN')}`, icon: FiDollarSign, color: 'bg-green-500', change: '+12% this month' },
    { label: 'Total Orders', value: orders.length, icon: FiShoppingCart, color: 'bg-blue-500', change: `${pendingOrders} pending` },
    { label: 'Total Products', value: products.length, icon: FiPackage, color: 'bg-purple-500', change: 'In catalogue' },
    { label: 'Customers', value: users.length, icon: FiUsers, color: 'bg-orange-500', change: 'Registered users' },
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Stat Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-white shadow-card p-5">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 ${s.color} flex items-center justify-center`}>
                  <s.icon size={22} className="text-white" />
                </div>
                <FiTrendingUp size={14} className="text-green-500 mt-1" />
              </div>
              <p className="font-display text-2xl font-bold text-[#1B2A6B]">{loading ? '...' : s.value}</p>
              <p className="text-xs text-gray-500 mt-0.5">{s.label}</p>
              <p className="text-xs text-gray-400 mt-1">{s.change}</p>
            </div>
          ))}
        </div>

        {/* Recent Orders */}
        <div className="bg-white shadow-card p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-display font-bold text-[#1B2A6B] text-lg flex items-center gap-2">
              <FiClock size={18} /> Recent Orders
            </h3>
            <a href="/admin/orders" className="text-xs font-semibold text-[#C8102E] hover:underline">View All →</a>
          </div>

          {loading ? (
            <div className="space-y-3">
              {[1,2,3].map(i => <div key={i} className="skeleton h-12 w-full" />)}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b text-left">
                    <th className="pb-3 font-semibold text-gray-500">Order ID</th>
                    <th className="pb-3 font-semibold text-gray-500">Customer</th>
                    <th className="pb-3 font-semibold text-gray-500">Total</th>
                    <th className="pb-3 font-semibold text-gray-500">Payment</th>
                    <th className="pb-3 font-semibold text-gray-500">Status</th>
                    <th className="pb-3 font-semibold text-gray-500">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {recentOrders.map((order) => (
                    <tr key={order._id} className="hover:bg-gray-50">
                      <td className="py-3 font-mono text-xs font-bold text-[#1B2A6B]">
                        #{order._id.slice(-8).toUpperCase()}
                      </td>
                      <td className="py-3">
                        <div>
                          <p className="font-medium">{order.user?.name || 'Guest'}</p>
                          <p className="text-xs text-gray-400">{order.user?.email}</p>
                        </div>
                      </td>
                      <td className="py-3 font-semibold">₹{order.total.toLocaleString('en-IN')}</td>
                      <td className="py-3">
                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${order.paymentStatus === 'paid' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                          {order.paymentMethod === 'cod' ? 'COD' : order.paymentStatus}
                        </span>
                      </td>
                      <td className="py-3">
                        <span className={`text-xs font-medium px-2 py-1 rounded-full ${STATUS_COLORS[order.orderStatus]}`}>
                          {order.orderStatus}
                        </span>
                      </td>
                      <td className="py-3 text-xs text-gray-400">
                        {new Date(order.createdAt).toLocaleDateString('en-IN')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {orders.length === 0 && (
                <p className="text-center text-gray-400 py-8">No orders yet.</p>
              )}
            </div>
          )}
        </div>

        {/* Low stock warning */}
        {!loading && products.filter(p => p.stock < 5).length > 0 && (
          <div className="bg-red-50 border border-red-200 p-4">
            <p className="text-sm font-semibold text-red-700 mb-2">⚠️ Low Stock Alert</p>
            {products.filter(p => p.stock < 5).map(p => (
              <p key={p._id} className="text-xs text-red-600">• {p.name} — only {p.stock} left</p>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
