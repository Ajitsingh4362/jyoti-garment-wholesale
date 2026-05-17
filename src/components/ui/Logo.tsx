'use client';
import Link from 'next/link';

interface LogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
}

export default function Logo({ variant = 'dark', size = 'md' }: LogoProps) {
  const sizes = { sm: 44, md: 56, lg: 72 };
  const px = sizes[size];
  const textColor = variant === 'light' ? '#FFFFFF' : '#1B2A6B';
  const subColor = variant === 'light' ? '#94a3b8' : '#6B7280';
  const fontSize = size === 'sm' ? 15 : size === 'md' ? 19 : 24;
  const subSize = size === 'sm' ? 8 : size === 'md' ? 9 : 11;

  return (
    <Link href="/" className="flex items-center gap-3 group flex-shrink-0">
       <img
  src="https://res.cloudinary.com/dsgougicp/image/upload/q_auto/f_auto/v1778577016/WhatsApp_Image_2026-05-12_at_13.00.45_vnlqcl.jpg"
  alt="JYOTI GARMENTS"
 className="h-10 md:h-auto w-auto"
style={{ height: size === 'sm' ? 40 : px * 1.8 }}
/>

      {/* Text */}
      <div className="flex flex-col leading-tight">
        <span
          className="font-display font-bold tracking-wide transition-colors"
          style={{ color: textColor, fontSize }}
        >
          JYOTI GARMENTS
        </span>
        <div className="flex items-center gap-1 mt-0.5">
          <span style={{ height: 1, width: 20, background: subColor, display: 'inline-block' }} />
          <span style={{ color: '#C8102E', fontSize: subSize + 2 }}>◆</span>
          <span
            className="uppercase tracking-[0.2em] font-medium"
            style={{ color: subColor, fontSize: subSize }}
          >
            PREMIUM CLOTHING
          </span>
          <span style={{ color: '#C8102E', fontSize: subSize + 2 }}>◆</span>
          <span style={{ height: 1, width: 20, background: subColor, display: 'inline-block' }} />
        </div>
      </div>
    </Link>
  );
}
