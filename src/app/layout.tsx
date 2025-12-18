import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import AnalyticsWrapper from '@/components/AnalyticsWrapper';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'أذكاري',
  description: 'تطبيق لأذكار الصباح والمساء والأدعية الإسلامية',
  manifest: '/manifest.json',
};

export const viewport: Viewport = {
  themeColor: '#d4af37', // Golden color
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body className={inter.className}>
        <AnalyticsWrapper />
        {children}
      </body>
    </html>
  );
}