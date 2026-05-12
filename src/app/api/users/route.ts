import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import User from '@/models/User';

export async function POST(req: NextRequest) {
  await connectDB();
  const { name, email, password, phone } = await req.json();
  if (!name || !email || !password) return NextResponse.json({ error: 'All fields required' }, { status: 400 });
  if (password.length < 6) return NextResponse.json({ error: 'Password must be at least 6 characters' }, { status: 400 });
  const exists = await User.findOne({ email: email.toLowerCase() });
  if (exists) return NextResponse.json({ error: 'Email already registered' }, { status: 409 });
  const user = await User.create({ name, email, password, phone, role: 'user' });
  return NextResponse.json({ id: user._id, name: user.name, email: user.email }, { status: 201 });
}

export async function GET(req: NextRequest) {
  await connectDB();
  const users = await User.find({}).select('-password').sort({ createdAt: -1 }).lean();
  return NextResponse.json(users);
}
