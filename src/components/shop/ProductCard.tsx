'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { FiShoppingBag, FiStar } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { useCartStore } from '@/lib/cartStore';
import toast from 'react-hot-toast';

interface ProductCardProps {
  product: {
    _id: string;
    name: string;
    slug: string;
    price: number;
    discountPrice?: number;
    images: string[];
    category: string;
    ratings: number;
    numReviews: number;
    sizes: string[];
    colors: string[];
    stock: number;
    moq?: number;
    newArrival?: boolean;
    featured?: boolean;
  };
}

export default function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);
  const moq = product.moq || 12;

  const discount = product.discountPrice
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : 0;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    if (product.stock === 0) return;
    addItem({
      id: product._id,
      name: product.name,
      price: product.price,
      discountPrice: product.discountPrice,
      image: product.images[0],
      size: product.sizes[0] || 'Free Size',
      color: product.colors[0] || 'Default',
      quantity: moq,
      stock: product.stock,
    });
    toast.success(`Added ${moq} pcs to cart!`);
  };

  const waMessage = encodeURIComponent(`Hello! I'm interested in wholesale order for: ${product.name}. Please share pricing and availability.`);

  return (
    <Link href={`/shop/${product.slug}`} className="group product-card block">
      <div className="relative overflow-hidden bg-gray-50">
        <div className="relative aspect-[3/4] overflow-hidden">
          <Image
            src={product.images[0] || 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=400'}
            alt={product.name}
            fill
            className="product-image object-cover transition-transform duration-500"
            sizes="(max-width: 768px) 50vw, 25vw"
          />

          {/* Badges */}
          {discount > 0 && (
            <span className="absolute top-3 left-3 bg-[#C8102E] text-white text-xs font-bold px-2 py-1 z-10">
              -{discount}%
            </span>
          )}
          {product.newArrival && !discount && (
            <span className="absolute top-3 left-3 bg-[#1B2A6B] text-white text-xs font-bold px-2 py-1 z-10">NEW</span>
          )}
          {product.stock === 0 && (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center z-10">
              <span className="bg-white text-[#1B2A6B] text-xs font-bold px-3 py-1">OUT OF STOCK</span>
            </div>
          )}

          {/* MOQ Badge */}
          <div className="absolute top-3 right-3 bg-[#D4AF37] text-[#0e1530] text-xs font-bold px-2 py-1 z-10">
            MOQ: {moq}
          </div>

          {/* Hover actions */}
          <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 p-3 flex gap-2">
            <button onClick={handleQuickAdd} disabled={product.stock === 0}
              className="flex-1 bg-[#1B2A6B] text-white text-xs font-semibold py-2.5 flex items-center justify-center gap-1.5 hover:bg-[#C8102E] transition-colors disabled:opacity-50">
              <FiShoppingBag size={13} /> Add to Cart
            </button>
            <a href={`https://wa.me/917870863410?text=${waMessage}`}
              target="_blank" rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="w-10 bg-[#25D366] text-white flex items-center justify-center hover:bg-[#1ea855] transition-colors">
              <FaWhatsapp size={16} />
            </a>
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="pt-3 pb-1">
        <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">{product.category}</p>
        <h3 className="text-sm font-semibold text-[#1B2A6B] group-hover:text-[#C8102E] transition-colors line-clamp-1">
          {product.name}
        </h3>
        {product.numReviews > 0 && (
          <div className="flex items-center gap-1 mt-1">
            <div className="flex">
              {[1,2,3,4,5].map((s) => (
                <FiStar key={s} size={10} className={s <= Math.round(product.ratings) ? 'fill-amber-400 text-amber-400' : 'text-gray-300'} />
              ))}
            </div>
            <span className="text-xs text-gray-400">({product.numReviews})</span>
          </div>
        )}
        <div className="flex items-center gap-2 mt-1.5">
          <span className="font-bold text-[#1B2A6B]">
            ₹{(product.discountPrice || product.price).toLocaleString('en-IN')}
          </span>
          {product.discountPrice && (
            <span className="text-xs text-gray-400 line-through">₹{product.price.toLocaleString('en-IN')}</span>
          )}
          <span className="text-xs text-gray-400">/ pc</span>
        </div>
        <p className="text-xs text-[#D4AF37] font-semibold mt-0.5">
          Min. {moq} pcs = ₹{((product.discountPrice || product.price) * moq).toLocaleString('en-IN')}
        </p>
      </div>
    </Link>
  );
}
