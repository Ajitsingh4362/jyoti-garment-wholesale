import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Order from '@/models/Order';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  await connectDB();
  const body = await req.json();
  const { items, shippingAddress, paymentMethod, subtotal, shippingCharge, discount, total } = body;

  let razorpayOrderId;
  if (paymentMethod === 'razorpay' && process.env.RAZORPAY_KEY_ID !== 'rzp_test_placeholder') {
    try {
      const Razorpay = (await import('razorpay')).default;
      const rzp = new Razorpay({ key_id: process.env.RAZORPAY_KEY_ID!, key_secret: process.env.RAZORPAY_KEY_SECRET! });
      const rzpOrder = await rzp.orders.create({ amount: total * 100, currency: 'INR', receipt: `rcpt_${Date.now()}` });
      razorpayOrderId = rzpOrder.id;
    } catch (e) { console.error('Razorpay error', e); }
  }

  const order = await Order.create({
    user: (session.user as any).id,
    items, shippingAddress, paymentMethod,
    paymentStatus: paymentMethod === 'cod' ? 'pending' : 'pending',
    razorpayOrderId, subtotal, shippingCharge, discount, total,
  });

  return NextResponse.json({ order, razorpayOrderId }, { status: 201 });
}

export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  await connectDB();
  const isAdmin = (session.user as any).role === 'admin';
  const query = isAdmin ? {} : { user: (session.user as any).id };
  const orders = await Order.find(query).populate('user', 'name email').sort({ createdAt: -1 }).lean();
  return NextResponse.json(orders);
}
