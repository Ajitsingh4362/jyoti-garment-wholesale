import Link from 'next/link';
import ProductCard from '@/components/shop/ProductCard';
import connectDB from '@/lib/db';
import Product from '@/models/Product';

async function getFeatured() {
  try {
    await connectDB();
    const products = await Product.find({ featured: true }).limit(8).lean();
    return JSON.parse(JSON.stringify(products));
  } catch {
    return [];
  }
}

const DEMO = [
  { _id: '1', name: 'Premium Bomber Jacket', slug: 'premium-bomber-jacket', price: 850, discountPrice: 699, images: ['https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400'], category: 'Jackets', ratings: 4.8, numReviews: 42, sizes: ['S','M','L','XL','XXL'], colors: ['Navy','Black','Olive'], stock: 200, moq: 12, newArrival: true },
  { _id: '2', name: 'Cotton Kurta Set', slug: 'cotton-kurta-set', price: 450, discountPrice: 380, images: ['https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400'], category: 'Kurtas', ratings: 4.6, numReviews: 58, sizes: ['S','M','L','XL'], colors: ['White','Beige','Blue'], stock: 500, moq: 12 },
  { _id: '3', name: 'Slim Fit Jeans', slug: 'slim-fit-jeans', price: 650, discountPrice: 520, images: ['https://images.unsplash.com/photo-1542272604-787c3835535d?w=400'], category: 'Jeans', ratings: 4.5, numReviews: 34, sizes: ['28','30','32','34','36'], colors: ['Blue','Black'], stock: 300, moq: 12 },
  { _id: '4', name: 'Kids Ethnic Set', slug: 'kids-ethnic-set', price: 350, discountPrice: 280, images: ['https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=400'], category: 'Kids', ratings: 4.7, numReviews: 29, sizes: ['2Y','4Y','6Y','8Y'], colors: ['Yellow','Red'], stock: 150, moq: 12, newArrival: true },
];

export default async function FeaturedProducts() {
  const products = await getFeatured();
  const display = products.length > 0 ? products : DEMO;

  return (
    <section className="py-16 sm:py-20 bg-[#F8F9FC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-[#C8102E] text-xs font-bold tracking-[0.3em] uppercase mb-2">Wholesale Collection</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1B2A6B]">Featured Products</h2>
          </div>
          <Link href="/shop" className="hidden sm:block text-sm font-bold text-[#1B2A6B] hover:text-[#C8102E] transition-colors border-b-2 border-[#1B2A6B] hover:border-[#C8102E] pb-0.5">
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {display.map((p: any) => <ProductCard key={p._id} product={p} />)}
        </div>
        <div className="mt-8 text-center sm:hidden">
          <Link href="/shop" className="btn-navy inline-block text-sm">View All Products</Link>
        </div>
      </div>
    </section>
  );
}
