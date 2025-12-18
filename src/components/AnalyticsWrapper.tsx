'use client';

import { useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { analyticsService } from '@/services/analyticsService';
import { Suspense } from 'react';

function AnalyticsTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    const url = pathname + searchParams.toString();
    analyticsService.trackPageView(url);
  }, [pathname, searchParams]);

  return null;
}

export default function AnalyticsWrapper() {
  useEffect(() => {
    analyticsService.init();
    
    // Register service worker for PWA
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
          .then(registration => {
            console.log('ServiceWorker registration successful:', registration.scope);
          })
          .catch(error => {
            console.log('ServiceWorker registration failed:', error);
          });
      });
    }
  }, []);

  return (
    <Suspense fallback={null}>
      <AnalyticsTracker />
    </Suspense>
  );
}