import { AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ErrorDisplay({
  error,
  onRetry,
  className = '',
}: {
  error: Error;
  onRetry?: () => void;
  className?: string;
}) {
  return (
    <div className={`text-center py-8 space-y-4 ${className}`}>
      <AlertTriangle className="h-12 w-12 mx-auto text-destructive" />
      <h3 className="text-xl font-semibold">حدث خطأ</h3>
      <p className="text-muted-foreground">
        {error.message || 'حدث خطأ أثناء تحميل البيانات. يرجى المحاولة مرة أخرى.'}
      </p>
      {onRetry && (
        <Button onClick={onRetry} variant="outline">
          إعادة المحاولة
        </Button>
      )}
    </div>
  );
}