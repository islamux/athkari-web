'use client';

import { useFontStore } from '@/stores/fontStore';
import { Button } from '@/components/ui/button';
import { Plus, Minus } from 'lucide-react';

export default function FontControls() {
  const { fontSize, fontFamily, increaseFontSize, decreaseFontSize, setFontFamily } = useFontStore();

  const fonts = [
    { value: 'amiri', label: 'أميري' },
    { value: 'cairo', label: 'القاهرة' },
    { value: 'tajawal', label: 'تجوال' },
  ];

  return (
    <div className="flex items-center gap-2 bg-background p-1 rounded-lg">
      <Button
        variant="ghost"
        size="sm"
        onClick={decreaseFontSize}
        disabled={fontSize <= 12}
        className="h-8 w-8 p-0"
      >
        <Minus className="h-4 w-4" />
      </Button>
      
      <span className="w-8 text-center text-sm">{fontSize}px</span>
      
      <Button
        variant="ghost"
        size="sm"
        onClick={increaseFontSize}
        className="h-8 w-8 p-0"
      >
        <Plus className="h-4 w-4" />
      </Button>
      
      <select
        value={fontFamily}
        onChange={(e) => setFontFamily(e.target.value)}
        className="p-1 border rounded text-sm bg-background"
      >
        {fonts.map((font) => (
          <option key={font.value} value={font.value}>
            {font.label}
          </option>
        ))}
      </select>
    </div>
  );
}