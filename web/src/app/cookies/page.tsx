'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export default function CookiePolicyPage() {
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
          Cookie Policy
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Effective Date: January 1, 2025 | Last Updated: January 1, 2025
        </p>
      </section>

      {/* Content */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24 max-w-4xl mx-auto">
        {/* Introduction */}
        <div className="mb-12 pb-12 border-b border-border">
          <h2 className="text-2xl font-bold mb-4">Introduction</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            This Cookie Policy explains how Signal Reach Connectivity Analysis
            ("SRCA," "we," "us," "our," or "Company") and our service providers
            use cookies, web beacons, pixels, and similar tracking technologies
            (collectively, "Cookies") on our website, mobile applications,
            dashboards, and related services (collectively, the "Platform").
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Cookies are small files that are stored on your device (computer,
            smartphone, or tablet) and contain information about your browsing
            activities, preferences, and interactions with our Platform. This
            policy describes what Cookies we use, why we use them, how you can
            control them, and your rights regarding their use.
          </p>
        </div>

        {/* What Are Cookies */}
        <div className="mb-12 pb-12 border-b border-border">
          <h2 className="text-2xl font-bold mb-4">1. What Are Cookies?</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Cookies are text files placed on your device by a web server when
            you visit a website. They serve various purposes in enhancing your
            browsing experience and helping us understand how you interact with
            our Platform. There are several types of cookies:
          </p>

          <h3 className="text-xl font-semibold mb-3">1.1 Session Cookies</h3>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Session cookies are temporary and are deleted when you close your
            browser. They are used to maintain your login session, preserve your
            preferences during your visit, and ensure continuity as you navigate
            between pages. These cookies do not collect personal information and
            are essential for platform functionality.
          </p>

          <h3 className="text-xl font-semibold mb-3">1.2 Persistent Cookies</h3>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Persistent cookies remain on your device until they expire or you
            delete them. They are used to remember your preferences, login
            information, and behavioral patterns across multiple visits. These
            cookies help us provide a more personalized experience and measure
            platform engagement.
          </p>

          <h3 className="text-xl font-semibold mb-3">
            1.3 First-Party Cookies
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-6">
            First-party cookies are set directly by SRCA when you visit our
            Platform. We use these cookies to remember your preferences,
            language settings, login status, and other user-specific information
            to enhance your experience and provide essential functionality.
          </p>

          <h3 className="text-xl font-semibold mb-3">
            1.4 Third-Party Cookies
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Third-party cookies are set by our service providers and partners
            (such as analytics providers, advertising networks, and social media
            platforms) to track your behavior across websites and provide
            targeted services. These cookies help us understand how our Platform
            is used and optimize its performance.
          </p>

          <h3 className="text-xl font-semibold mb-3">
            1.5 Web Beacons and Pixels
          </h3>
          <p className="text-muted-foreground leading-relaxed">
            Web beacons (also called tracking pixels or clear GIFs) are tiny,
            transparent images embedded in web pages or emails that track
            whether you have viewed the page or email. They work alongside
            cookies to provide detailed information about your interactions with
            our Platform and help measure campaign effectiveness.
          </p>
        </div>

        {/* Cookies We Use */}
        <div className="mb-12 pb-12 border-b border-border">
          <h2 className="text-2xl font-bold mb-4">2. Cookies We Use on SRCA</h2>

          <h3 className="text-xl font-semibold mb-3">
            2.1 Essential/Necessary Cookies
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            These cookies are required for the Platform to function properly and
            cannot be disabled:
          </p>
          <ul className="list-disc list-inside text-muted-foreground leading-relaxed space-y-2 mb-6">
            <li>
              <strong>Session ID Cookie:</strong> Maintains your login session
              and ensures you remain authenticated as you navigate the Platform
              (expires when you log out or close your browser)
            </li>
            <li>
              <strong>CSRF Token Cookie:</strong> Protects against Cross-Site
              Request Forgery attacks by validating that requests originate from
              your session
            </li>
            <li>
              <strong>Preference Cookie:</strong> Remembers your account
              preferences, language selection, theme preference (light/dark
              mode), and dashboard customizations
            </li>
            <li>
              <strong>Connectivity Status Cookie:</strong> Tracks your current
              connectivity measurement session to provide real-time data
              analysis and alerting
            </li>
          </ul>

          <h3 className="text-xl font-semibold mb-3">
            2.2 Analytics and Performance Cookies
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            These cookies collect information about how you use the Platform to
            help us improve functionality and identify technical issues:
          </p>
          <ul className="list-disc list-inside text-muted-foreground leading-relaxed space-y-2 mb-6">
            <li>
              <strong>Google Analytics Cookies:</strong> Track page views, user
              engagement, feature usage, and performance metrics. These cookies
              collect anonymous information about your browsing behavior and are
              aggregated to identify trends (managed by Google)
            </li>
            <li>
              <strong>Performance Monitoring Cookies:</strong> Measure page load
              times, error rates, and resource utilization to ensure optimal
              platform performance
            </li>
            <li>
              <strong>User Flow Cookies:</strong> Track the sequence of pages
              visited and features accessed to understand user journeys and
              optimize information architecture
            </li>
            <li>
              <strong>Heatmap and Session Recording Cookies:</strong> Collect
              anonymous visual data about where users click, scroll, and hover
              to improve user interface design (can be disabled in preferences)
            </li>
          </ul>

          <h3 className="text-xl font-semibold mb-3">2.3 Functional Cookies</h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            These cookies enable additional features and services to improve
            your experience:
          </p>
          <ul className="list-disc list-inside text-muted-foreground leading-relaxed space-y-2 mb-6">
            <li>
              <strong>Remembering Your Preferences:</strong> Store your chosen
              dashboard layout, default map view, report filters, and
              notification preferences
            </li>
            <li>
              <strong>Location Services:</strong> Remember your last viewed
              location and region preferences for connectivity mapping
            </li>
            <li>
              <strong>Communication Preferences:</strong> Track your
              communication channel preferences (email, SMS, USSD) and frequency
              settings
            </li>
            <li>
              <strong>Multi-Language Support:</strong> Remember your selected
              language and localization preferences across sessions
            </li>
          </ul>

          <h3 className="text-xl font-semibold mb-3">
            2.4 Behavioral and Targeting Cookies
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            These cookies help us understand your interests and tailor content
            and communications:
          </p>
          <ul className="list-disc list-inside text-muted-foreground leading-relaxed space-y-2 mb-6">
            <li>
              <strong>Interest Tracking Cookies:</strong> Identify your
              interests based on pages visited, reports accessed, and features
              used to provide relevant content recommendations
            </li>
            <li>
              <strong>Conversion Tracking Cookies:</strong> Measure specific
              actions (like account creation, report downloads, or alert
              subscriptions) to evaluate campaign effectiveness
            </li>
            <li>
              <strong>Remarketing Cookies:</strong> Used by third-party
              platforms to display relevant advertisements if you visit other
              websites after using SRCA
            </li>
            <li>
              <strong>Social Media Integration Cookies:</strong> Facilitate
              sharing of connectivity reports on social media platforms and
              enable social login options
            </li>
          </ul>

          <h3 className="text-xl font-semibold mb-3">
            2.5 Third-Party Service Provider Cookies
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Third parties whose services are integrated into SRCA may also set
            cookies:
          </p>
          <ul className="list-disc list-inside text-muted-foreground leading-relaxed space-y-2">
            <li>
              <strong>Google Cloud Platform:</strong> May place cookies for
              security, performance monitoring, and service optimization
            </li>
            <li>
              <strong>Africa's Talking:</strong> May place cookies related to
              SMS/USSD communication tracking and messaging delivery
            </li>
            <li>
              <strong>Analytics Providers:</strong> May place cookies for
              detailed usage analytics and user behavior analysis
            </li>
            <li>
              <strong>Payment Processors:</strong> May place cookies for secure
              payment processing and fraud prevention (if applicable)
            </li>
          </ul>
        </div>

        {/* Cookie Duration */}
        <div className="mb-12 pb-12 border-b border-border">
          <h2 className="text-2xl font-bold mb-4">
            3. Cookie Duration and Expiration
          </h2>
          <Card className="p-6 bg-secondary/30 mb-6">
            <div className="space-y-4 text-muted-foreground text-sm">
              <div>
                <strong>Session Cookies (essential):</strong> Expire when
                browser closes or after 30 minutes of inactivity
              </div>
              <div>
                <strong>Authentication Cookies:</strong> Persist for 7 days
                (unless "Remember Me" is selected, then 30 days)
              </div>
              <div>
                <strong>Preference Cookies:</strong> Persist for 1 year or until
                manually cleared
              </div>
              <div>
                <strong>Analytics Cookies:</strong> Persist for up to 2 years to
                track long-term behavior patterns
              </div>
              <div>
                <strong>Functional Cookies:</strong> Persist for 1 year or as
                selected by the user
              </div>
              <div>
                <strong>Behavioral/Targeting Cookies:</strong> Persist for 30-90
                days depending on the specific cookie
              </div>
            </div>
          </Card>
        </div>

        {/* How We Use Cookie Data */}
        <div className="mb-12 pb-12 border-b border-border">
          <h2 className="text-2xl font-bold mb-4">4. How We Use Cookie Data</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            The information collected through Cookies is used for the following
            purposes:
          </p>
          <ul className="list-disc list-inside text-muted-foreground leading-relaxed space-y-2">
            <li>
              <strong>Authentication and Security:</strong> Verify your
              identity, maintain secure sessions, and prevent unauthorized
              access
            </li>
            <li>
              <strong>Personalization:</strong> Customize your experience by
              remembering preferences, language, and dashboard configurations
            </li>
            <li>
              <strong>Analytics and Insights:</strong> Understand how users
              interact with our Platform, which features are most popular, and
              where improvements are needed
            </li>
            <li>
              <strong>Performance Optimization:</strong> Identify and fix
              technical issues, monitor server performance, and optimize
              resource allocation
            </li>
            <li>
              <strong>Service Improvement:</strong> Use behavior patterns to
              enhance user interface design, streamline workflows, and develop
              new features
            </li>
            <li>
              <strong>Fraud Prevention:</strong> Detect and prevent fraudulent
              activities, unauthorized access attempts, and security threats
            </li>
            <li>
              <strong>Communication Enhancement:</strong> Deliver relevant
              notifications and alerts based on your interests and usage
              patterns
            </li>
            <li>
              <strong>Trend Analysis:</strong> Aggregate cookie data to identify
              connectivity trends, regional patterns, and infrastructure
              challenges
            </li>
          </ul>
        </div>

        {/* Your Cookie Choices */}
        <div className="mb-12 pb-12 border-b border-border">
          <h2 className="text-2xl font-bold mb-4">
            5. Your Cookie Choices and Controls
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            You have the right to control how Cookies are used on our Platform:
          </p>

          <h3 className="text-xl font-semibold mb-3">
            5.1 Cookie Preference Center
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            When you first visit SRCA, you will see a cookie consent banner that
            allows you to:
          </p>
          <ul className="list-disc list-inside text-muted-foreground leading-relaxed space-y-2 mb-6">
            <li>
              Accept all Cookies (including essential, functional, and
              analytics)
            </li>
            <li>
              Reject non-essential Cookies and only enable essential functional
              Cookies
            </li>
            <li>
              Access our Cookie Preference Center for granular control over
              individual cookie categories
            </li>
          </ul>

          <h3 className="text-xl font-semibold mb-3">
            5.2 Managing Cookie Preferences in Your Account
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Logged-in users can manage Cookie preferences in their account
            settings:
          </p>
          <ul className="list-disc list-inside text-muted-foreground leading-relaxed space-y-2 mb-6">
            <li>Navigate to Account Settings → Privacy & Tracking</li>
            <li>Enable or disable analytics tracking</li>
            <li>Manage heatmap and session recording</li>
            <li>Control remarketing and behavioral targeting</li>
            <li>Save and update preferences at any time</li>
          </ul>

          <h3 className="text-xl font-semibold mb-3">
            5.3 Browser-Level Cookie Control
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Most browsers allow you to control Cookies through browser settings:
          </p>
          <ul className="list-disc list-inside text-muted-foreground leading-relaxed space-y-2 mb-6">
            <li>
              <strong>Chrome:</strong> Settings → Privacy and Security → Cookies
              and other site data
            </li>
            <li>
              <strong>Firefox:</strong> Preferences → Privacy & Security →
              Cookies and Site Data
            </li>
            <li>
              <strong>Safari:</strong> Preferences → Privacy → Cookies and
              website data
            </li>
            <li>
              <strong>Edge:</strong> Settings → Privacy, search, and services →
              Clear browsing data
            </li>
          </ul>

          <h3 className="text-xl font-semibold mb-3">
            5.4 Important Notes About Cookie Disabling
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Please be aware that:
          </p>
          <ul className="list-disc list-inside text-muted-foreground leading-relaxed space-y-2">
            <li>
              Disabling essential Cookies may prevent you from logging in or
              using certain Platform features
            </li>
            <li>
              Disabling functional Cookies will reduce personalization and
              require you to re-enter preferences on each visit
            </li>
            <li>
              Disabling analytics Cookies helps us improve our Platform less
              effectively
            </li>
            <li>
              Some SRCA functionality (like real-time connectivity mapping) may
              require certain Cookies to function properly
            </li>
          </ul>
        </div>

        {/* Do Not Track */}
        <div className="mb-12 pb-12 border-b border-border">
          <h2 className="text-2xl font-bold mb-4">6. Do Not Track Signals</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Some browsers have a "Do Not Track" (DNT) feature. Currently, there
            is no industry standard for recognizing DNT signals, and our
            Platform does not respond to DNT browser signals. However, you can
            use other tools to control cookies and prevent online tracking, as
            described in Section 5 above.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            If you would like more information about DNT technology, please
            visit allaboutdnt.com.
          </p>
        </div>

        {/* Third-Party Cookies */}
        <div className="mb-12 pb-12 border-b border-border">
          <h2 className="text-2xl font-bold mb-4">
            7. Third-Party Cookies and Tracking
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Third-party service providers may place Cookies on your device for
            their own purposes:
          </p>

          <h3 className="text-xl font-semibold mb-3">7.1 Google Analytics</h3>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Google Analytics cookies help us understand how you use our
            Platform. You can opt out of Google Analytics by:
          </p>
          <ul className="list-disc list-inside text-muted-foreground leading-relaxed space-y-2 mb-6">
            <li>Installing the Google Analytics Opt-out Browser Add-on</li>
            <li>
              Visiting Google's opt-out page at tools.google.com/dlpage/gaoptout
            </li>
            <li>
              Disabling analytics in your account preferences (for SRCA users)
            </li>
          </ul>

          <h3 className="text-xl font-semibold mb-3">
            7.2 Africa's Talking Integration
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-6">
            When you use SMS or USSD features through Africa's Talking
            integration, Africa's Talking may place Cookies for communication
            tracking and message delivery. Refer to Africa's Talking's privacy
            policy for their Cookie practices.
          </p>

          <h3 className="text-xl font-semibold mb-3">
            7.3 Social Media Platforms
          </h3>
          <p className="text-muted-foreground leading-relaxed">
            If you use social media login or sharing features on SRCA, social
            media platforms may place Cookies. Refer to their respective privacy
            policies for information about their Cookie practices.
          </p>
        </div>

        {/* Cookie Security */}
        <div className="mb-12 pb-12 border-b border-border">
          <h2 className="text-2xl font-bold mb-4">8. Cookie Security</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            We implement security measures to protect Cookie data:
          </p>
          <ul className="list-disc list-inside text-muted-foreground leading-relaxed space-y-2 mb-6">
            <li>
              <strong>Encryption:</strong> Sensitive Cookies are transmitted via
              HTTPS and encrypted in transit
            </li>
            <li>
              <strong>Secure Flag:</strong> Important Cookies have the "Secure"
              flag set to prevent transmission over unencrypted connections
            </li>
            <li>
              <strong>HttpOnly Flag:</strong> Authentication Cookies have the
              "HttpOnly" flag to prevent access by JavaScript, protecting
              against XSS attacks
            </li>
            <li>
              <strong>SameSite Attribute:</strong> Cookies use the SameSite
              attribute to prevent CSRF attacks and limit cross-site tracking
            </li>
            <li>
              <strong>Regular Audits:</strong> We regularly audit our Cookie
              implementation for security vulnerabilities
            </li>
          </ul>
        </div>

        {/* Children and Cookies */}
        <div className="mb-12 pb-12 border-b border-border">
          <h2 className="text-2xl font-bold mb-4">9. Children and Cookies</h2>
          <p className="text-muted-foreground leading-relaxed">
            SRCA is not directed at children under 13. We do not knowingly place
            Cookies on devices of children under 13. If you believe we have
            placed Cookies on a child's device, please contact us immediately at
            privacy@srca.io.
          </p>
        </div>

        {/* Updates to Cookie Policy */}
        <div className="mb-12 pb-12 border-b border-border">
          <h2 className="text-2xl font-bold mb-4">
            10. Updates to This Cookie Policy
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            We may update this Cookie Policy from time to time to reflect
            changes in our Cookies, technology, legal requirements, or other
            factors. Changes become effective immediately upon publication. We
            will notify you of material changes by:
          </p>
          <ul className="list-disc list-inside text-muted-foreground leading-relaxed space-y-2 mb-6">
            <li>Updating the "Last Updated" date at the top of this policy</li>
            <li>Displaying a prominent notice on our Platform</li>
            <li>
              Sending you an email if you have provided your email address
            </li>
          </ul>
          <p className="text-muted-foreground leading-relaxed">
            Your continued use of SRCA after updates constitute your acceptance
            of the revised Cookie Policy.
          </p>
        </div>

        {/* Contact Us */}
        <div className="pb-12">
          <h2 className="text-2xl font-bold mb-4">
            11. Questions About Our Cookie Practices?
          </h2>
          <Card className="p-6 bg-secondary/30">
            <p className="mb-4 text-muted-foreground">
              If you have questions or concerns about our use of Cookies, please
              contact us:
            </p>
            <p className="mb-2">
              <strong>Email:</strong> privacy@srca.io
            </p>
            <p className="mb-2">
              <strong>Contact Form:</strong> Use our{' '}
              <Link href="/contact" className="text-primary hover:underline">
                contact form
              </Link>
            </p>
            <p className="text-sm text-muted-foreground mt-4">
              We will respond to Cookie-related inquiries within thirty (30)
              days.
            </p>
          </Card>
        </div>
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
