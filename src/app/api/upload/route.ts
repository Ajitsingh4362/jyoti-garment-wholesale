import { NextRequest, NextResponse } from 'next/server';
import { uploadToCloudinary } from '@/lib/cloudinary';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session || (session.user as any).role !== 'admin') return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { image } = await req.json();
  if (!image) return NextResponse.json({ error: 'No image' }, { status: 400 });
  try {
    const url = await uploadToCloudinary(image, 'jyoti-garment/products');
    return NextResponse.json({ url });
  } catch (e) {
    return NextResponse.json({ error: 'Upload failed - check Cloudinary credentials' }, { status: 500 });
  }
}
