import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const { name, email, phone, subject, message } = await req.json();
  if (!name || !email || !message) return NextResponse.json({ error: 'Required fields missing' }, { status: 400 });
  console.log('Contact form submission:', { name, email, phone, subject, message });
  return NextResponse.json({ message: 'Message received! We will reply within 24 hours.' });
}
