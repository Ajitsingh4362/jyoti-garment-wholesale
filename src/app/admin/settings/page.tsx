'use client';

import { useEffect, useState } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import axios from 'axios';
import toast from 'react-hot-toast';
import { FiSave, FiSettings } from 'react-icons/fi';

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState({
    globalMoq: 12,
    siteName: 'JYOTI GARMENTS',
    whatsapp: '917870863410',
    phone: '+91 78708 63410',
    email: 'jyotigarment@gmail.com',
    address: 'House No. 2154, Street No. 3, Kuldeep Nagar, Basti Jodhewal, Ludhiana, Punjab - 141007',
    announcement: 'Minimum Order: 1 Dozen | Factory Direct Pricing | Pan India Delivery',
    showAnnouncement: true,
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    axios.get('/api/moq').then(r => setSettings(r.data)).finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      await axios.put('/api/moq', settings);
      toast.success('Settings saved!');
    } catch { toast.error('Failed to save'); }
    finally { setSaving(false); }
  };

  if (loading) return <AdminLayout><div className="skeleton h-96 w-full" /></AdminLayout>;

  return (
    <AdminLayout>
      <div className="space-y-6 max-w-2xl">

        {/* MOQ Section */}
        <div className="bg-white shadow-card p-6">
          <h3 className="font-display font-bold text-[#1B2A6B] text-lg mb-1 flex items-center gap-2">
            <FiSettings size={20} /> Minimum Order Quantity (MOQ)
          </h3>
          <p className="text-sm text-gray-500 mb-5">This is the default minimum order quantity shown to buyers across the site.</p>

          <div className="bg-[#D4AF37]/10 border-2 border-[#D4AF37] p-5 mb-5">
            <label className="text-xs font-bold text-[#b8962e] uppercase tracking-wide block mb-2">
              ⚡ Global MOQ (Minimum Pieces per Order)
            </label>
            <div className="flex items-center gap-4">
              <input
                type="number"
                value={settings.globalMoq}
                onChange={e => setSettings(p => ({ ...p, globalMoq: Number(e.target.value) }))}
                min={1}
                className="input-field w-32 text-2xl font-bold text-center border-[#D4AF37] focus:border-[#D4AF37]"
              />
              <div>
                <p className="text-sm font-semibold text-[#1B2A6B]">pieces per style</p>
                <p className="text-xs text-gray-500">Current: {settings.globalMoq} pcs = {Math.ceil(settings.globalMoq / 12)} dozen</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-2">
            {[12, 24, 36, 48, 60, 100].map(val => (
              <button key={val} onClick={() => setSettings(p => ({ ...p, globalMoq: val }))}
                className={`py-2 text-sm font-bold border transition-all ${settings.globalMoq === val ? 'bg-[#1B2A6B] text-white border-[#1B2A6B]' : 'border-gray-200 hover:border-[#1B2A6B]'}`}>
                {val} pcs ({val/12} dz)
              </button>
            ))}
          </div>
        </div>

        {/* Announcement */}
        <div className="bg-white shadow-card p-6">
          <h3 className="font-display font-bold text-[#1B2A6B] text-lg mb-4">Announcement Bar</h3>
          <div className="space-y-4">
            <div>
              <label className="text-xs font-bold text-gray-600 uppercase mb-1.5 block">Announcement Text</label>
              <input value={settings.announcement} onChange={e => setSettings(p => ({ ...p, announcement: e.target.value }))} className="input-field" />
            </div>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={settings.showAnnouncement} onChange={e => setSettings(p => ({ ...p, showAnnouncement: e.target.checked }))} className="accent-[#1B2A6B] w-4 h-4" />
              <span className="text-sm font-medium">Show announcement bar on website</span>
            </label>
          </div>
        </div>

        {/* Contact Info */}
        <div className="bg-white shadow-card p-6">
          <h3 className="font-display font-bold text-[#1B2A6B] text-lg mb-4">Contact Information</h3>
          <div className="space-y-4">
            {[
              { key: 'phone', label: 'Phone Number', placeholder: '+91 78708 63410' },
              { key: 'whatsapp', label: 'WhatsApp Number (with country code)', placeholder: '917870863410' },
              { key: 'email', label: 'Email', placeholder: 'jyotigarment@gmail.com' },
            ].map(f => (
              <div key={f.key}>
                <label className="text-xs font-bold text-gray-600 uppercase mb-1.5 block">{f.label}</label>
                <input value={(settings as any)[f.key]} onChange={e => setSettings(p => ({ ...p, [f.key]: e.target.value }))} className="input-field" placeholder={f.placeholder} />
              </div>
            ))}
            <div>
              <label className="text-xs font-bold text-gray-600 uppercase mb-1.5 block">Full Address</label>
              <textarea value={settings.address} onChange={e => setSettings(p => ({ ...p, address: e.target.value }))} rows={3} className="input-field resize-none" />
            </div>
          </div>
        </div>

        <button onClick={handleSave} disabled={saving}
          className="btn-navy flex items-center gap-2 disabled:opacity-60 text-sm">
          <FiSave size={16} /> {saving ? 'Saving...' : 'Save All Settings'}
        </button>
      </div>
    </AdminLayout>
  );
}
