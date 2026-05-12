import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import User from '@/models/User';
import bcrypt from 'bcryptjs';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export async function PUT(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  await connectDB();
  const { currentPassword, newPassword } = await req.json();
  const user = await User.findById((session.user as any).id).select('+password');
  if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 });
  const isValid = await bcrypt.compare(currentPassword, user.password);
  if (!isValid) return NextResponse.json({ error: 'Current password is incorrect' }, { status: 400 });
  user.password = newPassword;
  await user.save();
  return NextResponse.json({ message: 'Password changed' });
}
