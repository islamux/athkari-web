import { Remembrance } from '@/types/remembrance';

export const fetchRemembrances = async (filename: string): Promise<Remembrance[]> => {
  try {
    const response = await fetch(`/assets/json/${filename}`);
    if (!response.ok) throw new Error('Failed to fetch data');
    return await response.json();
  } catch (error) {
    console.error('Error fetching remembrances:', error);
    return [];
  }
};

export const getAllRemembranceCategories = (): RemembranceCategory[] => {
  return [
    { title: 'أذكار الصباح', route: '/morning', icon: '☀️' },
    { title: 'أذكار المساء', route: '/evening', icon: '🌙' },
    { title: 'أذكار بعد الصلاة', route: '/after-prayer', icon: '🕌' },
    { title: 'أسماء الله الحسنى', route: '/names', icon: '✨' },
    { title: 'دعاء من القرآن', route: '/quran-duas', icon: '📖' },
    { title: 'دعاء من السنة', route: '/sunnah-duas', icon: '📜' },
    { title: 'استغفار', route: '/estigfar', icon: '🙏' },
    { title: 'حمد', route: '/hamd', icon: '🤲' },
    { title: 'تسبيح', route: '/tasbih', icon: '📿' },
    { title: 'صلاة على الرسول', route: '/salat-ala-rasoul', icon: '🕌' },
    { title: 'أذكار النوم', route: '/sleep', icon: '😴' },
    { title: 'أذكار الاستيقاظ', route: '/wake-up', icon: '☀️' },
    { title: 'أذكار أخرى', route: '/other', icon: '📚' },
  ];
};

import { RemembranceCategory } from '@/types/remembrance';