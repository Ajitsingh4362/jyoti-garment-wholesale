import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import User from '@/models/User';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  await connectDB();
  const adminEmail = process.env.ADMIN_EMAIL || 'ajit.singh4362@gmail.com';
  const adminPassword = process.env.ADMIN_PASSWORD || 'Ajit@123';

  let admin = await User.findOne({ email: adminEmail });
  if (!admin) {
    admin = await User.create({ name: 'Admin', email: adminEmail, password: adminPassword, role: 'admin' });
    return NextResponse.json({ success: true, message: `Admin created: ${adminEmail}` });
  }
  if (admin.role !== 'admin') {
    admin.role = 'admin';
    await admin.save();
    return NextResponse.json({ success: true, message: `Promoted to admin: ${adminEmail}` });
  }
  return NextResponse.json({ success: true, message: `Admin exists: ${adminEmail}` });
}
