'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import StoreLayout from '@/components/layout/StoreLayout';
import { useCartStore } from '@/lib/cartStore';
import { useSession } from 'next-auth/react';
import toast from 'react-hot-toast';
import axios from 'axios';
import Link from 'next/link';
import { FiMinus, FiPlus, FiShoppingBag, FiStar, FiTruck, FiRefreshCw, FiShield, FiHeart, FiShare2 } from 'react-icons/fi';

export default function ProductDetailPage() {
  const { id } = useParams();
  const { data: session } = useSession();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [wished, setWished] = useState(false);
  const addItem = useCartStore((s) => s.addItem);

  // Review state
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [reviewLoading, setReviewLoading] = useState(false);

  useEffect(() => {
    axios.get(`/api/products/${id}`).then(res => {
      setProduct(res.data);
      setSelectedSize(res.data.sizes?.[0] || '');
      setSelectedColor(res.data.colors?.[0] || '');
    }).finally(() => setLoading(false));
  }, [id]);

  const handleAddToCart = () => {
    if (!selectedSize && product?.sizes?.length > 0) { toast.error('Please select a size'); return; }
    addItem({
      id: product._id, name: product.name, price: product.price,
      discountPrice: product.discountPrice, image: product.images[0],
      size: selectedSize || 'Free Size', color: selectedColor || 'Default',
      quantity, stock: product.stock,
    });
    toast.success('Added to cart!');
  };

  const handleWishlist = async () => {
    if (!session) { toast.error('Login to save items'); return; }
    const { data } = await axios.post('/api/wishlist', { productId: product._id });
    setWished(data.added);
    toast.success(data.added ? 'Added to wishlist!' : 'Removed from wishlist');
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success('Link copied!');
  };

  const submitReview = async () => {
    if (!session) { toast.error('Login to leave a review'); return; }
    if (!rating) { toast.error('Please select a rating'); return; }
    setReviewLoading(true);
    try {
      await axios.post('/api/reviews', { productId: product._id, rating, comment });
      toast.success('Review submitted! Thank you.');
      setRating(0); setComment('');
      // Refresh product
      const { data } = await axios.get(`/api/products/${id}`);
      setProduct(data);
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Failed to submit');
    } finally { setReviewLoading(false); }
  };

  const discount = product?.discountPrice
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : 0;

  if (loading) return (
    <StoreLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid md:grid-cols-2 gap-12">
        <div className="skeleton aspect-[3/4] w-full" />
        <div className="space-y-4">
          <div className="skeleton h-8 w-3/4" />
          <div className="skeleton h-6 w-1/2" />
          <div className="skeleton h-24 w-full" />
        </div>
      </div>
    </StoreLayout>
  );

  if (!product) return (
    <StoreLayout>
      <div className="text-center py-20">
        <p className="text-gray-500 mb-4">Product not found.</p>
        <Link href="/shop" className="btn-navy">Browse Products</Link>
      </div>
    </StoreLayout>
  );

  return (
    <StoreLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Breadcrumb */}
        <nav className="text-xs text-gray-400 mb-6 flex gap-2">
          <Link href="/" className="hover:text-[#C8102E]">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-[#C8102E]">Shop</Link>
          <span>/</span>
          <Link href={`/shop?category=${product.category}`} className="hover:text-[#C8102E]">{product.category}</Link>
          <span>/</span>
          <span className="text-gray-600 line-clamp-1">{product.name}</span>
        </nav>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
          {/* Images */}
          <div className="space-y-3">
            <div className="relative aspect-[3/4] bg-gray-50 overflow-hidden">
              <Image
                src={product.images[selectedImage] || 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=600'}
                alt={product.name} fill className="object-cover"
              />
              {discount > 0 && <span className="badge-sale">-{discount}%</span>}
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto">
                {product.images.map((img: string, i: number) => (
                  <button key={i} onClick={() => setSelectedImage(i)}
                    className={`relative w-20 h-24 flex-shrink-0 border-2 transition-all ${i === selectedImage ? 'border-[#1B2A6B]' : 'border-transparent'}`}>
                    <Image src={img} alt={`View ${i+1}`} fill className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div>
            <p className="text-xs font-bold text-[#C8102E] uppercase tracking-widest mb-2">{product.category}</p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#1B2A6B] mb-3">{product.name}</h1>

            {product.numReviews > 0 && (
              <div className="flex items-center gap-2 mb-4">
                <div className="flex">
                  {[1,2,3,4,5].map(s => (
                    <FiStar key={s} size={14} className={s <= Math.round(product.ratings) ? 'fill-amber-400 text-amber-400' : 'text-gray-300'} />
                  ))}
                </div>
                <span className="text-sm text-gray-500">{product.ratings.toFixed(1)} ({product.numReviews} reviews)</span>
              </div>
            )}

            <div className="flex items-center gap-3 mb-5">
              <span className="font-display text-3xl font-bold text-[#1B2A6B]">
                ₹{(product.discountPrice || product.price).toLocaleString('en-IN')}
              </span>
              {product.discountPrice && (
                <>
                  <span className="text-lg text-gray-400 line-through">₹{product.price.toLocaleString('en-IN')}</span>
                  <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5">Save {discount}%</span>
                </>
              )}
            </div>

            <p className="text-gray-600 text-sm leading-relaxed mb-6">{product.description}</p>

            {/* Color */}
            {product.colors?.length > 0 && (
              <div className="mb-5">
                <p className="text-xs font-bold uppercase tracking-wide text-gray-600 mb-2">Color: <span className="text-[#1B2A6B]">{selectedColor}</span></p>
                <div className="flex gap-2 flex-wrap">
                  {product.colors.map((c: string) => (
                    <button key={c} onClick={() => setSelectedColor(c)}
                      className={`px-4 py-1.5 text-sm border transition-all ${selectedColor === c ? 'border-[#1B2A6B] bg-[#1B2A6B] text-white' : 'border-gray-300 hover:border-[#1B2A6B]'}`}>
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size */}
            {product.sizes?.length > 0 && (
              <div className="mb-6">
                <p className="text-xs font-bold uppercase tracking-wide text-gray-600 mb-2">Size: <span className="text-[#1B2A6B]">{selectedSize}</span></p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((s: string) => (
                    <button key={s} onClick={() => setSelectedSize(s)}
                      className={`w-12 h-10 text-sm font-semibold border transition-all ${selectedSize === s ? 'border-[#C8102E] bg-[#C8102E] text-white' : 'border-gray-300 hover:border-[#C8102E]'}`}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="mb-6">
              <p className="text-xs font-bold uppercase tracking-wide text-gray-600 mb-2">Quantity</p>
              <div className="flex items-center gap-0 border border-gray-300 w-fit">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-10 h-10 flex items-center justify-center hover:bg-gray-100"><FiMinus size={14} /></button>
                <span className="w-12 text-center font-semibold text-sm">{quantity}</span>
                <button onClick={() => setQuantity(Math.min(product.stock, quantity + 1))} className="w-10 h-10 flex items-center justify-center hover:bg-gray-100"><FiPlus size={14} /></button>
              </div>
              <p className="text-xs text-gray-400 mt-1">{product.stock} in stock</p>
            </div>

            {/* CTA */}
            <div className="flex gap-3">
              <button onClick={handleAddToCart} disabled={product.stock === 0}
                className="flex-1 bg-[#1B2A6B] text-white py-4 font-bold tracking-wide text-sm uppercase flex items-center justify-center gap-2 hover:bg-[#C8102E] transition-colors disabled:opacity-50">
                <FiShoppingBag size={18} />
                {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
              </button>
              <button onClick={handleWishlist} className={`w-14 border-2 flex items-center justify-center transition-all ${wished ? 'border-[#C8102E] bg-red-50' : 'border-gray-300 hover:border-[#C8102E]'}`}>
                <FiHeart size={18} className={wished ? 'fill-[#C8102E] text-[#C8102E]' : 'text-gray-500'} />
              </button>
              <button onClick={handleShare} className="w-14 border-2 border-gray-300 flex items-center justify-center hover:border-[#1B2A6B] transition-all">
                <FiShare2 size={18} className="text-gray-500" />
              </button>
            </div>

            {/* Trust */}
            <div className="mt-6 pt-6 border-t grid grid-cols-3 gap-3">
              {[
                { icon: FiTruck, label: 'Free Delivery', sub: 'Orders ₹999+' },
                { icon: FiRefreshCw, label: 'Easy Returns', sub: '15 days' },
                { icon: FiShield, label: 'Authentic', sub: '100% genuine' },
              ].map(t => (
                <div key={t.label} className="text-center">
                  <t.icon size={20} className="mx-auto text-[#1B2A6B] mb-1" />
                  <p className="text-xs font-semibold text-[#1B2A6B]">{t.label}</p>
                  <p className="text-xs text-gray-400">{t.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-16 border-t pt-12">
          <div className="grid md:grid-cols-3 gap-10">
            {/* Rating summary */}
            <div className="md:col-span-1">
              <h3 className="font-display text-2xl font-bold text-[#1B2A6B] mb-4">Customer Reviews</h3>
              {product.numReviews > 0 ? (
                <div className="bg-[#F8F9FC] p-6 text-center">
                  <p className="font-display text-5xl font-bold text-[#1B2A6B]">{product.ratings.toFixed(1)}</p>
                  <div className="flex justify-center my-2">
                    {[1,2,3,4,5].map(s => (
                      <FiStar key={s} size={18} className={s <= Math.round(product.ratings) ? 'fill-amber-400 text-amber-400' : 'text-gray-300'} />
                    ))}
                  </div>
                  <p className="text-sm text-gray-500">Based on {product.numReviews} review{product.numReviews !== 1 ? 's' : ''}</p>
                </div>
              ) : (
                <p className="text-gray-500 text-sm">No reviews yet. Be the first!</p>
              )}

              {/* Write Review */}
              <div className="mt-6 bg-white shadow-card p-5">
                <h4 className="font-semibold text-[#1B2A6B] mb-3 text-sm">Write a Review</h4>
                {session ? (
                  <>
                    {/* Star picker */}
                    <div className="flex gap-1 mb-3">
                      {[1,2,3,4,5].map(s => (
                        <button key={s} onMouseEnter={() => setHoverRating(s)} onMouseLeave={() => setHoverRating(0)} onClick={() => setRating(s)}>
                          <FiStar size={22} className={s <= (hoverRating || rating) ? 'fill-amber-400 text-amber-400' : 'text-gray-300'} />
                        </button>
                      ))}
                    </div>
                    <textarea
                      value={comment}
                      onChange={e => setComment(e.target.value)}
                      rows={3}
                      placeholder="Share your experience..."
                      className="input-field text-sm resize-none mb-3"
                    />
                    <button onClick={submitReview} disabled={reviewLoading || !rating} className="btn-navy text-sm w-full disabled:opacity-60">
                      {reviewLoading ? 'Submitting...' : 'Submit Review'}
                    </button>
                  </>
                ) : (
                  <div className="text-center py-4">
                    <p className="text-sm text-gray-500 mb-3">Login to write a review</p>
                    <Link href="/login" className="btn-navy text-sm">Sign In</Link>
                  </div>
                )}
              </div>
            </div>

            {/* Reviews list */}
            <div className="md:col-span-2">
              {product.reviews?.length === 0 ? (
                <div className="text-center py-12 text-gray-400">
                  <FiStar size={48} className="mx-auto mb-3 text-gray-200" />
                  <p>No reviews yet.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {product.reviews?.map((r: any, i: number) => (
                    <div key={i} className="bg-white shadow-card p-5">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="font-semibold text-[#1B2A6B] text-sm">{r.name}</p>
                          <div className="flex gap-0.5 mt-1">
                            {[1,2,3,4,5].map(s => (
                              <FiStar key={s} size={12} className={s <= r.rating ? 'fill-amber-400 text-amber-400' : 'text-gray-300'} />
                            ))}
                          </div>
                        </div>
                        <p className="text-xs text-gray-400">{new Date(r.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                      </div>
                      {r.comment && <p className="text-sm text-gray-600 leading-relaxed">{r.comment}</p>}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </StoreLayout>
  );
}
