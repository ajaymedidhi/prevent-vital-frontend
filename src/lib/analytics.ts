// Provider-neutral analytics. The site has no analytics provider yet, so this sends events to
// whatever is on the page: GA4's gtag() if loaded, else a GTM dataLayer if present, else
// (in development only) the console. Connecting GA4 later = adding its snippet to index.html;
// no call sites change.
//
// Never pass personal or health data here: event params are for page/campaign/device context only.

type Params = Record<string, string | number | boolean | undefined>;

declare global {
    interface Window {
        gtag?: (command: 'event', name: string, params?: Params) => void;
        dataLayer?: Array<Record<string, unknown>>;
    }
}

export function trackEvent(name: string, params: Params = {}): void {
    if (typeof window === 'undefined') return;
    const clean = Object.fromEntries(Object.entries(params).filter(([, v]) => v !== undefined));
    try {
        if (typeof window.gtag === 'function') {
            // beacon transport so a click that navigates away to a store still gets sent
            window.gtag('event', name, { ...clean, transport_type: 'beacon' });
        } else if (Array.isArray(window.dataLayer)) {
            window.dataLayer.push({ event: name, ...clean });
        } else if (import.meta.env.DEV) {
            console.debug('[analytics]', name, clean);
        }
    } catch {
        // analytics must never break the page
    }
}
