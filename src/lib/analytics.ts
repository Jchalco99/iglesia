export type AnalyticsEventName =
  | 'cta_visita_click'
  | 'visit_submit'
  | 'prayer_submit'
  | 'whatsapp_click'
  | 'event_rsvp'
  | 'sermon_click';

export type AnalyticsPayload = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (command: string, eventName: string, params?: Record<string, unknown>) => void;
    fbq?: (command: string, eventName: string, params?: Record<string, unknown>) => void;
  }
}

export function track(eventName: AnalyticsEventName, payload: AnalyticsPayload = {}): void {
  const eventRecord = {
    event: eventName,
    timestamp: new Date().toISOString(),
    ...payload,
  };

  if (typeof window !== 'undefined') {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, payload);
    } else if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push(eventRecord);
    }

    if (typeof window.fbq === 'function') {
      window.fbq('trackCustom', eventName, payload);
    }
  }

  if (import.meta.env.DEV) {
    console.info('[Analytics]', eventName, eventRecord);
  }
}
