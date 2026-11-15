// Single source of truth for the mobile app's store listings. Change a store URL here and
// every download button on the site (footer, homepage hero, How it works, referral landing,
// /download) follows. The T-shirt QR code points at /download, never at a store, so these
// can change without reprinting anything.
export const APP_LINKS = {
    android: 'https://play.google.com/store/apps/details?id=com.preventvital.app',
    ios: 'https://apps.apple.com/in/app/prevent-vital/id6781125644',
} as const;

// The permanent URL printed (as a QR code) on team T-shirts. Do not change: printed shirts
// can't be updated. `src=tshirt` is resolved to UTM values in features/download/campaign.ts.
export const TSHIRT_QR_URL = 'https://preventvital.com/download?src=tshirt';
