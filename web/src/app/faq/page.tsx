'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ChevronDown } from 'lucide-react';

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      category: 'General',
      items: [
        {
          q: 'What is SRCA?',
          a: 'SRCA (Signal Reach Connectivity Analysis) is an AI-powered system designed to map, monitor, and optimize network connectivity across Africa. It combines real-time data collection with advanced analytics to help communities, governments, and organizations understand and improve their connectivity.',
        },
        {
          q: 'Who can use SRCA?',
          a: 'SRCA serves multiple stakeholders including governments, NGOs, schools, network operators, and community members. Each user type has a customized dashboard tailored to their specific needs.',
        },
        {
          q: 'Is SRCA free to use?',
          a: 'SRCA offers different pricing tiers. Community members can access basic features for free, while government and enterprise users have access to premium analytics and features.',
        },
      ],
    },
    {
      category: 'Technical',
      items: [
        {
          q: 'How does SRCA collect connectivity data?',
          a: 'SRCA collects data through multiple channels: web dashboards, mobile apps, SMS/USSD for feature phones, and direct integrations with network providers. Users can submit data about connectivity issues, and the system continuously monitors network performance.',
        },
        {
          q: 'What data do you collect?',
          a: 'We collect signal strength, network type, internet speed (Mbps), latency, location coordinates, provider information, and user-reported connectivity issues. All data is handled according to strict privacy standards.',
        },
        {
          q: 'Is my data private and secure?',
          a: 'Yes. We implement industry-standard encryption and security protocols. User data is never shared with third parties without explicit consent, and personal information is protected according to GDPR and local privacy regulations.',
        },
      ],
    },
    {
      category: 'Using SRCA',
      items: [
        {
          q: 'How do I report a connectivity issue?',
          a: 'In your community dashboard, navigate to the "Report Issue" tab. Provide details about the problem, your location, and any additional information. Your report helps us build a comprehensive picture of connectivity challenges.',
        },
        {
          q: 'How often is the data updated?',
          a: 'Dashboard data is updated in real-time as new reports come in. Historical trends are calculated daily. Heatmaps and regional analysis are updated every 6 hours.',
        },
        {
          q: 'Can I export reports and data?',
          a: 'Yes. Admin and government users can export reports, analytics, and raw data for further analysis. Community members can access their personal reports.',
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="border-b border-border px-4 sm:px-6 lg:px-8 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-primary">
            SRCA
          </Link>
          <Link href="/">
            <Button variant="outline">Back to Home</Button>
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          Frequently Asked Questions
        </h1>
        <p className="text-lg text-muted-foreground">
          Find answers to common questions about SRCA
        </p>
      </section>

      {/* FAQ Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-12 md:py-24 max-w-4xl mx-auto">
        <div className="space-y-8">
          {faqs.map((section, sectionIdx) => (
            <div key={sectionIdx}>
              <h2 className="text-2xl font-bold mb-6 text-primary">
                {section.category}
              </h2>
              <div className="space-y-3">
                {section.items.map((item, itemIdx) => {
                  const globalIdx = sectionIdx * 100 + itemIdx;
                  const isOpen = openIndex === globalIdx;

                  return (
                    <Card
                      key={itemIdx}
                      className="p-6 cursor-pointer hover:bg-secondary/30 transition"
                      onClick={() => setOpenIndex(isOpen ? null : globalIdx)}
                    >
                      <div className="flex justify-between items-start gap-4">
                        <h3 className="font-semibold text-lg">{item.q}</h3>
                        <ChevronDown
                          className={`w-5 h-5 text-primary flex-shrink-0 transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </div>
                      {isOpen && (
                        <p className="text-muted-foreground mt-4 leading-relaxed">
                          {item.a}
                        </p>
                      )}
                    </Card>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact CTA */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24 bg-secondary/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Didn't find your answer?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Get in touch with our support team for additional help.
          </p>
          <Link href="/contact">
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Contact Us
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-7xl mx-auto text-center text-sm text-muted-foreground">
          <p>Copyright 2025 SRCA. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
