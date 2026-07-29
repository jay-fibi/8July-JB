import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Toaster } from 'react-hot-toast';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: {
    default: 'Aether Wear - Minimal. Timeless. Premium.',
    template: '%s | Aether Wear',
  },
  description: 'Discover premium, minimal fashion at Aether Wear. Timeless pieces for the modern wardrobe.',
  keywords: ['fashion', 'clothing', 'premium', 'minimal', 'e-commerce'],
  authors: [{ name: 'Aether Wear' }],
  openGraph: {
    title: 'Aether Wear',
    description: 'Minimal. Timeless. Premium.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Aether Wear',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aether Wear',
    description: 'Minimal. Timeless. Premium.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans`}>
        {children}
        <Toaster position="top-right" />
      </body>
    </html>
  );
}
