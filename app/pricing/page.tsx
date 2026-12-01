import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { LegalLinks } from '@/components/legal-page';
import { PRICING_PLANS } from '@/lib/pricing-data';

export const metadata: Metadata = {
  title: 'Pricing — Vayves Property Management Software',
  description:
    'Start with Growth ($19/mo): channel sync, SMS, and direct bookings. Business ($49/mo) adds multi-property and API. Channel Plus ($79/mo) for priority sync. Try free for 30 days.',
  alternates: { canonical: 'https://vayves.com/pricing' },
};

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-3">
              <Link href="/">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/vayves-logo.svg" alt="Vayves" className="h-9 w-auto" />
              </Link>
            </div>
            <nav className="hidden md:flex space-x-10">
              <Link href="/#features" className="text-gray-600 hover:text-gray-900 transition-colors text-sm font-medium">
                Features
              </Link>
              <Link href="/for-guesthouses" className="text-gray-600 hover:text-gray-900 transition-colors text-sm font-medium">
                Product
              </Link>
              <Link href="/pricing" className="text-gray-900 font-semibold transition-colors text-sm">
                Pricing
              </Link>
              <Link href="/blog" className="text-gray-600 hover:text-gray-900 transition-colors text-sm font-medium">
                Blog
              </Link>
            </nav>
            <div className="flex items-center space-x-4">
              <Link href="/auth/signin">
                <Button variant="ghost" className="text-gray-700 hover:text-gray-900 font-medium">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-light text-gray-900 mb-6 tracking-tight">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto font-light leading-relaxed">
            Start with a 30-day free trial. No setup fees. Cancel anytime.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {PRICING_PLANS.map((plan, index) => (
              <Card
                key={index}
                className={`h-full relative rounded-xl ${
                  plan.badge ? 'border-gray-900 shadow-xl' : 'border-gray-100'
                }`}
              >
                {plan.badge && (
                  <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white px-4 py-1">
                    {plan.badge}
                  </Badge>
                )}
                <CardHeader className="text-center pb-8">
                  <CardTitle className="text-2xl font-medium mb-6">{plan.name}</CardTitle>
                  <div className="mt-4">
                    <span className="text-5xl font-light text-gray-900">{plan.price}</span>
                    <span className="text-gray-500 text-lg">{plan.period}</span>
                  </div>
                  <CardDescription className="mt-4 text-base">
                    {plan.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-gray-900 mr-3 shrink-0 mt-0.5" />
                        <span className="text-gray-600 text-sm leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href="/claim" className="block">
                    <Button
                      className={`w-full ${
                        plan.badge
                          ? 'bg-gray-900 hover:bg-gray-800 text-white'
                          : 'bg-white hover:bg-gray-50 text-gray-900 border border-gray-200'
                      } py-6 rounded-lg font-medium`}
                    >
                      Start 30-day free trial
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-light text-gray-900 mb-10 text-center">Frequently Asked Questions</h2>
          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Is the trial really free?</h3>
              <p className="text-gray-700 leading-relaxed">
                Yes. The first 30 days are completely free. A card is required at signup to prevent abuse, but you won't be charged until day 31. Cancel anytime before then to avoid charges.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Can I switch plans later?</h3>
              <p className="text-gray-700 leading-relaxed">
                Absolutely. You can upgrade or downgrade your plan at any time from your billing settings. Changes take effect at the start of your next billing cycle.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">What payment methods do you accept?</h3>
              <p className="text-gray-700 leading-relaxed">
                We accept all major credit and debit cards through Stripe. For multi-property accounts or annual billing, contact us for additional payment options.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">What's included in the channel manager sync?</h3>
              <p className="text-gray-700 leading-relaxed">
                All plans include two-way iCal sync with Booking.com, Airbnb, Agoda, and other OTAs. Availability updates every 5 minutes. Channel Plus gets priority sync and faster support for channel issues.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">How does the amaldives.com fee work?</h3>
              <p className="text-gray-700 leading-relaxed">
                When guests book through amaldives.com marketplace, there's a 10% platform fee. Bookings through your own vayves.com page or website embed have a 4% processing fee. OTA bookings through your synced channels follow those platforms' commission structures.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Can I cancel anytime?</h3>
              <p className="text-gray-700 leading-relaxed">
                Yes. Cancel from your billing settings at any time. You'll retain access through the end of your current billing period. No cancellation fees.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-light text-gray-900 mb-6">
            Ready to get started?
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Join hundreds of guesthouses and small hotels already running on Vayves.
          </p>
          <Link href="/claim">
            <Button size="lg" className="bg-gray-900 hover:bg-gray-800 text-white px-10 py-6 text-base font-medium h-auto rounded-lg">
              Start 30-day free trial
            </Button>
          </Link>
          <p className="text-sm text-gray-500 mt-6">
            No credit card required for the trial. Cancel anytime.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-4 sm:px-6 lg:px-8 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-6">
              <Link href="/">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/vayves-logo.svg" alt="Vayves" className="h-9 w-auto" />
              </Link>
            </div>
            <p className="text-gray-500 mb-8 text-sm">
              Property management software for independent hotels
            </p>
            <div className="flex justify-center space-x-8 text-sm">
              <Link href="/maldives" className="text-gray-600 hover:text-gray-900 transition-colors">
                Maldives Hotels
              </Link>
              <Link href="/for-guesthouses" className="text-gray-600 hover:text-gray-900 transition-colors">
                For Guesthouses
              </Link>
              <Link href="/channel-manager" className="text-gray-600 hover:text-gray-900 transition-colors">
                Channel Manager
              </Link>
              <Link href="/free" className="text-gray-600 hover:text-gray-900 transition-colors">
                Free Trial
              </Link>
              <Link href="/blog" className="text-gray-600 hover:text-gray-900 transition-colors">
                Blog
              </Link>
            </div>
            <LegalLinks className="mt-6 justify-center text-gray-500" />
            <div className="mt-8 text-gray-400 text-sm">
              © 2026 Vayves · by AMaldives
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
