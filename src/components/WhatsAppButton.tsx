import { Button } from '@/components/ui/button';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  const phoneNumber = '1234567890'; // Replace with actual WhatsApp number
  const message = 'مرحبا، لدي سؤال حول تطبيق أذكاري';

  return (
    <Button 
      asChild 
      className="fixed bottom-4 right-4 rounded-full w-12 h-12 p-0 shadow-lg"
    >
      <a 
        href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`} 
        target="_blank" 
        rel="noopener noreferrer"
        aria-label="تواصل معنا عبر واتساب"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </Button>
  );
}