import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Product from '@/models/Product';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: 'Login required' }, { status: 401 });
  await connectDB();
  const { productId, rating, comment } = await req.json();
  const product = await Product.findById(productId);
  if (!product) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  const alreadyReviewed = product.reviews.find((r: any) => r.user.toString() === (session.user as any).id);
  if (alreadyReviewed) return NextResponse.json({ error: 'Already reviewed' }, { status: 400 });
  product.reviews.push({ user: (session.user as any).id, name: session.user?.name || 'User', rating: Number(rating), comment, createdAt: new Date() });
  product.numReviews = product.reviews.length;
  product.ratings = product.reviews.reduce((s: number, r: any) => s + r.rating, 0) / product.reviews.length;
  await product.save();
  return NextResponse.json({ message: 'Review added' }, { status: 201 });
}
