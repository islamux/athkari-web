'use client';

import MainLayout from '@/components/layouts/MainLayout';
import NavMenu from '@/components/navigation/NavMenu';
import { getAllRemembranceCategories } from '@/services/remembranceService';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import Link from 'next/link';
import SearchInput from '@/components/SearchInput';
import { useState } from 'react';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const categories = getAllRemembranceCategories();

  const filteredCategories = categories.filter(category =>
    category.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-6">
        <NavMenu />
        <SearchInput onSearch={setSearchQuery} />
        
        {filteredCategories.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-muted-foreground">لا توجد نتائج للبحث: "{searchQuery}"</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-6">
            {filteredCategories.map((category) => (
            <Card key={category.route} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span>{category.icon}</span>
                  <span>{category.title}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Link href={category.route} className="text-primary hover:underline">
                  عرض المزيد
                </Link>
              </CardContent>
            </Card>
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  );
}