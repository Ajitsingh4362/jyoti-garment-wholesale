'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import StoreLayout from '@/components/layout/StoreLayout';
import ProductCard from '@/components/shop/ProductCard';
import axios from 'axios';
import Link from 'next/link';
import { FiHeart } from 'react-icons/fi';

export default function WishlistPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === 'unauthenticated') { router.push('/login'); return; }
    if (status === 'authenticated') {
      axios.get('/api/wishlist').then(r => setProducts(r.data)).finally(() => setLoading(false));
    }
  }, [status]);

  return (
    <StoreLayout>
      <div className="bg-[#1B2A6B] text-white py-10 px-4">
        <div className="max-w-7xl mx-auto">
          <p className="text-[#C8102E] text-xs font-bold tracking-[0.3em] uppercase mb-2">Your Saved Items</p>
          <h1 className="font-display text-3xl font-bold flex items-center gap-3">
            <FiHeart size={28} className="text-[#C8102E]" /> My Wishlist
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {[1,2,3,4].map(i => (
              <div key={i} className="space-y-3">
                <div className="skeleton aspect-[3/4]" />
                <div className="skeleton h-4 w-3/4" />
                <div className="skeleton h-4 w-1/2" />
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20">
            <FiHeart size={64} className="mx-auto text-gray-200 mb-4" />
            <h3 className="font-display text-xl font-bold text-[#1B2A6B] mb-2">Your wishlist is empty</h3>
            <p className="text-gray-500 mb-6">Save products you love to come back to them later.</p>
            <Link href="/shop" className="btn-navy">Browse Products</Link>
          </div>
        ) : (
          <>
            <p className="text-sm text-gray-500 mb-6">{products.length} saved item{products.length !== 1 ? 's' : ''}</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {products.map((p: any) => <ProductCard key={p._id} product={p} />)}
            </div>
          </>
        )}
      </div>
    </StoreLayout>
  );
}
