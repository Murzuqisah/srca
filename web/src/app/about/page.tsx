'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

export default function AboutPage() {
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
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
          About SRCA
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          SRCA (Signal Reach Connectivity Analysis) is on a mission to transform
          how Africa approaches connectivity infrastructure. We combine
          cutting-edge AI technology with ground-truth data collection to create
          a comprehensive understanding of network coverage and quality across
          the continent.
        </p>
      </section>

      {/* Mission & Vision */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24 bg-secondary/30">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
            <p className="text-muted-foreground leading-relaxed">
              To map, monitor, and optimize network connectivity across Africa,
              ensuring every community, school, and business has access to
              reliable, high-quality internet connectivity and the tools to
              improve their connectivity infrastructure.
            </p>
          </Card>
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4">Our Vision</h2>
            <p className="text-muted-foreground leading-relaxed">
              A digitally connected Africa where connectivity data drives
              informed decisions, disparities are identified and addressed, and
              every stakeholder has the insights needed to build a more
              connected future.
            </p>
          </Card>
        </div>
      </section>

      {/* Core Values */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-12 text-center">
          Our Core Values
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: 'Data-Driven',
              description:
                'We rely on accurate, real-time data to understand connectivity challenges and opportunities.',
            },
            {
              title: 'Inclusive',
              description:
                'We serve all stakeholders: governments, NGOs, schools, communities, and network operators.',
            },
            {
              title: 'Innovative',
              description:
                'We use AI and advanced analytics to extract insights and drive meaningful improvements.',
            },
            {
              title: 'Transparent',
              description:
                'We believe in open communication and making connectivity data accessible to all.',
            },
            {
              title: 'Collaborative',
              description:
                'We work together with communities and partners to solve connectivity challenges.',
            },
            {
              title: 'Impact-Focused',
              description:
                'We measure success by the lives improved through better connectivity.',
            },
          ].map((value, idx) => (
            <Card key={idx} className="p-6">
              <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
              <p className="text-muted-foreground">{value.description}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Team Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24 bg-secondary/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">
            Meet Our Team
          </h2>
          <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-12">
            SRCA is built by a diverse team of engineers, data scientists, and
            connectivity experts passionate about bridging Africa's digital
            divide.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Alex Okonkwo',
                role: 'Co-Founder & CTO',
                expertise: 'AI & Analytics',
              },
              {
                name: 'Amara Mensah',
                role: 'Co-Founder & CEO',
                expertise: 'Strategy & Operations',
              },
              {
                name: 'David Kipchoge',
                role: 'Head of Engineering',
                expertise: 'Infrastructure',
              },
            ].map((member, idx) => (
              <Card key={idx} className="p-6 text-center">
                <div className="w-16 h-16 bg-primary/20 rounded-full mx-auto mb-4"></div>
                <h3 className="text-xl font-semibold">{member.name}</h3>
                <p className="text-sm text-primary mt-1">{member.role}</p>
                <p className="text-sm text-muted-foreground mt-2">
                  {member.expertise}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to Join Us?</h2>
        <p className="text-lg text-muted-foreground mb-8">
          Help us map and optimize connectivity across Africa.
        </p>
        <Link href="/contact">
          <Button
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            Get In Touch <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-secondary/30 px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-7xl mx-auto text-center text-sm text-muted-foreground">
          <p>Copyright 2025 SRCA. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
