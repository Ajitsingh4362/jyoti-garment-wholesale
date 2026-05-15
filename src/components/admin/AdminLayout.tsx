'use client';

import { useSession } from 'next-auth/react';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { signOut } from 'next-auth/react';
import { FiGrid, FiPackage, FiShoppingCart, FiUsers, FiLogOut, FiMenu, FiX, FiChevronRight, FiTag, FiSettings } from 'react-icons/fi';

const navItems = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: FiGrid },
  { href: '/admin/products', label: 'Products', icon: FiPackage },
  { href: '/admin/orders', label: 'Orders', icon: FiShoppingCart },
  { href: '/admin/coupons', label: 'Coupons', icon: FiTag },
  { href: '/admin/users', label: 'Users', icon: FiUsers },
  { href: '/admin/settings', label: 'Settings / MOQ', icon: FiSettings },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (status === 'unauthenticated') router.push('/login');
    if (status === 'authenticated' && (session?.user as any)?.role !== 'admin') router.push('/');
  }, [session, status]);

  if (status === 'loading') return (
    <div className="min-h-screen flex items-center justify-center bg-[#0e1530]">
      <div className="text-white text-xl animate-pulse font-display">Loading Admin...</div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F0F2F8] flex">
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#0e1530] text-white flex flex-col transform transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
        <div className="p-5 border-b border-white/10">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[#C8102E] flex items-center justify-center font-bold text-white text-lg font-display">JG</div>
            <div>
              <p className="font-bold text-white text-sm">JYOTI GARMENTS</p>
              <p className="text-[10px] text-[#C8102E] font-bold tracking-widest">WHOLESALE ADMIN</p>
            </div>
          </div>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link key={item.href} href={item.href} onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 text-sm font-medium transition-all ${active ? 'bg-[#C8102E] text-white' : 'text-gray-400 hover:text-white hover:bg-white/10'}`}>
                <item.icon size={18} />
                {item.label}
                {active && <FiChevronRight size={14} className="ml-auto" />}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-white/10">
          <p className="text-xs text-gray-400 px-4 mb-1">Signed in as</p>
          <p className="text-sm font-bold text-white px-4 mb-3 truncate">{session?.user?.name}</p>
          <Link href="/" className="flex items-center gap-2 px-4 py-2 text-sm text-gray-400 hover:text-white mb-1">← View Store</Link>
          <button onClick={() => signOut({ callbackUrl: '/' })} className="flex items-center gap-2 px-4 py-2 text-sm text-gray-400 hover:text-[#C8102E] w-full">
            <FiLogOut size={16} /> Sign Out
          </button>
        </div>
      </aside>

      {sidebarOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
        <header className="bg-white shadow-sm px-4 sm:px-6 py-4 flex items-center justify-between sticky top-0 z-30">
          <button className="lg:hidden text-[#1B2A6B]" onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
          <h1 className="font-display font-bold text-[#1B2A6B] text-lg">
            {navItems.find(n => n.href === pathname)?.label || 'Admin'}
          </h1>
          <span className="text-xs text-gray-400 hidden sm:block">JYOTI GARMENTS Wholesale</span>
        </header>
        <main className="flex-1 p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}
