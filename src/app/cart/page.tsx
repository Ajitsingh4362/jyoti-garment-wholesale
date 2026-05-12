'use client';

import { useCartStore } from '@/lib/cartStore';
import StoreLayout from '@/components/layout/StoreLayout';
import Image from 'next/image';
import Link from 'next/link';
import { FiMinus, FiPlus, FiTrash2, FiArrowLeft, FiShoppingBag } from 'react-icons/fi';

export default function CartPage() {
  const { items, removeItem, updateQuantity, totalPrice, totalItems } = useCartStore();

  const shipping = totalPrice() >= 999 ? 0 : 99;
  const grandTotal = totalPrice() + shipping;

  if (items.length === 0) {
    return (
      <StoreLayout>
        <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
          <FiShoppingBag size={64} className="text-gray-200 mb-4" />
          <h2 className="font-display text-2xl font-bold text-[#1B2A6B] mb-2">Your Cart is Empty</h2>
          <p className="text-gray-500 mb-8">Looks like you haven&apos;t added anything yet.</p>
          <Link href="/shop" className="btn-navy">Continue Shopping</Link>
        </div>
      </StoreLayout>
    );
  }

  return (
    <StoreLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <h1 className="font-display text-3xl font-bold text-[#1B2A6B] mb-8">
          Shopping Cart <span className="text-gray-400 text-xl font-normal">({totalItems()} items)</span>
        </h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div key={`${item.id}-${item.size}-${item.color}`} className="flex gap-4 bg-white p-4 shadow-card">
                <div className="relative w-24 h-32 flex-shrink-0">
                  <Image src={item.image || 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=200'} alt={item.name} fill className="object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-[#1B2A6B] text-sm sm:text-base line-clamp-2">{item.name}</h3>
                  <div className="flex gap-3 text-xs text-gray-500 mt-1">
                    <span>Size: {item.size}</span>
                    <span>Color: {item.color}</span>
                  </div>
                  <p className="font-bold text-[#1B2A6B] mt-1">
                    ₹{(item.discountPrice || item.price).toLocaleString('en-IN')}
                  </p>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center border">
                      <button onClick={() => updateQuantity(item.id, item.size, item.color, item.quantity - 1)} className="w-8 h-8 flex items-center justify-center hover:bg-gray-100">
                        <FiMinus size={12} />
                      </button>
                      <span className="w-10 text-center text-sm font-semibold">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.size, item.color, item.quantity + 1)} className="w-8 h-8 flex items-center justify-center hover:bg-gray-100">
                        <FiPlus size={12} />
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(item.id, item.size, item.color)}
                      className="text-[#C8102E] hover:text-red-700 transition-colors"
                    >
                      <FiTrash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}

            <Link href="/shop" className="flex items-center gap-2 text-sm text-[#1B2A6B] font-semibold hover:text-[#C8102E] transition-colors">
              <FiArrowLeft size={16} /> Continue Shopping
            </Link>
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white shadow-card p-6 sticky top-24">
              <h3 className="font-display font-bold text-[#1B2A6B] text-lg mb-6 pb-4 border-b">Order Summary</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Subtotal ({totalItems()} items)</span>
                  <span className="font-semibold">₹{totalPrice().toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Shipping</span>
                  <span className={shipping === 0 ? 'text-green-600 font-semibold' : 'font-semibold'}>
                    {shipping === 0 ? 'FREE' : `₹${shipping}`}
                  </span>
                </div>
                {shipping > 0 && (
                  <p className="text-xs text-gray-400">Add ₹{(999 - totalPrice()).toLocaleString('en-IN')} more for free shipping</p>
                )}
                <div className="border-t pt-3 flex justify-between font-bold text-base">
                  <span>Total</span>
                  <span className="text-[#1B2A6B]">₹{grandTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>
              <Link href="/checkout" className="block w-full text-center bg-[#C8102E] text-white py-4 font-bold tracking-wide text-sm uppercase mt-6 hover:bg-[#a00d24] transition-colors">
                Proceed to Checkout
              </Link>
              <div className="mt-4 flex items-center justify-center gap-4 text-xs text-gray-400">
                <span>🔒 Secure Checkout</span>
                <span>•</span>
                <span>SSL Encrypted</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </StoreLayout>
  );
}
