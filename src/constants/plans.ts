export const PLANS = [
    {
        id: 'free',
        name: 'Basic',
        monthlyPrice: 0,
        annualPrice: 0,
        icon: 'leaf',
        color: '#64748B',
        accentBg: '#F1F5F9',
        features: [
            'Basic health tracking',
            'VITAL score (1 assessment/month)',
            'Community access',
            'Free guided meditation & Surya Namaskar',
        ],
        buttonColor: '#64748B',
        buttonText: 'Current Plan',
        popular: false,
    },
    {
        id: 'pro',
        // Same name as the GST invoice line (backend config/gstInvoicing.js planLabels.pro).
        name: 'Individual Pro',
        monthlyPrice: 0,
        annualPrice: 999,
        listPrice: 4999,
        gstExtra: true,
        icon: 'person',
        color: '#D97706',
        accentBg: '#FFFBEB',
        features: [
            'Everything in Basic',
            'Unlimited VITAL Score assessments & advanced analytics',
            // Matches the published programs as of 2026-11-04: Yoga For Diabetes, Yoga for
            // Hypertension, Yoga for Heart Health, Yoga Nidra (Pro); Guided Meditation and Surya
            // Namaskar are free. Add an area (weight, mental health) or an expert-authored line
            // only once a matching program is published. Same list on mobile and web.
            'Yoga programs for diabetes, blood pressure & heart health',
            'Yoga Nidra for better sleep',
            'Wearable device sync',
            'AI health insights',
        ],
        buttonColor: '#D97706',
        // Hidden 2026-12-27: the buy button on the pricing cards. Uncomment with PRO_PLAN_ENABLED below.
        // buttonText: 'Upgrade to Individual Pro',
        popular: true,
    },
    {
        id: 'family',
        name: 'Family',
        monthlyPrice: 0,
        annualPrice: 1999,
        icon: 'people',
        color: '#7C3AED',
        accentBg: '#F5F3FF',
        features: [
            'Everything in Individual Pro',
            'Up to 4 family members',
            'Personal health coach',
            'Dedicated support line',
        ],
        buttonColor: '#7C3AED',
        buttonText: 'Upgrade to Family',
        popular: false,
    },
];

export type Plan = typeof PLANS[number];

// PARKED (family plan), 2026-11-04: hidden from the pricing pages, same as the mobile app
// (FAMILY_PLAN_ENABLED in preventvital-mobilea-app/src/constants/plans.ts). There were no
// active Family subscribers when it was parked. The PLANS entry stays so getPlanConfig('family')
// still resolves. Set to true to sell it again.
export const FAMILY_PLAN_ENABLED = false;

// Hidden 2026-12-27: Individual Pro isn't sold on the website for now (mobile is unaffected).
// To sell it again: set this to true, uncomment buttonText above, and uncomment the blocks marked
// "Hidden 2026-12-27" in CustomerDashboard.tsx, customer/Billing.tsx and homepage/page.tsx.
export const PRO_PLAN_ENABLED = false;

// The plans on sale, shown on the pricing pages.
export const SELLABLE_PLANS = PLANS.filter(p =>
    (FAMILY_PLAN_ENABLED || p.id !== 'family') && (PRO_PLAN_ENABLED || p.id !== 'pro'));

// Plans on sale, plus Pro for someone already on it so they still see their current plan.
export const getVisiblePlans = (currentPlan: string): Plan[] =>
    PLANS.filter(p => SELLABLE_PLANS.includes(p) || (p.id === 'pro' && currentPlan.toLowerCase() === 'pro'));

// Grid columns for the pricing cards, so one or two cards don't leave empty columns.
export const getPlanGridClass = (count: number) => count >= 3
    ? 'grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch'
    : count === 1
    ? 'grid grid-cols-1 gap-6 items-stretch max-w-md mx-auto w-full'
    : 'grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch max-w-4xl mx-auto w-full';

export const getPlanConfig = (planId?: string | null): Plan => {
    let id = (planId || 'free').toLowerCase();
    if (id === 'basic') id = 'free';
    return PLANS.find(p => p.id === id) || PLANS[0];
};
