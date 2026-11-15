import { useEffect, useMemo, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowUpRight, Sparkles, Shield, HeartPulse, Smartphone } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';
import { detectPlatform, readCampaign, storeUrl, type Campaign, type Platform } from './campaign';

const PAGE_URL = 'https://preventvital.com/download';
const TITLE = 'Get PreventVital App | Early Access';
const DESCRIPTION =
    'Download the official PreventVital app for Android and iOS. Your personalized preventive healthcare and longevity companion.';
const OG_IMAGE = 'https://preventvital.com/images/download/pv-app-icon-512.jpg';

type Store = 'android' | 'ios';

interface StoreOption {
    id: Store;
    eyebrow: string;
    title: string;
    compatibility: string;
    analyticsName: string;
    Logo: () => JSX.Element;
}

const STORES: StoreOption[] = [
    {
        id: 'android',
        eyebrow: 'GET IT ON',
        title: 'Google Play',
        compatibility: 'Android 8.0 or later',
        analyticsName: 'google_play',
        Logo: GooglePlayLogo,
    },
    {
        id: 'ios',
        eyebrow: 'DOWNLOAD ON THE',
        title: 'App Store',
        compatibility: 'iPhone & iPad • iOS 15.0+',
        analyticsName: 'app_store',
        Logo: AppleLogo,
    },
];

const HIGHLIGHTS = [
    { icon: HeartPulse, label: 'Continuous Vitals' },
    { icon: Shield, label: 'Private & Secure' },
    { icon: Smartphone, label: 'Wearable Sync' },
];

const FOOTER_LINKS = [
    { to: '/privacy-policy', label: 'Privacy Policy' },
    { to: '/terms-and-conditions', label: 'Terms' },
    { to: '/contact', label: 'Support' },
];

function campaignParams(campaign: Campaign | null) {
    return {
        campaign_source: campaign?.source,
        campaign_medium: campaign?.medium,
        campaign_name: campaign?.name,
    };
}

