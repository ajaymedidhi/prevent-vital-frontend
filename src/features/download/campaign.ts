import { APP_LINKS } from '@/constants/appLinks';

export type Platform = 'android' | 'ios' | 'desktop';

// iPadOS 13+ Safari reports a Mac user agent, so a touch-capable "Mac" is treated as an iPad.
export function detectPlatform(nav: Navigator | undefined = typeof navigator === 'undefined' ? undefined : navigator): Platform {
    // Any failure falls back to 'desktop': both stores shown equally, nothing tagged.
    try {
        if (!nav) return 'desktop';
        const ua = nav.userAgent || '';
        if (/android/i.test(ua)) return 'android';
        if (/iPad|iPhone|iPod/.test(ua)) return 'ios';
        if (nav.platform === 'MacIntel' && nav.maxTouchPoints > 1) return 'ios';
        return 'desktop';
    } catch {
        return 'desktop';
    }
}

export interface Campaign {
    source: string;
    medium: string;
    name: string;
}

// Short `src` codes keep printed QR codes small (fewer modules = scans more reliably on fabric).
// Add a row here for each new printed placement (poster, standee, flyer...).
const SHORT_SOURCES: Record<string, Campaign> = {
    tshirt: { source: 'tshirt', medium: 'qr', name: 'preventvital_app_launch' },
};

const CLEAN = /^[a-z0-9_\-.]{1,64}$/i;

export function readCampaign(search: string): Campaign | null {
    const q = new URLSearchParams(search);
    const short = q.get('src')?.toLowerCase();
    if (short && SHORT_SOURCES[short]) return SHORT_SOURCES[short];

    const source = q.get('utm_source');
    if (source && CLEAN.test(source)) {
        const medium = q.get('utm_medium') ?? '';
        const name = q.get('utm_campaign') ?? '';
        return {
            source,
            medium: CLEAN.test(medium) ? medium : '(not set)',
            name: CLEAN.test(name) ? name : '(not set)',
        };
    }
    return null;
}

// Google Play passes `referrer` through to the Play Console's acquisition reports, so a campaign
// visit is attributed to the install. The App Store has no equivalent without an Apple provider
// token (`pt`), so its link is left unchanged.
export function storeUrl(store: 'android' | 'ios', campaign: Campaign | null): string {
    if (store === 'ios' || !campaign) return APP_LINKS[store];
    const referrer = `utm_source=${campaign.source}&utm_medium=${campaign.medium}&utm_campaign=${campaign.name}`;
    return `${APP_LINKS.android}&referrer=${encodeURIComponent(referrer)}`;
}
