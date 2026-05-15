import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from 'react-hot-toast';
import Providers from '@/components/Providers';
import WhatsAppButton from '@/components/ui/WhatsAppButton';

export const metadata: Metadata = {
  title: 'JYOTI GARMENTS – Premium Wholesale Clothing | Ludhiana',
  description: 'Leading wholesale clothing manufacturer in Ludhiana. Jackets, shirts, ethnic wear & more. Bulk orders welcome. Factory direct pricing.',
  keywords: 'wholesale clothing, jacket manufacturer, Ludhiana factory, bulk clothing, premium garments, wholesale supplier India',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          {children}
          <WhatsAppButton />
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3000,
              style: {
                background: '#1B2A6B',
                color: '#fff',
                borderRadius: '0',
                fontFamily: 'DM Sans, sans-serif',
                fontSize: '14px',
              },
            }}
          />
        </Providers>
      </body>
    </html>
  );
}
