import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import { Coupon } from '@/models/extras';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export async function POST(req: NextRequest) {
  await connectDB();
  const { code, orderTotal } = await req.json();
  const coupon = await Coupon.findOne({ code: code.toUpperCase().trim(), active: true });
  if (!coupon) return NextResponse.json({ error: 'Invalid coupon code' }, { status: 404 });
  if (new Date() > coupon.expiresAt) return NextResponse.json({ error: 'Coupon expired' }, { status: 400 });
  if (coupon.usedCount >= coupon.maxUses) return NextResponse.json({ error: 'Coupon limit reached' }, { status: 400 });
  if (orderTotal < coupon.minOrder) return NextResponse.json({ error: `Min order ₹${coupon.minOrder} required` }, { status: 400 });
  const discount = coupon.type === 'percent' ? Math.round((orderTotal * coupon.value) / 100) : coupon.value;
  return NextResponse.json({ valid: true, discount, type: coupon.type, value: coupon.value, code: coupon.code });
}

export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session || (session.user as any).role !== 'admin') return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  await connectDB();
  const coupons = await Coupon.find({}).sort({ createdAt: -1 });
  return NextResponse.json(coupons);
}

export async function PUT(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session || (session.user as any).role !== 'admin') return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  await connectDB();
  const body = await req.json();
  const coupon = await Coupon.create(body);
  return NextResponse.json(coupon, { status: 201 });
}
