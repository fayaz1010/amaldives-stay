/**
 * Shared pricing data for Vayves plans.
 * Single source of truth for public-facing plan displays.
 */

export type PricingPlan = {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  badge: string | null;
};

/**
 * Public pricing plans displayed on /pricing and welcome-page.tsx.
 * Keep in sync with lib/plans.ts for plan names and entitlements.
 */
export const PRICING_PLANS: PricingPlan[] = [
  {
    name: 'Growth',
    price: '$19',
    period: '/month',
    description: 'For growing guesthouses',
    features: [
      'Try free for 30 days',
      'Channel manager sync',
      'SMS notifications',
      'Advanced analytics',
      'Custom domain',
      'Priority support',
      '10% fee on amaldives.com bookings',
    ],
    badge: 'Most Popular',
  },
  {
    name: 'Business',
    price: '$49',
    period: '/month',
    description: 'For established operators',
    features: [
      'Try free for 30 days',
      'Everything in Growth',
      'Multi-property',
      'White-label',
      'Revenue reports',
      'API access',
      '24/7 phone support',
    ],
    badge: null,
  },
  {
    name: 'Channel Plus',
    price: '$79',
    period: '/month',
    description: 'Maximum automation',
    features: [
      'Try free for 30 days',
      'Everything in Business',
      'Priority channel sync',
      'Stripe direct payouts',
      'Dedicated support',
    ],
    badge: null,
  },
];
