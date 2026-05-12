import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import { Wishlist } from '@/models/extras';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  await connectDB();
  const wishlist = await Wishlist.findOne({ user: (session.user as any).id }).populate('products');
  return NextResponse.json((wishlist as any)?.products || []);
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  await connectDB();
  const { productId } = await req.json();
  const userId = (session.user as any).id;
  let wishlist = await Wishlist.findOne({ user: userId });
  if (!wishlist) {
    wishlist = await Wishlist.create({ user: userId, products: [productId] });
    return NextResponse.json({ added: true });
  }
  const exists = (wishlist as any).products.some((p: any) => p.toString() === productId);
  if (exists) {
    (wishlist as any).products = (wishlist as any).products.filter((p: any) => p.toString() !== productId);
    await wishlist.save();
    return NextResponse.json({ added: false });
  } else {
    (wishlist as any).products.push(productId);
    await wishlist.save();
    return NextResponse.json({ added: true });
  }
}
