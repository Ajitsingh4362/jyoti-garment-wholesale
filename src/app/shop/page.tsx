'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import StoreLayout from '@/components/layout/StoreLayout';
import ProductCard from '@/components/shop/ProductCard';
import axios from 'axios';
import { FiFilter, FiX } from 'react-icons/fi';

const CATEGORIES = ['Jackets','Shirts','T-Shirts','Jeans','Kurtas','Ethnic Wear','Casual Wear','Winter Wear','Sportswear','Men','Kids'];

function ShopContent() {
  const searchParams = useSearchParams();
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [filterOpen, setFilterOpen] = useState(false);
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    minPrice: '',
    maxPrice: '',
    search: searchParams.get('search') || '',
    featured: searchParams.get('featured') || '',
    newArrival: searchParams.get('newArrival') || '',
  });

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filters.category) params.set('category', filters.category);
      if (filters.minPrice) params.set('minPrice', filters.minPrice);
      if (filters.maxPrice) params.set('maxPrice', filters.maxPrice);
      if (filters.search) params.set('search', filters.search);
      if (filters.featured) params.set('featured', filters.featured);
      if (filters.newArrival) params.set('newArrival', filters.newArrival);
      params.set('page', page.toString());
      const res = await axios.get(`/api/products?${params}`);
      setProducts(res.data.products);
      setTotal(res.data.total);
      setPages(res.data.pages);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProducts(); }, [filters, page]);

  const FilterPanel = () => (
    <div className="space-y-6">
      <div>
        <h4 className="font-bold text-[#1B2A6B] text-sm uppercase tracking-wide mb-3">Category</h4>
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm cursor-pointer">
            <input type="radio" name="cat" checked={!filters.category} onChange={() => setFilters(p => ({ ...p, category: '' }))} className="accent-[#C8102E]" />
            All Products
          </label>
          {CATEGORIES.map((c) => (
            <label key={c} className="flex items-center gap-2 text-sm cursor-pointer">
              <input type="radio" name="cat" checked={filters.category === c} onChange={() => setFilters(p => ({ ...p, category: c }))} className="accent-[#C8102E]" />
              {c}
            </label>
          ))}
        </div>
      </div>
      <div>
        <h4 className="font-bold text-[#1B2A6B] text-sm uppercase tracking-wide mb-3">Price Range (per pc)</h4>
        <div className="flex gap-2">
          <input type="number" placeholder="Min ₹" value={filters.minPrice} onChange={(e) => setFilters(p => ({ ...p, minPrice: e.target.value }))} className="input-field text-sm py-2 w-full" />
          <input type="number" placeholder="Max ₹" value={filters.maxPrice} onChange={(e) => setFilters(p => ({ ...p, maxPrice: e.target.value }))} className="input-field text-sm py-2 w-full" />
        </div>
      </div>
      <div>
        <h4 className="font-bold text-[#1B2A6B] text-sm uppercase tracking-wide mb-3">Filter By</h4>
        <label className="flex items-center gap-2 text-sm cursor-pointer mb-2">
          <input type="checkbox" checked={filters.newArrival === 'true'} onChange={(e) => setFilters(p => ({ ...p, newArrival: e.target.checked ? 'true' : '' }))} className="accent-[#C8102E]" />
          New Arrivals
        </label>
        <label className="flex items-center gap-2 text-sm cursor-pointer">
          <input type="checkbox" checked={filters.featured === 'true'} onChange={(e) => setFilters(p => ({ ...p, featured: e.target.checked ? 'true' : '' }))} className="accent-[#C8102E]" />
          Featured
        </label>
      </div>
      <button onClick={() => setFilters({ category: '', minPrice: '', maxPrice: '', search: '', featured: '', newArrival: '' })} className="text-sm text-[#C8102E] font-semibold">
        Clear Filters
      </button>
    </div>
  );

  return (
    <StoreLayout>
      <div className="bg-[#1B2A6B] text-white py-10 px-4">
        <div className="max-w-7xl mx-auto">
          <p className="text-[#C8102E] text-xs font-bold tracking-[0.3em] uppercase mb-2">Wholesale Collection</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold">
            {filters.category || filters.search ? (filters.category || `"${filters.search}"`) : 'All Products'}
          </h1>
          <p className="text-gray-400 text-sm mt-1">{total} products · Min. Order: 1 Dozen per style</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex gap-8">
          <aside className="hidden lg:block w-56 flex-shrink-0">
            <FilterPanel />
          </aside>
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6 pb-4 border-b">
              <button onClick={() => setFilterOpen(!filterOpen)} className="lg:hidden flex items-center gap-2 text-sm font-semibold text-[#1B2A6B]">
                <FiFilter size={16} /> Filters
              </button>
              <span className="text-sm text-gray-500">{total} products found</span>
            </div>

            {filterOpen && (
              <div className="lg:hidden mb-6 p-4 bg-gray-50 border">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-semibold">Filters</h3>
                  <button onClick={() => setFilterOpen(false)}><FiX /></button>
                </div>
                <FilterPanel />
              </div>
            )}

            {loading ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
                {[1,2,3,4,5,6].map(i => (
                  <div key={i} className="space-y-3">
                    <div className="skeleton aspect-[3/4]" />
                    <div className="skeleton h-4 w-3/4" />
                    <div className="skeleton h-4 w-1/2" />
                  </div>
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-4xl mb-4">📦</p>
                <h3 className="font-display text-xl font-bold text-[#1B2A6B] mb-2">No products found</h3>
                <p className="text-gray-500 text-sm">Try adjusting your filters.</p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
                  {products.map((p) => <ProductCard key={p._id} product={p} />)}
                </div>
                {pages > 1 && (
                  <div className="flex justify-center gap-2 mt-10">
                    {Array.from({ length: pages }).map((_, i) => (
                      <button key={i} onClick={() => setPage(i + 1)}
                        className={`w-10 h-10 text-sm font-semibold transition-colors ${page === i + 1 ? 'bg-[#1B2A6B] text-white' : 'border border-gray-300 text-gray-600 hover:border-[#1B2A6B]'}`}>
                        {i + 1}
                      </button>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </StoreLayout>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="skeleton w-32 h-8" /></div>}>
      <ShopContent />
    </Suspense>
  );
}
