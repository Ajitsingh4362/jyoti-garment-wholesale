'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';
import { useCartStore } from '@/lib/cartStore';
import Logo from '@/components/ui/Logo';
import { FiShoppingBag, FiUser, FiSearch, FiMenu, FiX, FiPhone, FiChevronDown, FiLogOut, FiPackage } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

const categories = [
  { label: 'Jackets', href: '/shop?category=Jackets' },
  { label: 'Shirts', href: '/shop?category=Shirts' },
  { label: 'T-Shirts', href: '/shop?category=T-Shirts' },
  { label: 'Jeans', href: '/shop?category=Jeans' },
  { label: 'Kurtas', href: '/shop?category=Kurtas' },
  { label: 'Winter Wear', href: '/shop?category=Winter+Wear' },
  { label: 'Kids', href: '/shop?category=Kids' },
];

export default function Header() {
  const { data: session } = useSession();
  const totalItems = useCartStore((s) => s.totalItems);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/shop?search=${encodeURIComponent(searchQuery.trim())}`;
      setSearchOpen(false);
    }
  };

  return (
    <>
      {/* Top bar */}
      <div className="bg-[#0e1530] text-white py-2 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-gray-400">
              <FiPhone size={11} className="text-[#C8102E]" />
              +91 78708 63410
            </span>
            <span className="text-gray-400">📍 Ludhiana, Punjab — Factory Direct</span>
          </div>
          <div className="flex items-center gap-4 text-gray-400">
            <span className="text-[#D4AF37] font-semibold">Minimum Order: 1 Dozen (12 Pcs)</span>
            <Link href="/about" className="hover:text-white transition-colors">About</Link>
            <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-luxury' : 'bg-white border-b border-gray-100'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 md:h-20 gap-4">
            {/* Mobile menu */}
            <button className="md:hidden text-[#1B2A6B] p-1" onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>

            {/* Logo */}
            <Logo size="sm" />

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-6 flex-1 justify-center">
              <Link href="/" className="text-sm font-semibold text-[#1B2A6B] hover:text-[#C8102E] transition-colors">Home</Link>
              <div className="relative group">
                <button className="flex items-center gap-1 text-sm font-semibold text-[#1B2A6B] hover:text-[#C8102E] transition-colors">
                  Products <FiChevronDown size={14} />
                </button>
                <div className="absolute top-full left-0 bg-white shadow-luxury-lg border-t-2 border-[#C8102E] py-3 min-w-[180px] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  {categories.map((c) => (
                    <Link key={c.label} href={c.href} className="block px-4 py-2 text-sm text-gray-600 hover:text-[#C8102E] hover:bg-gray-50 font-medium">
                      {c.label}
                    </Link>
                  ))}
                  <Link href="/shop" className="block px-4 py-2 text-sm font-bold text-[#1B2A6B] border-t mt-1">
                    All Products →
                  </Link>
                </div>
              </div>
              <Link href="/about" className="text-sm font-semibold text-[#1B2A6B] hover:text-[#C8102E] transition-colors">About</Link>
              <Link href="/contact" className="text-sm font-semibold text-[#1B2A6B] hover:text-[#C8102E] transition-colors">Contact</Link>
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* WhatsApp quick */}
              <a href="https://wa.me/917870863410" target="_blank" rel="noopener noreferrer"
                className="hidden sm:flex items-center gap-1.5 bg-[#25D366] text-white px-3 py-1.5 text-xs font-bold hover:bg-[#1ea855] transition-colors">
                <FaWhatsapp size={14} /> Order Now
              </a>

              <button onClick={() => setSearchOpen(true)} className="p-2 text-[#1B2A6B] hover:text-[#C8102E] transition-colors">
                <FiSearch size={20} />
              </button>

              {/* User menu */}
              <div className="relative">
                <button onClick={() => setUserMenuOpen(!userMenuOpen)} className="p-2 text-[#1B2A6B] hover:text-[#C8102E] transition-colors">
                  <FiUser size={20} />
                </button>
                {userMenuOpen && (
                  <div className="absolute right-0 top-full mt-1 bg-white shadow-luxury-lg border border-gray-100 py-2 min-w-[180px] z-50">
                    {session ? (
                      <>
                        <div className="px-4 py-2 border-b">
                          <p className="text-xs text-gray-400">Signed in as</p>
                          <p className="text-sm font-bold text-[#1B2A6B] truncate">{session.user?.name}</p>
                        </div>
                        <Link href="/orders" className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-gray-50" onClick={() => setUserMenuOpen(false)}>
                          <FiPackage size={14} /> My Orders
                        </Link>
                        {(session.user as any)?.role === 'admin' && (
                          <Link href="/admin/dashboard" className="flex items-center gap-2 px-4 py-2 text-sm text-[#C8102E] font-bold hover:bg-gray-50" onClick={() => setUserMenuOpen(false)}>
                            Admin Panel
                          </Link>
                        )}
                        <button onClick={() => { signOut(); setUserMenuOpen(false); }} className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-gray-50 w-full text-left text-gray-600">
                          <FiLogOut size={14} /> Sign Out
                        </button>
                      </>
                    ) : (
                      <>
                        <Link href="/login" className="block px-4 py-2 text-sm font-bold text-[#1B2A6B] hover:bg-gray-50" onClick={() => setUserMenuOpen(false)}>Sign In</Link>
                        <Link href="/signup" className="block px-4 py-2 text-sm hover:bg-gray-50" onClick={() => setUserMenuOpen(false)}>Create Account</Link>
                      </>
                    )}
                  </div>
                )}
              </div>

              {/* Cart */}
              <Link href="/cart" className="relative p-2 text-[#1B2A6B] hover:text-[#C8102E] transition-colors">
                <FiShoppingBag size={20} />
                {totalItems() > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#C8102E] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                    {totalItems()}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 shadow-lg">
            <div className="px-4 py-4 space-y-2">
              <Link href="/" className="block py-2 text-sm font-bold text-[#1B2A6B]" onClick={() => setMobileOpen(false)}>Home</Link>
              <Link href="/shop" className="block py-2 text-sm font-bold text-[#1B2A6B]" onClick={() => setMobileOpen(false)}>All Products</Link>
              {categories.map((c) => (
                <Link key={c.label} href={c.href} className="block py-1.5 pl-4 text-sm text-gray-500" onClick={() => setMobileOpen(false)}>{c.label}</Link>
              ))}
              <Link href="/about" className="block py-2 text-sm font-bold text-[#1B2A6B]" onClick={() => setMobileOpen(false)}>About</Link>
              <Link href="/contact" className="block py-2 text-sm font-bold text-[#1B2A6B]" onClick={() => setMobileOpen(false)}>Contact</Link>
              <a href="https://wa.me/917870863410" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 bg-[#25D366] text-white px-4 py-2.5 text-sm font-bold mt-2">
                <FaWhatsapp size={16} /> WhatsApp Order
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Search overlay */}
      {searchOpen && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-start justify-center pt-20">
          <div className="bg-white w-full max-w-2xl mx-4 shadow-luxury-lg">
            <form onSubmit={handleSearch} className="flex items-center">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search jackets, shirts, kurtas..."
                className="flex-1 px-6 py-5 text-lg text-gray-800 outline-none"
                autoFocus
              />
              <button type="submit" className="px-6 py-5 bg-[#1B2A6B] text-white hover:bg-[#C8102E] transition-colors">
                <FiSearch size={22} />
              </button>
              <button type="button" onClick={() => setSearchOpen(false)} className="px-4 py-5 text-gray-500">
                <FiX size={22} />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
