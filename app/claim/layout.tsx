import type { Metadata } from 'next';

// app/claim/page.tsx is a client component, so its metadata lives here.
export const metadata: Metadata = {
  title: 'Get your guesthouse on Vayves | 30-day free trial',
  description:
    'Create a Vayves owner account and set up your Maldivian guesthouse in minutes — bookings, front desk and two-way channel sync. Growth is US$19/month after a 30-day free trial. Already listed on amaldives.com? Claim your listing with your business email.',
  alternates: { canonical: 'https://vayves.com/claim' },
};

export default function ClaimLayout({ children }: { children: React.ReactNode }) {
  return children;
}
