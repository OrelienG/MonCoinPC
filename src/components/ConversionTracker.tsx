import { useEffect } from 'react';
import { getCategory } from '../content/categories';
import { ConversionEvent, trackConversion } from '../lib/conversions';

const allowedEvents = new Set<ConversionEvent>([
  'phone_click',
  'email_click',
  'quote_click',
  'service_quote_click',
  'google_reviews_click',
]);

export const ConversionTracker = () => {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const trackedElement = target.closest<HTMLElement>('[data-conversion]');
      const conversion = trackedElement?.dataset.conversion as ConversionEvent | undefined;

      if (conversion && allowedEvents.has(conversion)) {
        const category =
          trackedElement instanceof HTMLAnchorElement &&
          (conversion === 'service_quote_click' || conversion === 'quote_click')
            ? new URLSearchParams(trackedElement.search).get('category')
            : null;
        trackConversion(conversion, category ? getCategory(category) : undefined);
      }
    };

    // Capture the source page before React Router changes the URL.
    document.addEventListener('click', handleClick, true);
    return () => document.removeEventListener('click', handleClick, true);
  }, []);

  return null;
};
