import { getCategory, type Category } from '../content/categories';
import { servicePages } from '../content/servicePages';

const publicPaths = new Set([
  '/',
  '/services',
  '/contact',
  '/legal-notice',
  ...servicePages.map((page) => page.path),
]);

export type ConversionEvent =
  | 'phone_click'
  | 'email_click'
  | 'quote_click'
  | 'service_quote_click'
  | 'form_start'
  | 'form_success'
  | 'google_reviews_click';

export const trackConversion = (event: ConversionEvent, category?: Category) => {
  if (import.meta.env.DEV) {
    return;
  }

  const path = window.location.pathname;
  const body = JSON.stringify({
    event,
    page: publicPaths.has(path) ? path : undefined,
    category: category ? getCategory(category) : undefined,
  });

  try {
    if (navigator.sendBeacon?.('/api/conversions.php', new Blob([body], { type: 'text/plain' }))) {
      return;
    }
  } catch {
    // A failed counter must not interrupt the contact action.
  }

  void fetch('/api/conversions.php', {
    method: 'POST',
    body,
    headers: { 'Content-Type': 'text/plain' },
    keepalive: true,
    credentials: 'same-origin',
  }).catch(() => undefined);
};
