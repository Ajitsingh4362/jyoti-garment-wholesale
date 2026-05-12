import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import User from '@/models/User';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  await connectDB();
  const newAddr = await req.json();
  const user = await User.findById((session.user as any).id);
  if (!user) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  if (newAddr.isDefault) user.addresses.forEach((a: any) => (a.isDefault = false));
  user.addresses.push(newAddr);
  await user.save();
  return NextResponse.json({ addresses: user.addresses });
}

export async function DELETE(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { searchParams } = new URL(req.url);
  const index = parseInt(searchParams.get('index') || '0');
  await connectDB();
  const user = await User.findById((session.user as any).id);
  if (!user) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  user.addresses.splice(index, 1);
  await user.save();
  return NextResponse.json({ addresses: user.addresses });
}
