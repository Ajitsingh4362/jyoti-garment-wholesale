import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Order from '@/models/Order';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import crypto from 'crypto';

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  await connectDB();
  const order = await Order.findById(params.id).populate('user', 'name email').lean();
  if (!order) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json(order);
}

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  await connectDB();
  const body = await req.json();

  // Razorpay payment verification
  if (body.razorpayPaymentId && body.razorpaySignature) {
    const order = await Order.findById(params.id);
    if (!order) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    const sign = `${order.razorpayOrderId}|${body.razorpayPaymentId}`;
    const expectedSig = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET!).update(sign).digest('hex');
    if (expectedSig === body.razorpaySignature) {
      order.paymentStatus = 'paid';
      order.razorpayPaymentId = body.razorpayPaymentId;
      order.orderStatus = 'Confirmed';
      await order.save();
      return NextResponse.json(order);
    }
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
  }

  // Admin status update
  if ((session.user as any).role !== 'admin') return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const updated = await Order.findByIdAndUpdate(params.id, body, { new: true });
  return NextResponse.json(updated);
}
