import MainLayout from '@/components/layouts/MainLayout';
import { fetchRemembrances } from '@/services/remembranceService';
import RemembranceCard from '@/components/RemembranceCard';
import { notFound } from 'next/navigation';
import LoadingSpinner from '@/components/LoadingSpinner';
import ErrorDisplay from '@/components/ErrorDisplay';
import { Suspense } from 'react';

// Map category to filename
const categoryMap: Record<string, string> = {
  'morning': 'athkar_sabah.json',
  'evening': 'athkar_massa.json',
  'after-prayer': 'athkar_after_salat.json',
  'names': 'assma-hussna.json',
  'quran-duas': 'dua_men_quran.json',
  'sunnah-duas': 'dua_men_sunnah.json',
  'estigfar': 'estigfar.json',
  'hamd': 'hamd.json',
  'tasbih': 'tasbih.json',
  'salat-ala-rasoul': 'salat_ala_rasoul.json',
  'sleep': 'athkar_nawm.json',
  'wake-up': 'athkar_istiqadh.json',
  'other': 'athkar_other.json',
};

async function RemembranceContent({
  params,
}: {
  params: { category: string };
}) {
  const filename = categoryMap[params.category];
  
  if (!filename) {
    return notFound();
  }

  const remembrances = await fetchRemembrances(filename);

  const categoryTitles: Record<string, string> = {
    'morning': 'أذكار الصباح',
    'evening': 'أذكار المساء',
    'after-prayer': 'أذكار بعد الصلاة',
    'names': 'أسماء الله الحسنى',
    'quran-duas': 'دعاء من القرآن',
    'sunnah-duas': 'دعاء من السنة',
    'estigfar': 'استغفار',
    'hamd': 'حمد',
    'tasbih': 'تسبيح',
    'salat-ala-rasoul': 'صلاة على الرسول',
    'sleep': 'أذكار النوم',
    'wake-up': 'أذكار الاستيقاظ',
    'other': 'أذكار أخرى',
  };

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold mb-6 text-right">
          {categoryTitles[params.category] || params.category}
        </h1>
        
        {remembrances.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-muted-foreground">لا توجد أذكار متاحة في هذا القسم</p>
          </div>
        ) : (
          <div className="space-y-4">
            {remembrances.map((remembrance) => (
              <RemembranceCard 
                key={remembrance.id}
                remembrance={remembrance}
              />
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  );
}

export default function RemembrancePage({
  params,
}: {
  params: { category: string };
}) {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <RemembranceContent params={params} />
    </Suspense>
  );
}