export default function DownloadPage() {
    const { search } = useLocation();
    const platform = useMemo<Platform>(() => detectPlatform(), []);
    const campaign = useMemo(() => readCampaign(search), [search]);
    const viewSent = useRef(false);

    const detectedStore: Store | null = platform === 'desktop' ? null : platform;

    useEffect(() => {
        if (viewSent.current) return;
        viewSent.current = true;
        trackEvent('download_page_view', {
            device: platform,
            is_campaign: Boolean(campaign),
            ...campaignParams(campaign),
        });
        if (campaign?.medium === 'qr') {
            trackEvent('qr_scan', { device: platform, ...campaignParams(campaign) });
        }
    }, [platform, campaign]);

    const handleStoreClick = (store: Store) => {
        trackEvent('app_store_click', {
            store: store === 'android' ? 'google_play' : 'app_store',
            device: platform,
            recommended: store === detectedStore,
            ...campaignParams(campaign),
        });
    };

    return (
        <div className="relative min-h-[100dvh] flex flex-col justify-between overflow-x-hidden bg-[#070B1F] text-white selection:bg-cyan-500 selection:text-white font-sans antialiased">
            <Helmet>
                <title>{TITLE}</title>
                <meta name="description" content={DESCRIPTION} />
                <link rel="canonical" href={PAGE_URL} />
                <meta name="theme-color" content="#070B1F" />
                <meta property="og:type" content="website" />
                <meta property="og:url" content={PAGE_URL} />
                <meta property="og:title" content={TITLE} />
                <meta property="og:description" content={DESCRIPTION} />
                <meta property="og:image" content={OG_IMAGE} />
                <meta property="og:image:width" content="512" />
                <meta property="og:image:height" content="512" />
                <meta property="og:image:alt" content="PreventVital Mobile App" />
                <meta name="twitter:card" content="summary" />
                <meta name="twitter:title" content={TITLE} />
                <meta name="twitter:description" content={DESCRIPTION} />
                <meta name="twitter:image" content={OG_IMAGE} />
            </Helmet>

            {/* Ambient Lighting & High-End Tech Grid */}
            <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
                {/* Top cyan/magenta conic gradient glow */}
                <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[580px] h-[380px] rounded-full bg-gradient-to-b from-blue-600/25 via-purple-600/15 to-transparent blur-3xl opacity-80" />
                
                {/* Secondary ambient floor glow */}
                <div className="absolute top-[40%] left-1/2 -translate-x-1/2 w-[420px] h-[320px] rounded-full bg-cyan-500/12 blur-[100px]" />
                
                {/* Precision Tech Grid Pattern (Masked with radial falloff so it never distracts) */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:28px_28px] [mask-image:radial-gradient(ellipse_70%_55%_at_50%_35%,#000_50%,transparent_95%)] opacity-75" />

                {/* Subtle top edge neon specular line */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4/5 max-w-lg h-[1px] bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent blur-[0.5px]" />
            </div>

            {/* Custom keyframes for shiny logo sheen and card shimmer */}
            <style>{`
                @keyframes icon-sheen-sweep {
                    0% { transform: translateX(-140%) rotate(25deg); }
                    25%, 100% { transform: translateX(160%) rotate(25deg); }
                }
                .icon-sheen-animate {
                    animation: icon-sheen-sweep 4.5s cubic-bezier(0.4, 0, 0.2, 1) infinite;
                }
                @keyframes card-border-glow {
                    0%, 100% { opacity: 0.6; }
                    50% { opacity: 1; }
                }
                .card-border-glow {
                    animation: card-border-glow 3s ease-in-out infinite;
                }
            `}</style>

            {/* Header Badge */}
            <header className="relative z-10 w-full pt-[max(1.5rem,env(safe-area-inset-top))] px-4 text-center">
                <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-950/40 px-3.5 py-1 backdrop-blur-xl shadow-[0_0_20px_rgba(6,182,212,0.15)]">
                    <Sparkles className="h-3 w-3 text-cyan-400 animate-pulse" />
                    <span className="text-[11px] font-semibold tracking-wider uppercase text-cyan-300">
                        Early Access
                    </span>
                    <span className="text-white/20">•</span>
                    <span className="text-[11px] text-slate-300 font-medium">Official Mobile App</span>
                </div>
            </header>

            {/* Hero & Download Cards */}
            <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 py-6 sm:py-10 max-w-sm sm:max-w-md mx-auto w-full">
                {/* Brand Visual */}
                <div className="flex flex-col items-center text-center mb-6">
                    {/* Glowing Logo Container with White Shiny App Icon Tile */}
                    <div className="relative mb-4 group">
                        {/* Ambient Color Halo */}
                        <div className="absolute -inset-3 rounded-full bg-gradient-to-tr from-cyan-400/40 via-blue-500/30 to-purple-500/40 blur-2xl opacity-90 group-hover:opacity-100 transition duration-700 animate-pulse" />
                        
                        {/* Pure White Shiny App Icon Squircle */}
                        <div className="relative h-20 w-20 sm:h-[88px] sm:w-[88px] rounded-[22px] sm:rounded-[24px] bg-gradient-to-b from-white via-white to-slate-50 border border-white/90 shadow-[0_16px_36px_rgba(0,0,0,0.5),0_0_0_1px_rgba(255,255,255,0.9),inset_0_2px_4px_rgba(255,255,255,1),inset_0_-2px_6px_rgba(0,0,0,0.06)] flex items-center justify-center overflow-hidden">
                            {/* Curved Glass Specular Highlight (Apple Gloss) */}
                            <div
                                aria-hidden
                                className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/90 via-white/40 to-transparent rounded-t-[22px] sm:rounded-t-[24px]"
                            />

                            {/* Diagonal Dynamic Sheen Glint Sweep */}
                            <div
                                aria-hidden
                                className="pointer-events-none absolute inset-0 overflow-hidden rounded-[22px] sm:rounded-[24px]"
                            >
                                <div className="icon-sheen-animate absolute -inset-y-4 -left-1/2 w-16 bg-gradient-to-r from-transparent via-white/80 to-transparent opacity-75 blur-[1px]" />
                            </div>

                            {/* Logo Mark with subtle lift */}
                            <img
                                src="/images/download/pv-mark-alpha-256.webp"
                                alt="PreventVital Logo"
                                width={80}
                                height={80}
                                fetchPriority="high"
                                className="relative z-10 h-14 w-14 sm:h-16 sm:w-16 object-contain drop-shadow-[0_4px_12px_rgba(0,0,0,0.14)]"
                            />
                        </div>
                    </div>

                    <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
                        <span>PreventVital</span>
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold uppercase tracking-wider bg-white/10 border border-white/15 text-slate-300">
                            v1.0
                        </span>
                    </h1>

                    <h2 className="mt-3 text-2xl sm:text-[28px] font-extrabold tracking-tight text-white leading-[1.15]">
                        Your Health. Your Future.{' '}
                        <span className="block bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                            Take Control.
                        </span>
                    </h2>

                    <p className="mt-2.5 text-xs sm:text-sm text-slate-300 max-w-[320px] leading-relaxed">
                        Continuous biomarker tracking, smart vitals, and proactive longevity protocols on your phone.
                    </p>
                </div>

                {/* The Two Download Tabs / Cards (Google Play first, then App Store) */}
                <div className="w-full space-y-3.5">
                    {STORES.map((store) => {
                        const isRecommended = store.id === detectedStore;

                        return (
                            <a
                                key={store.id}
                                href={storeUrl(store.id, campaign)}
                                onClick={() => handleStoreClick(store.id)}
                                target={platform === 'desktop' ? '_blank' : undefined}
                                rel={platform === 'desktop' ? 'noopener noreferrer' : 'noopener'}
                                className={`group relative flex items-center justify-between gap-3 p-4 sm:p-4.5 rounded-2xl overflow-hidden transition-all duration-200 active:scale-[0.985] ${
                                    isRecommended
                                        ? 'bg-gradient-to-r from-white/[0.13] via-white/[0.08] to-white/[0.11] border-2 border-cyan-400/65 shadow-[0_8px_32px_rgba(6,182,212,0.22),inset_0_1px_1px_rgba(255,255,255,0.25)] hover:border-cyan-300'
                                        : 'bg-white/[0.05] hover:bg-white/[0.09] border border-white/12 hover:border-white/25 shadow-[0_4px_20px_rgba(0,0,0,0.35),inset_0_1px_1px_rgba(255,255,255,0.15)]'
                                } backdrop-blur-2xl`}
                            >
                                {/* Diagonal Interactive Sheen Glint across the card */}
                                <div
                                    aria-hidden
                                    className="pointer-events-none absolute -inset-y-6 -left-full w-32 bg-gradient-to-r from-transparent via-white/[0.12] to-transparent rotate-25 transition-transform duration-700 group-hover:translate-x-[480px]"
                                />

                                {/* Highlight Tag if detected device matches */}
                                {isRecommended && (
                                    <span className="absolute -top-2.5 right-4 inline-flex items-center gap-1.5 rounded-full border border-cyan-400/40 bg-[#070B1F] px-2.5 py-0.5 text-[10px] font-semibold text-cyan-300 shadow-md">
                                        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
                                        For your device
                                    </span>
                                )}

                                <div className="flex items-center gap-3.5 min-w-0">
                                    {/* Native Store Icon Box */}
                                    <div
                                        className={`h-12 w-12 rounded-xl flex items-center justify-center shrink-0 border transition-colors ${
                                            isRecommended
                                                ? 'bg-black/70 border-cyan-400/40 text-white shadow-inner'
                                                : 'bg-black/50 border-white/10 text-white group-hover:border-white/25 shadow-inner'
                                        }`}
                                    >
                                        <store.Logo />
                                    </div>

                                    {/* Store Details */}
                                    <div className="flex flex-col text-left min-w-0">
                                        <span className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                                            {store.eyebrow}
                                        </span>
                                        <span className="text-lg font-bold text-white tracking-tight leading-snug truncate">
                                            {store.title}
                                        </span>
                                        <span className="text-[11px] text-slate-400 truncate">
                                            {store.compatibility}
                                        </span>
                                    </div>
                                </div>

                                {/* Action Arrow Button */}
                                <div
                                    className={`flex items-center justify-center h-10 w-10 rounded-full shrink-0 transition-transform duration-200 group-hover:scale-105 ${
                                        isRecommended
                                            ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-bold shadow-[0_0_16px_rgba(34,211,238,0.45)]'
                                            : 'bg-white/10 text-slate-300 group-hover:bg-white/20 group-hover:text-white'
                                    }`}
                                >
                                    <ArrowUpRight className="h-5 w-5" />
                                </div>
                            </a>
                        );
                    })}
                </div>

                {/* Subtle Value Pills */}
                <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-slate-400">
                    {HIGHLIGHTS.map(({ icon: Icon, label }) => (
                        <div key={label} className="inline-flex items-center gap-1.5">
                            <Icon className="h-3.5 w-3.5 text-cyan-400/80" />
                            <span className="text-[11px] text-slate-300 font-medium">{label}</span>
                        </div>
                    ))}
                </div>
            </main>

            {/* Clean Footer */}
            <footer className="relative z-10 w-full px-6 py-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] text-center text-xs text-slate-500 border-t border-white/[0.06]">
                <nav aria-label="Legal links" className="flex flex-wrap items-center justify-center gap-4">
                    {FOOTER_LINKS.map(({ to, label }) => (
                        <Link
                            key={to}
                            to={to}
                            className="hover:text-slate-300 transition-colors"
                        >
                            {label}
                        </Link>
                    ))}
                </nav>
                <p className="mt-2 text-[11px] text-slate-600">
                    © {new Date().getFullYear()} PreventVital Healthcare Inc.
                </p>
            </footer>
        </div>
    );
}

function AppleLogo() {
    return (
        <svg
            viewBox="0 0 24 24"
            width={24}
            height={24}
            fill="#FFFFFF"
            aria-hidden="true"
            className="shrink-0"
        >
            <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zm3.415-3.13c.837-1.012 1.4-2.42 1.245-3.766-1.207.052-2.662.805-3.532 1.817-.78.887-1.454 2.32-1.273 3.622 1.297.104 2.622-.66 3.56-1.673z" />
        </svg>
    );
}

function GooglePlayLogo() {
    return (
        <svg
            viewBox="0 0 24 24"
            width={24}
            height={24}
            aria-hidden="true"
            className="shrink-0"
        >
            <path fill="#4285F4" d="M3.6 1.85 13.75 12 3.6 22.15c-.37-.36-.6-.87-.6-1.43V3.28c0-.56.23-1.07.6-1.43z" />
            <path fill="#34A853" d="M3.6 1.85c.52-.5 1.32-.62 2.03-.21l11.7 6.77L13.75 12z" />
            <path fill="#FBBC04" d="m17.33 8.41 3.32 1.92c1.27.74 1.27 2.6 0 3.34l-3.32 1.92L13.75 12z" />
            <path fill="#EA4335" d="m13.75 12 3.58 3.59-11.7 6.77c-.71.41-1.51.29-2.03-.21z" />
        </svg>
    );
}
