'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Logo from '@/components/ui/Logo';
import toast from 'react-hot-toast';
import { FiUser, FiMail, FiLock, FiPhone } from 'react-icons/fi';
import axios from 'axios';

export default function SignupPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password !== form.confirm) {
      toast.error('Passwords do not match');
      return;
    }
    setLoading(true);
    try {
      await axios.post('/api/users', { name: form.name, email: form.email, phone: form.phone, password: form.password });
      await signIn('credentials', { email: form.email, password: form.password, redirect: false });
      toast.success('Account created! Welcome to JYOTI GARMENTS.');
      router.push('/');
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FC] flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="mb-8 flex justify-center">
          <Logo size="md" />
        </div>

        <div className="bg-white shadow-luxury p-8 sm:p-10">
          <h1 className="font-display text-2xl font-bold text-[#1B2A6B] mb-1">Create Account</h1>
          <p className="text-gray-500 text-sm mb-8">Join us for exclusive fashion & offers</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {[
              { name: 'name', label: 'Full Name', type: 'text', icon: FiUser, placeholder: 'Your full name' },
              { name: 'email', label: 'Email', type: 'email', icon: FiMail, placeholder: 'you@example.com' },
              { name: 'phone', label: 'Phone (optional)', type: 'tel', icon: FiPhone, placeholder: '+91 98765 43210' },
              { name: 'password', label: 'Password', type: 'password', icon: FiLock, placeholder: 'Min. 6 characters' },
              { name: 'confirm', label: 'Confirm Password', type: 'password', icon: FiLock, placeholder: 'Repeat password' },
            ].map((f) => (
              <div key={f.name}>
                <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide block mb-1.5">{f.label}</label>
                <div className="relative">
                  <f.icon size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                  <input
                    type={f.type}
                    name={f.name}
                    value={(form as any)[f.name]}
                    onChange={handleChange}
                    required={f.name !== 'phone'}
                    placeholder={f.placeholder}
                    className="w-full border border-gray-300 py-3 pl-14 pr-4 focus:outline-none"
                  />
                </div>
              </div>
            ))}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#C8102E] text-white py-3.5 font-bold tracking-widest text-sm uppercase hover:bg-[#a00d24] transition-colors disabled:opacity-60 mt-2"
            >
              {loading ? 'CREATING...' : 'CREATE ACCOUNT'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-500">
            Already have an account?{' '}
            <Link href="/login" className="text-[#1B2A6B] font-semibold hover:underline">Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
