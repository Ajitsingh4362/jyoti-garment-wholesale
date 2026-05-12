'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import StoreLayout from '@/components/layout/StoreLayout';
import axios from 'axios';
import toast from 'react-hot-toast';
import { FiUser, FiMail, FiPhone, FiMapPin, FiPlus, FiSave, FiTrash2 } from 'react-icons/fi';

export default function ProfilePage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [tab, setTab] = useState<'profile' | 'addresses' | 'security'>('profile');
  const [profile, setProfile] = useState({ name: '', phone: '' });
  const [addresses, setAddresses] = useState<any[]>([]);
  const [newAddress, setNewAddress] = useState({ fullName: '', phone: '', address: '', city: '', state: '', pincode: '', isDefault: false });
  const [showAddForm, setShowAddForm] = useState(false);
  const [passwords, setPasswords] = useState({ current: '', newPw: '', confirm: '' });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (status === 'unauthenticated') router.push('/login');
    if (session?.user) {
      setProfile({ name: session.user.name || '', phone: '' });
      fetchProfile();
    }
  }, [session, status]);

  const fetchProfile = async () => {
    try {
      const { data } = await axios.get('/api/users/me');
      setProfile({ name: data.name, phone: data.phone || '' });
      setAddresses(data.addresses || []);
    } catch { }
  };

  const saveProfile = async () => {
    setSaving(true);
    try {
      await axios.put('/api/users/me', profile);
      toast.success('Profile updated!');
    } catch { toast.error('Update failed'); }
    finally { setSaving(false); }
  };

  const addAddress = async () => {
    if (!newAddress.fullName || !newAddress.address || !newAddress.city) {
      toast.error('Fill all address fields'); return;
    }
    try {
      const { data } = await axios.post('/api/users/me/address', newAddress);
      setAddresses(data.addresses);
      setNewAddress({ fullName: '', phone: '', address: '', city: '', state: '', pincode: '', isDefault: false });
      setShowAddForm(false);
      toast.success('Address added!');
    } catch { toast.error('Failed to add address'); }
  };

  const deleteAddress = async (index: number) => {
    try {
      const { data } = await axios.delete(`/api/users/me/address?index=${index}`);
      setAddresses(data.addresses);
      toast.success('Address removed');
    } catch { toast.error('Failed to remove'); }
  };

  const changePassword = async () => {
    if (!passwords.current || !passwords.newPw) { toast.error('Fill all fields'); return; }
    if (passwords.newPw !== passwords.confirm) { toast.error('Passwords do not match'); return; }
    if (passwords.newPw.length < 6) { toast.error('Min 6 characters'); return; }
    setSaving(true);
    try {
      await axios.put('/api/users/me/password', { currentPassword: passwords.current, newPassword: passwords.newPw });
      toast.success('Password changed!');
      setPasswords({ current: '', newPw: '', confirm: '' });
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Failed');
    } finally { setSaving(false); }
  };

  const tabs = [
    { id: 'profile', label: 'My Profile', icon: FiUser },
    { id: 'addresses', label: 'Addresses', icon: FiMapPin },
    { id: 'security', label: 'Security', icon: '🔒' },
  ];

  return (
    <StoreLayout>
      <div className="bg-[#1B2A6B] text-white py-10 px-4">
        <div className="max-w-5xl mx-auto flex items-center gap-4">
          <div className="w-16 h-16 bg-[#C8102E] rounded-full flex items-center justify-center text-2xl font-bold font-display">
            {session?.user?.name?.[0]?.toUpperCase()}
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold">{session?.user?.name}</h1>
            <p className="text-gray-400 text-sm">{session?.user?.email}</p>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex gap-8 flex-col md:flex-row">
          {/* Sidebar tabs */}
          <aside className="md:w-48 flex-shrink-0">
            <div className="bg-white shadow-card">
              {tabs.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id as any)}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-left transition-all border-l-4 ${tab === t.id ? 'border-[#C8102E] bg-red-50 text-[#C8102E]' : 'border-transparent text-gray-600 hover:bg-gray-50'}`}
                >
                  {typeof t.icon === 'string' ? <span>{t.icon}</span> : <t.icon size={16} />}
                  {t.label}
                </button>
              ))}
            </div>
          </aside>

          {/* Content */}
          <div className="flex-1">
            {/* Profile Tab */}
            {tab === 'profile' && (
              <div className="bg-white shadow-card p-6">
                <h3 className="font-display font-bold text-[#1B2A6B] text-lg mb-5 pb-3 border-b">Personal Information</h3>
                <div className="space-y-4 max-w-md">
                  <div>
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wide block mb-1.5">Full Name</label>
                    <div className="relative">
                      <FiUser size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input value={profile.name} onChange={e => setProfile(p => ({ ...p, name: e.target.value }))} className="input-field pl-10" placeholder="Your full name" />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wide block mb-1.5">Email</label>
                    <div className="relative">
                      <FiMail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input value={session?.user?.email || ''} disabled className="input-field pl-10 bg-gray-50 cursor-not-allowed text-gray-400" />
                    </div>
                    <p className="text-xs text-gray-400 mt-1">Email cannot be changed</p>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wide block mb-1.5">Phone</label>
                    <div className="relative">
                      <FiPhone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input value={profile.phone} onChange={e => setProfile(p => ({ ...p, phone: e.target.value }))} className="input-field pl-10" placeholder="+91 98765 43210" />
                    </div>
                  </div>
                  <button onClick={saveProfile} disabled={saving} className="btn-navy flex items-center gap-2">
                    <FiSave size={16} /> {saving ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              </div>
            )}

            {/* Addresses Tab */}
            {tab === 'addresses' && (
              <div className="bg-white shadow-card p-6">
                <div className="flex items-center justify-between mb-5 pb-3 border-b">
                  <h3 className="font-display font-bold text-[#1B2A6B] text-lg">Saved Addresses</h3>
                  <button onClick={() => setShowAddForm(!showAddForm)} className="flex items-center gap-1 text-sm font-semibold text-[#C8102E] hover:text-[#a00d24]">
                    <FiPlus size={16} /> Add New
                  </button>
                </div>

                {/* Add Form */}
                {showAddForm && (
                  <div className="bg-[#F8F9FC] p-4 mb-4 space-y-3">
                    <h4 className="font-semibold text-[#1B2A6B] text-sm">New Address</h4>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {[
                        { key: 'fullName', label: 'Full Name', placeholder: 'John Doe' },
                        { key: 'phone', label: 'Phone', placeholder: '9876543210' },
                        { key: 'address', label: 'Address', placeholder: 'House No, Street, Area', full: true },
                        { key: 'city', label: 'City', placeholder: 'Mumbai' },
                        { key: 'state', label: 'State', placeholder: 'Maharashtra' },
                        { key: 'pincode', label: 'Pincode', placeholder: '400001' },
                      ].map((f: any) => (
                        <div key={f.key} className={f.full ? 'sm:col-span-2' : ''}>
                          <label className="text-xs font-semibold text-gray-500 block mb-1">{f.label}</label>
                          <input value={(newAddress as any)[f.key]} onChange={e => setNewAddress(p => ({ ...p, [f.key]: e.target.value }))} placeholder={f.placeholder} className="input-field text-sm py-2" />
                        </div>
                      ))}
                    </div>
                    <label className="flex items-center gap-2 text-sm cursor-pointer">
                      <input type="checkbox" checked={newAddress.isDefault} onChange={e => setNewAddress(p => ({ ...p, isDefault: e.target.checked }))} className="accent-[#1B2A6B]" />
                      Set as default address
                    </label>
                    <div className="flex gap-2">
                      <button onClick={addAddress} className="btn-navy text-sm py-2">Save Address</button>
                      <button onClick={() => setShowAddForm(false)} className="btn-outline text-sm py-2">Cancel</button>
                    </div>
                  </div>
                )}

                {/* Address List */}
                {addresses.length === 0 ? (
                  <div className="text-center py-10 text-gray-400">
                    <FiMapPin size={40} className="mx-auto mb-3 text-gray-200" />
                    <p>No saved addresses yet.</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {addresses.map((addr: any, i: number) => (
                      <div key={i} className={`p-4 border-2 ${addr.isDefault ? 'border-[#1B2A6B]' : 'border-gray-100'} relative`}>
                        {addr.isDefault && (
                          <span className="absolute top-3 right-3 bg-[#1B2A6B] text-white text-xs px-2 py-0.5 font-bold">DEFAULT</span>
                        )}
                        <p className="font-semibold text-[#1B2A6B]">{addr.fullName}</p>
                        <p className="text-sm text-gray-600 mt-1">{addr.address}, {addr.city}, {addr.state} – {addr.pincode}</p>
                        <p className="text-sm text-gray-500">📞 {addr.phone}</p>
                        <button onClick={() => deleteAddress(i)} className="mt-2 flex items-center gap-1 text-xs text-red-500 hover:text-red-700">
                          <FiTrash2 size={12} /> Remove
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Security Tab */}
            {tab === 'security' && (
              <div className="bg-white shadow-card p-6">
                <h3 className="font-display font-bold text-[#1B2A6B] text-lg mb-5 pb-3 border-b">Change Password</h3>
                <div className="space-y-4 max-w-md">
                  {[
                    { key: 'current', label: 'Current Password', placeholder: '••••••••' },
                    { key: 'newPw', label: 'New Password', placeholder: 'Min 6 characters' },
                    { key: 'confirm', label: 'Confirm New Password', placeholder: 'Repeat new password' },
                  ].map((f) => (
                    <div key={f.key}>
                      <label className="text-xs font-bold text-gray-500 uppercase tracking-wide block mb-1.5">{f.label}</label>
                      <input type="password" value={(passwords as any)[f.key]} onChange={e => setPasswords(p => ({ ...p, [f.key]: e.target.value }))} placeholder={f.placeholder} className="input-field" />
                    </div>
                  ))}
                  <button onClick={changePassword} disabled={saving} className="btn-primary flex items-center gap-2">
                    🔒 {saving ? 'Updating...' : 'Change Password'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </StoreLayout>
  );
}
