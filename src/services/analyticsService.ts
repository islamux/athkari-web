interface AnalyticsEvent {
  event: string;
  category: string;
  label?: string;
  value?: number;
}

// Extend Window interface to include gtag
declare global {
  interface Window {
    gtag: (...args: any[]) => void;
    dataLayer: any[];
  }
}

class AnalyticsService {
  private enabled: boolean;

  constructor() {
    this.enabled = process.env.NODE_ENV === 'production';
  }

  public trackEvent({ event, category, label, value }: AnalyticsEvent): void {
    if (!this.enabled) return;

    try {
      if (typeof window !== 'undefined' && window.gtag) {
        window.gtag('event', event, {
          event_category: category,
          event_label: label,
          value: value,
        });
      }
      
      console.log('Tracked event:', { event, category, label, value });
    } catch (error) {
      console.error('Analytics error:', error);
    }
  }

  public trackPageView(path: string): void {
    if (!this.enabled) return;

    try {
      if (typeof window !== 'undefined' && window.gtag) {
        window.gtag('config', 'G-XXXXXXXXXX', { // Replace with actual GA4 ID
          page_path: path,
        });
      }
      
      console.log('Tracked page view:', path);
    } catch (error) {
      console.error('Analytics error:', error);
    }
  }

  public init(): void {
    if (!this.enabled || typeof window === 'undefined') return;

    // Initialize Google Analytics
    window.dataLayer = window.dataLayer || [];
    
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX`; // Replace with actual GA4 ID
    
    document.head.appendChild(script);
    
    window.gtag = function() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer.push(arguments);
    };
    
    window.gtag('js', new Date());
    window.gtag('config', 'G-XXXXXXXXXX'); // Replace with actual GA4 ID
  }
}

export const analyticsService = new AnalyticsService();