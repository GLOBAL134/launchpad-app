'use client';

import { useEffect } from 'react';
import { captureUtmFromUrl, trackCheckoutClick, withUtm } from '@/lib/utm';

/**
 * Mounts once from the root layout:
 * 1. Captures utm_* from the landing URL into sessionStorage (survives SPA
 *    navigation because sessionStorage is per-tab and never cleared here).
 * 2. Delegates clicks on any anchor pointing at a Tribute checkout
 *    (web.tribute.tg/s/...) — including server-rendered pages like /en and
 *    /checklist — to fire `checkout_click` and forward the stored UTMs into
 *    the checkout URL query before the new tab opens.
 * Renders nothing.
 */
export default function UtmCapture() {
  useEffect(() => {
    captureUtmFromUrl();

    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest?.('a');
      if (!anchor) return;
      const href = anchor.getAttribute('href') || '';
      if (!href.includes('web.tribute.tg/s/')) return;
      trackCheckoutClick('launchpad');
      // Rewriting href in the capture phase updates the URL the browser
      // will open when the default (new-tab) action runs.
      anchor.href = withUtm(anchor.href || href);
    };

    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  return null;
}
