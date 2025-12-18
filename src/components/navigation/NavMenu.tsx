'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { getAllRemembranceCategories } from '@/services/remembranceService';

export default function NavMenu() {
  const pathname = usePathname();
  const categories = getAllRemembranceCategories();

  // Show only main categories in navigation
  const mainCategories = categories.slice(0, 6);

  return (
    <nav className="flex gap-2 overflow-x-auto pb-2 mb-6">
      <Button asChild variant={pathname === '/' ? 'default' : 'outline'}>
        <Link href="/">الصفحة الرئيسية</Link>
      </Button>
      
      {mainCategories.map((category) => (
        <Button 
          key={category.route}
          asChild
          variant={pathname === category.route ? 'default' : 'outline'}
        >
          <Link href={category.route}>{category.title}</Link>
        </Button>
      ))}
    </nav>
  );
}