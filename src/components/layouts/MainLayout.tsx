'use client';

import { useFontStore } from '@/stores/fontStore';
import FontControls from '@/components/FontControls';
import ThemeSwitcher from '@/components/ThemeSwitcher';
import WhatsAppButton from '@/components/WhatsAppButton';

export default function MainLayout({ children }: { children: React.ReactNode }) {
  const { fontSize, fontFamily } = useFontStore();

  const getFontClass = () => {
    switch (fontFamily) {
      case 'cairo': return 'font-cairo';
      case 'tajawal': return 'font-tajawal';
      default: return 'font-amiri';
    }
  };

  return (
    <div className={`${getFontClass()} dir-rtl`} style={{ fontSize: `${fontSize}px` }}>
      <header className="bg-primary text-primary-foreground p-4 sticky top-0 z-50">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold">أذكاري</h1>
          <div className="flex items-center gap-4">
            <ThemeSwitcher />
            <FontControls />
          </div>
        </div>
      </header>
      <main className="min-h-screen bg-background text-foreground py-6">
        {children}
      </main>
      <WhatsAppButton />
      <footer className="bg-primary text-primary-foreground p-4 text-center mt-auto">
        <p>© {new Date().getFullYear()} أذكاري - جميع الحقوق محفوظة</p>
      </footer>
    </div>
  );
}