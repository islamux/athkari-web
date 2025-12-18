'use client';

import { useState } from 'react';
import { Remembrance } from '@/types/remembrance';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Share2, Copy } from 'lucide-react';

export default function RemembranceCard({ remembrance }: { remembrance: Remembrance }) {
  const [count, setCount] = useState(0);
  const [showDiacritics, setShowDiacritics] = useState(true);

  const handleIncrement = () => {
    setCount((prev) => prev + 1);
  };

  const handleReset = () => {
    setCount(0);
  };

  const toggleDiacritics = () => {
    setShowDiacritics(!showDiacritics);
  };

  const handleShare = async () => {
    try {
      const textToShare = `${remembrance.text}\n\n${remembrance.description}\n\n${remembrance.reference}`;
      
      if (navigator.share) {
        await navigator.share({
          title: `ذكر من أذكاري - ${remembrance.category}`,
          text: textToShare,
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(textToShare);
        alert('تم نسخ الذكر إلى الحافظة');
      }
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex justify-between items-start">
          <Badge className="bg-secondary text-secondary-foreground">
            {remembrance.count} مرات
          </Badge>
          <div className="flex gap-2">
            <Button variant="ghost" size="sm" onClick={toggleDiacritics}>
              {showDiacritics ? 'إخفاء التشكيل' : 'إظهار التشكيل'}
            </Button>
            <Button variant="ghost" size="sm" onClick={handleShare}>
              <Share2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="text-right mb-4 text-lg leading-relaxed">
          {showDiacritics ? remembrance.text : remembrance.text_without_diacritical}
        </div>
        
        {remembrance.description && (
          <div className="text-sm text-muted-foreground mt-2 p-2 bg-secondary rounded">
            {remembrance.description}
          </div>
        )}
        
        <div className="text-xs text-muted-foreground mt-2 text-right">
          {remembrance.reference}
        </div>
      </CardContent>
      
      <CardFooter className="flex justify-between">
        <Button onClick={handleIncrement} disabled={count >= remembrance.count}>
          عد ({count}/{remembrance.count})
        </Button>
        <Button variant="outline" onClick={handleReset} disabled={count === 0}>
          إعادة تعيين
        </Button>
      </CardFooter>
    </Card>
  );
}