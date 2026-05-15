'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Logo from '@/components/ui/Logo';
import toast from 'react-hot-toast';
import { FiEye, FiEyeOff, FiMail, FiLock } from 'react-icons/fi';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const res = await signIn('credentials', { email, password, redirect: false });
    setLoading(false);
    if (res?.ok) {
      toast.success('Welcome back!');
      router.push('/');
    } else {
      toast.error('Invalid email or password');
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FC] flex">
      {/* Left decorative panel */}
      <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-[#1B2A6B] to-[#0e1530] flex-col items-center justify-center p-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          {Array.from({ length: 40 }).map((_, i) => (
  <span
    key={i}
    className="absolute text-white text-4xl font-display"
    style={{
      top: `${(i * 7) % 100}%`,
      left: `${(i * 13) % 100}%`
    }}
  >
    ◆
  </span>
))}
        </div>
        <div className="relative z-10 text-center">
          <Logo variant="light" size="lg" />
          <p className="text-gray-300 mt-6 text-lg max-w-xs leading-relaxed font-body">
            Your gateway to premium fashion. Sign in to explore exclusive collections.
          </p>
          <div className="mt-12 flex flex-col gap-4">
            {['Premium fabrics, expert craftsmanship', '15+ years of fashion excellence', 'Trusted by 10,000+ customers'].map((t) => (
              <div key={t} className="flex items-center gap-3 text-gray-400 text-sm">
                <span className="text-[#C8102E]">✦</span> {t}
              </div>
            ))}
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#C8102E] to-transparent" />
      </div>

      {/* Right form */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="lg:hidden mb-8 flex justify-center">
            <Logo size="md" />
          </div>

          <div className="bg-white shadow-luxury p-8 sm:p-10">
            <h1 className="font-display text-2xl font-bold text-[#1B2A6B] mb-1">Welcome Back</h1>
            <p className="text-gray-500 text-sm mb-8">Sign in to your account to continue</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide block mb-1.5">Email</label>
                <div className="relative">
                  <FiMail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="you@example.com"
                    className="w-full border border-gray-300 py-3 pl-12 pr-4 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide block mb-1.5">Password</label>
                <div className="relative">
                  <FiLock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type={showPw ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="••••••••"
                    className="w-full border border-gray-300 py-3 pl-12 pr-12 focus:outline-none"
                  />
                  <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                    {showPw ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#1B2A6B] text-white py-3.5 font-bold tracking-widest text-sm uppercase hover:bg-[#C8102E] transition-colors disabled:opacity-60"
              >
                {loading ? 'SIGNING IN...' : 'SIGN IN'}
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-gray-500">
                Don&apos;t have an account?{' '}
                <Link href="/signup" className="text-[#C8102E] font-semibold hover:underline">
                  Create Account
                </Link>
              </p>
            </div>

            <div className="mt-4 pt-4 border-t text-center">
              <p className="text-xs text-gray-400">Admin? Use your admin credentials above.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
