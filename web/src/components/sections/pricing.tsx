'use client';

import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';
import Link from 'next/link';

const plans = [
  {
    name: 'Community',
    price: 'Free',
    description: 'For individuals and small communities',
    features: [
      'USSD reporting (*123*1#)',
      'SMS alerts',
      'Basic coverage maps',
      'Community support',
    ],
    cta: 'Get Started',
    href: '/auth/signup',
    popular: false,
  },
  {
    name: 'Organization',
    price: '$49/month',
    description: 'For NGOs, schools, and local governments',
    features: [
      'Everything in Community',
      'Advanced analytics',
      'Custom reports',
      'Priority support',
      'API access',
    ],
    cta: 'Start Trial',
    href: '/auth/signup?plan=org',
    popular: true,
  },
];

export function Pricing() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 px-3 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4" style={{color: '#fefae0'}}>
            Accessible Pricing
          </h2>
          <p className="text-base sm:text-lg" style={{color: 'rgba(254, 250, 224, 0.8)'}}>
            Free for communities, affordable for organizations
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`glass-card p-4 sm:p-6 lg:p-8 rounded-xl sm:rounded-2xl relative ${
                plan.popular ? 'ring-2 ring-earth-gold' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-earth-gold text-earth-darkGreen px-3 py-1 rounded-full text-xs font-medium">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-4 sm:mb-6">
                <h3 className="text-lg sm:text-xl font-bold text-earth-cream mb-2">
                  {plan.name}
                </h3>
                <div className="text-2xl sm:text-3xl font-bold text-earth-gold mb-2">
                  {plan.price}
                </div>
                <p className="text-sm text-earth-cream/70">
                  {plan.description}
                </p>
              </div>

              <ul className="space-y-2 sm:space-y-3 mb-6 sm:mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <Check className="w-4 h-4 sm:w-5 sm:h-5 text-earth-gold mr-2 sm:mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-sm sm:text-base text-earth-cream/80">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <Link href={plan.href} className="block">
                <Button
                  className={`w-full ${
                    plan.popular
                      ? 'bg-earth-gold text-earth-darkGreen hover:bg-earth-cream'
                      : 'bg-earth-olive text-earth-cream hover:bg-earth-brown'
                  }`}
                >
                  {plan.cta}
                </Button>
              </Link>
            </div>
          ))}
        </div>

        <div className="text-center mt-8 sm:mt-12">
          <p className="text-sm text-earth-cream/60">
            All plans include USSD access (*123*1#) and SMS notifications
          </p>
        </div>
      </div>
    </section>
  );
}
