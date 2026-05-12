'use client';

import { useEffect, useState } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import axios from 'axios';
import toast from 'react-hot-toast';
import { FiPlus, FiTrash2, FiTag } from 'react-icons/fi';

export default function AdminCouponsPage() {
  const [coupons, setCoupons] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    code: '', type: 'percent', value: '', minOrder: '0',
    maxUses: '100', expiresAt: '', active: true,
  });

  const fetchCoupons = () => {
    setLoading(true);
    axios.get('/api/coupons').then(r => setCoupons(r.data)).finally(() => setLoading(false));
  };

  useEffect(() => { fetchCoupons(); }, []);

  const createCoupon = async () => {
    if (!form.code || !form.value || !form.expiresAt) {
      toast.error('Fill all required fields'); return;
    }
    try {
      await axios.put('/api/coupons', {
        ...form,
        code: form.code.toUpperCase(),
        value: Number(form.value),
        minOrder: Number(form.minOrder),
        maxUses: Number(form.maxUses),
      });
      toast.success('Coupon created!');
      setShowForm(false);
      setForm({ code: '', type: 'percent', value: '', minOrder: '0', maxUses: '100', expiresAt: '', active: true });
      fetchCoupons();
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Failed');
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-500">{coupons.length} coupons total</p>
          <button onClick={() => setShowForm(!showForm)} className="btn-navy flex items-center gap-2 text-sm">
            <FiPlus size={16} /> Create Coupon
          </button>
        </div>

        {/* Create Form */}
        {showForm && (
          <div className="bg-white shadow-card p-6">
            <h3 className="font-display font-bold text-[#1B2A6B] mb-4">New Coupon</h3>
            <div className="grid sm:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase mb-1.5 block">Code *</label>
                <input value={form.code} onChange={e => setForm(p => ({ ...p, code: e.target.value.toUpperCase() }))} placeholder="JYOTI10" className="input-field uppercase" />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase mb-1.5 block">Type</label>
                <select value={form.type} onChange={e => setForm(p => ({ ...p, type: e.target.value }))} className="input-field bg-white">
                  <option value="percent">Percentage (%)</option>
                  <option value="flat">Flat Amount (₹)</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase mb-1.5 block">Value *</label>
                <input type="number" value={form.value} onChange={e => setForm(p => ({ ...p, value: e.target.value }))} placeholder={form.type === 'percent' ? '10 (for 10%)' : '100 (for ₹100)'} className="input-field" />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase mb-1.5 block">Min Order (₹)</label>
                <input type="number" value={form.minOrder} onChange={e => setForm(p => ({ ...p, minOrder: e.target.value }))} className="input-field" />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase mb-1.5 block">Max Uses</label>
                <input type="number" value={form.maxUses} onChange={e => setForm(p => ({ ...p, maxUses: e.target.value }))} className="input-field" />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase mb-1.5 block">Expires On *</label>
                <input type="date" value={form.expiresAt} onChange={e => setForm(p => ({ ...p, expiresAt: e.target.value }))} className="input-field" />
              </div>
            </div>
            <div className="flex gap-3 mt-4">
              <button onClick={createCoupon} className="btn-navy text-sm">Create Coupon</button>
              <button onClick={() => setShowForm(false)} className="btn-outline text-sm">Cancel</button>
            </div>
          </div>
        )}

        {/* Table */}
        <div className="bg-white shadow-card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-[#1B2A6B] text-white">
              <tr>
                <th className="px-4 py-3 text-left">Code</th>
                <th className="px-4 py-3 text-left">Type</th>
                <th className="px-4 py-3 text-left">Value</th>
                <th className="px-4 py-3 text-left">Min Order</th>
                <th className="px-4 py-3 text-left">Used / Max</th>
                <th className="px-4 py-3 text-left">Expires</th>
                <th className="px-4 py-3 text-left">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {loading ? (
                <tr><td colSpan={7} className="text-center py-10 text-gray-400">Loading...</td></tr>
              ) : coupons.map(c => (
                <tr key={c._id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-mono font-bold text-[#C8102E] flex items-center gap-2">
                    <FiTag size={14} /> {c.code}
                  </td>
                  <td className="px-4 py-3 capitalize">{c.type}</td>
                  <td className="px-4 py-3 font-semibold">
                    {c.type === 'percent' ? `${c.value}%` : `₹${c.value}`}
                  </td>
                  <td className="px-4 py-3">₹{c.minOrder}</td>
                  <td className="px-4 py-3">{c.usedCount} / {c.maxUses}</td>
                  <td className="px-4 py-3 text-xs text-gray-500">
                    {new Date(c.expiresAt).toLocaleDateString('en-IN')}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-xs font-bold px-2 py-1 rounded-full ${c.active && new Date() < new Date(c.expiresAt) ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {c.active && new Date() < new Date(c.expiresAt) ? 'Active' : 'Expired'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!loading && coupons.length === 0 && (
            <p className="text-center text-gray-400 py-10">No coupons yet. Create one above.</p>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
