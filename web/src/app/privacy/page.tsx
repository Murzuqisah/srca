'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export default function PrivacyPage() {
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
          Privacy Policy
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
            Signal Reach Connectivity Analysis ("SRCA," "we," "us," "our," or
            "Company") is committed to protecting your privacy and ensuring you
            have a positive experience on our platform. This Privacy Policy
            explains how we collect, use, disclose, and otherwise process your
            personal information in connection with our website, mobile
            applications, dashboards, and related services (collectively, the
            "Platform").
          </p>
          <p className="text-muted-foreground leading-relaxed">
            This Privacy Policy applies to all users of SRCA, including
            government officials, NGO representatives, school administrators,
            community members, and network operators. We encourage you to read
            this policy carefully and contact us if you have any questions about
            our privacy practices. By accessing or using SRCA, you acknowledge
            that you have read, understood, and agree to be bound by all the
            terms of this Privacy Policy.
          </p>
        </div>

        {/* Information We Collect */}
        <div className="mb-12 pb-12 border-b border-border">
          <h2 className="text-2xl font-bold mb-4">1. Information We Collect</h2>

          <h3 className="text-xl font-semibold mb-3 mt-6">
            1.1 Information You Provide Directly
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            We collect information you voluntarily provide when using our
            Platform, including:
          </p>
          <ul className="list-disc list-inside text-muted-foreground leading-relaxed space-y-2 mb-6">
            <li>
              <strong>Account Registration Information:</strong> When creating
              an account, we collect your name, email address, phone number,
              organization name, job title, organization type (government, NGO,
              school, community, or operator), password, and account
              preferences.
            </li>
            <li>
              <strong>Profile Information:</strong> Any additional profile
              details you choose to provide, including profile pictures,
              biographical information, institutional affiliation, and
              role-specific information relevant to your organization.
            </li>
            <li>
              <strong>Connectivity Reports:</strong> Data you submit through our
              reporting system, including location coordinates, connectivity
              measurements (signal strength, speed, latency, bandwidth), network
              type, provider information, issues encountered, and timestamped
              readings.
            </li>
            <li>
              <strong>Communication Data:</strong> Messages, comments, feedback,
              support requests, and any other content you create or share within
              the platform or through our support channels.
            </li>
            <li>
              <strong>Form Submissions:</strong> Information provided through
              contact forms, survey forms, feedback forms, inquiry forms, and
              any other interactive forms on our Platform.
            </li>
          </ul>

          <h3 className="text-xl font-semibold mb-3 mt-6">
            1.2 Information Collected Automatically
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            We automatically collect certain information about your device and
            your use of the Platform:
          </p>
          <ul className="list-disc list-inside text-muted-foreground leading-relaxed space-y-2 mb-6">
            <li>
              <strong>Device Information:</strong> Device model, operating
              system, unique device identifiers, mobile network information,
              device settings, and hardware specifications.
            </li>
            <li>
              <strong>Location Data:</strong> Precise GPS coordinates when you
              use location-based features, with your permission. We also infer
              approximate location from IP addresses. Location data is critical
              for our connectivity mapping functionality.
            </li>
            <li>
              <strong>Usage Analytics:</strong> Pages visited, features
              accessed, time spent on sections, interaction patterns, search
              queries, filters applied, and clickstream data.
            </li>
            <li>
              <strong>Connectivity Metadata:</strong> Information about your
              device's network connection, including network type (WiFi, 4G, 5G,
              etc.), signal strength readings, connection stability metrics, and
              carrier information.
            </li>
            <li>
              <strong>Cookies and Similar Technologies:</strong> Data collected
              through cookies, web beacons, pixels, and similar tracking
              technologies (see our Cookie Policy for details).
            </li>
            <li>
              <strong>System Performance Data:</strong> Error logs, crash
              reports, application performance metrics, and diagnostic
              information to improve service reliability.
            </li>
          </ul>

          <h3 className="text-xl font-semibold mb-3 mt-6">
            1.3 Information from Third Parties
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            We may receive information about you from third parties in limited
            circumstances:
          </p>
          <ul className="list-disc list-inside text-muted-foreground leading-relaxed space-y-2">
            <li>
              <strong>Africa's Talking Integration:</strong> When you use SMS or
              USSD features integrated with Africa's Talking, we receive
              communication metadata, message content, delivery reports, and
              engagement data.
            </li>
            <li>
              <strong>Network Operators:</strong> When your organization shares
              network performance data with us, we may receive provider-reported
              metrics and coverage information.
            </li>
            <li>
              <strong>Public Databases:</strong> We may supplement your
              information with publicly available data about your organization
              or institution to enhance service quality.
            </li>
            <li>
              <strong>Your Organization:</strong> Administrative contacts from
              your organization may provide information about additional users
              or organizational settings.
            </li>
          </ul>
        </div>

        {/* How We Use Information */}
        <div className="mb-12 pb-12 border-b border-border">
          <h2 className="text-2xl font-bold mb-4">
            2. How We Use Your Information
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            We use the information we collect for the following purposes:
          </p>

          <h3 className="text-xl font-semibold mb-3">
            2.1 Service Delivery and Platform Operation
          </h3>
          <ul className="list-disc list-inside text-muted-foreground leading-relaxed space-y-2 mb-6">
            <li>
              Creating and maintaining your user account and access credentials
            </li>
            <li>Processing and analyzing connectivity data you submit</li>
            <li>
              Generating connectivity maps and visualizations for your region or
              organization
            </li>
            <li>
              Powering the AI-driven analytics and insights engine powered by
              Vertex AI
            </li>
            <li>Enabling real-time dashboard updates and notifications</li>
            <li>
              Facilitating role-based access controls and permissions management
            </li>
            <li>
              Processing multi-channel communications (web, SMS, USSD) through
              Africa's Talking
            </li>
          </ul>

          <h3 className="text-xl font-semibold mb-3">
            2.2 AI and Analytics Processing
          </h3>
          <ul className="list-disc list-inside text-muted-foreground leading-relaxed space-y-2 mb-6">
            <li>
              Applying Google Vertex AI models to identify connectivity patterns
              and trends
            </li>
            <li>Predicting connectivity challenges and infrastructure gaps</li>
            <li>
              Generating automated alerts for connectivity issues exceeding
              specified thresholds
            </li>
            <li>
              Creating aggregated, anonymized datasets for regional and national
              analysis
            </li>
            <li>
              Training machine learning models to improve prediction accuracy
              (using only anonymized data)
            </li>
            <li>
              Benchmarking performance metrics across similar institutions and
              regions
            </li>
          </ul>

          <h3 className="text-xl font-semibold mb-3">2.3 Communication</h3>
          <ul className="list-disc list-inside text-muted-foreground leading-relaxed space-y-2 mb-6">
            <li>
              Sending transactional emails (account confirmations, password
              resets, receipt confirmations)
            </li>
            <li>
              Delivering SMS alerts for critical connectivity issues and system
              updates
            </li>
            <li>
              Responding to your inquiries, support requests, and feedback
            </li>
            <li>
              Notifying you of platform updates, new features, and maintenance
              windows
            </li>
            <li>
              Sending periodic reports on connectivity trends for your
              organization or region
            </li>
            <li>
              Requesting feedback on your experience and suggestions for
              improvement
            </li>
          </ul>

          <h3 className="text-xl font-semibold mb-3">
            2.4 Safety, Security, and Legal Compliance
          </h3>
          <ul className="list-disc list-inside text-muted-foreground leading-relaxed space-y-2 mb-6">
            <li>
              Detecting, investigating, and preventing fraudulent transactions
              and security incidents
            </li>
            <li>
              Protecting against malicious, deceptive, or illegal activity
            </li>
            <li>
              Enforcing our Terms of Service and other applicable agreements
            </li>
            <li>
              Complying with court orders, legal processes, and government
              requests
            </li>
            <li>Establishing, exercising, and defending legal claims</li>
            <li>
              Protecting the rights, property, and safety of SRCA, our users,
              and the public
            </li>
            <li>
              Maintaining audit trails and compliance records for regulatory
              purposes
            </li>
          </ul>

          <h3 className="text-xl font-semibold mb-3">
            2.5 Research and Improvement
          </h3>
          <ul className="list-disc list-inside text-muted-foreground leading-relaxed space-y-2 mb-6">
            <li>
              Conducting research on connectivity patterns and digital divide
              challenges
            </li>
            <li>
              Analyzing user behavior to improve platform usability and
              performance
            </li>
            <li>
              Testing new features and functionality with limited user groups
            </li>
            <li>
              Generating anonymized insights for academic research and policy
              development
            </li>
            <li>
              Identifying and fixing technical issues and performance
              bottlenecks
            </li>
            <li>
              Developing new features based on usage patterns and user feedback
            </li>
          </ul>

          <h3 className="text-xl font-semibold mb-3">
            2.6 Legitimate Business Operations
          </h3>
          <ul className="list-disc list-inside text-muted-foreground leading-relaxed space-y-2">
            <li>
              Understanding user demographics and service adoption patterns
            </li>
            <li>Measuring platform performance and engagement metrics</li>
            <li>
              Managing inventory and optimizing server resource allocation
            </li>
            <li>Preventing service abuse and unauthorized access attempts</li>
            <li>Planning for business continuity and disaster recovery</li>
          </ul>
        </div>

        {/* Data Sharing */}
        <div className="mb-12 pb-12 border-b border-border">
          <h2 className="text-2xl font-bold mb-4">
            3. How We Share Your Information
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            We may share your information in the following circumstances:
          </p>

          <h3 className="text-xl font-semibold mb-3">
            3.1 Service Providers and Processors
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            We may share information with third-party service providers who
            perform services on our behalf, including:
          </p>
          <ul className="list-disc list-inside text-muted-foreground leading-relaxed space-y-2 mb-6">
            <li>
              <strong>Cloud Infrastructure Providers:</strong> Google Cloud
              Platform for hosting, data storage, and computational resources
            </li>
            <li>
              <strong>AI and Analytics Providers:</strong> Google Vertex AI for
              machine learning models and predictive analytics
            </li>
            <li>
              <strong>Communications Platforms:</strong> Africa's Talking for
              SMS, USSD, and voice communication delivery
            </li>
            <li>
              <strong>Payment Processors:</strong> Third-party payment providers
              for processing subscriptions and payments (if applicable)
            </li>
            <li>
              <strong>Analytics Services:</strong> Third-party analytics
              platforms to understand platform usage trends
            </li>
            <li>
              <strong>Support Services:</strong> Customer support platforms and
              ticketing systems
            </li>
          </ul>

          <h3 className="text-xl font-semibold mb-3">
            3.2 Organizational and Role-Based Sharing
          </h3>
          <ul className="list-disc list-inside text-muted-foreground leading-relaxed space-y-2 mb-6">
            <li>
              <strong>Within Your Organization:</strong> Users within the same
              organization can access shared connectivity data and reports based
              on their role and permissions
            </li>
            <li>
              <strong>Government Access:</strong> Government dashboard users can
              access aggregated and detailed connectivity data for their
              jurisdictions
            </li>
            <li>
              <strong>NGO Collaboration:</strong> NGOs can access
              community-reported data and regional connectivity trends
            </li>
            <li>
              <strong>Academic and Research:</strong> We may share anonymized,
              aggregated data with academic institutions for connectivity
              research
            </li>
          </ul>

          <h3 className="text-xl font-semibold mb-3">
            3.3 Business Transfers and Acquisitions
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-6">
            If SRCA is acquired, merged with another company, or files for
            bankruptcy, your information may be transferred as part of that
            transaction. We will provide notice before your information becomes
            subject to a different privacy policy.
          </p>

          <h3 className="text-xl font-semibold mb-3">
            3.4 Legal Requirements and Public Safety
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-6">
            We may disclose your information if required by law or if we believe
            in good faith that disclosure is necessary to:
          </p>
          <ul className="list-disc list-inside text-muted-foreground leading-relaxed space-y-2 mb-6">
            <li>
              Comply with applicable laws, regulations, court orders, or legal
              processes
            </li>
            <li>
              Respond to government, law enforcement, or national security
              requests
            </li>
            <li>
              Protect the safety, rights, and property of SRCA, our users, or
              the public
            </li>
            <li>
              Investigate or prevent potential security breaches or fraudulent
              activity
            </li>
          </ul>

          <h3 className="text-xl font-semibold mb-3">
            3.5 Aggregated and Anonymized Data
          </h3>
          <p className="text-muted-foreground leading-relaxed">
            We may share aggregated and anonymized data that cannot identify
            you, including anonymized connectivity patterns, regional trends,
            and statistical analysis, for research, public health initiatives,
            policy development, and business purposes without restriction.
          </p>
        </div>

        {/* Data Security */}
        <div className="mb-12 pb-12 border-b border-border">
          <h2 className="text-2xl font-bold mb-4">4. Data Security</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            We implement comprehensive technical, administrative, and physical
            safeguards to protect your personal information from unauthorized
            access, disclosure, alteration, and destruction:
          </p>
          <ul className="list-disc list-inside text-muted-foreground leading-relaxed space-y-2 mb-6">
            <li>
              <strong>Encryption:</strong> All data in transit uses TLS/SSL
              encryption. Sensitive data at rest is encrypted using AES-256 or
              equivalent
            </li>
            <li>
              <strong>Access Controls:</strong> Strict role-based access
              controls limit data access to authorized personnel only
            </li>
            <li>
              <strong>Authentication:</strong> Multi-factor authentication is
              available for account security
            </li>
            <li>
              <strong>Monitoring:</strong> Continuous monitoring for suspicious
              activity and intrusion detection
            </li>
            <li>
              <strong>Disaster Recovery:</strong> Regular backups and recovery
              testing to ensure data availability
            </li>
            <li>
              <strong>Vendor Security:</strong> Third-party vendors undergo
              security assessments and maintain compliance certifications
            </li>
          </ul>
          <p className="text-muted-foreground leading-relaxed">
            While we implement robust security measures, no system is completely
            secure. We cannot guarantee absolute security of your information.
            You assume risk when you transmit information to us or use our
            Platform.
          </p>
        </div>

        {/* User Rights */}
        <div className="mb-12 pb-12 border-b border-border">
          <h2 className="text-2xl font-bold mb-4">5. Your Privacy Rights</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Depending on your location, you may have the following rights
            regarding your personal information:
          </p>

          <h3 className="text-xl font-semibold mb-3">
            5.1 Access and Portability
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            You have the right to request access to the personal information we
            hold about you and, in some jurisdictions, to receive a copy in a
            portable format.
          </p>

          <h3 className="text-xl font-semibold mb-3">
            5.2 Correction and Deletion
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            You may request that we correct inaccurate information or delete
            information no longer necessary for our purposes. We may retain
            certain information for legal or operational reasons.
          </p>

          <h3 className="text-xl font-semibold mb-3">
            5.3 Opt-Out and Communication Preferences
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            You can manage your communication preferences by logging into your
            account or contacting us directly. You may opt out of non-essential
            communications, though we may continue sending transactional and
            legally required notifications.
          </p>

          <h3 className="text-xl font-semibold mb-3">
            5.4 Exercising Your Rights
          </h3>
          <p className="text-muted-foreground leading-relaxed">
            To exercise any of these rights, please contact us at
            privacy@srca.io or through the contact form on our website. We will
            respond to your request within thirty (30) days or as otherwise
            required by law.
          </p>
        </div>

        {/* Data Retention */}
        <div className="mb-12 pb-12 border-b border-border">
          <h2 className="text-2xl font-bold mb-4">6. Data Retention</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            We retain your personal information for as long as necessary to
            provide our services and fulfill the purposes outlined in this
            Privacy Policy, unless longer retention is required by law:
          </p>
          <ul className="list-disc list-inside text-muted-foreground leading-relaxed space-y-2 mb-6">
            <li>
              <strong>Account Information:</strong> Retained while your account
              is active and for a reasonable period thereafter for historical
              analysis and legal compliance
            </li>
            <li>
              <strong>Connectivity Data:</strong> Raw connectivity reports are
              retained for twelve (12) months for real-time analysis; aggregated
              data is retained longer for trend analysis
            </li>
            <li>
              <strong>Communication Records:</strong> Email and support logs are
              retained for five (5) years for compliance and dispute resolution
              purposes
            </li>
            <li>
              <strong>Analytics Data:</strong> Anonymized analytics data may be
              retained indefinitely for research and service improvement
            </li>
            <li>
              <strong>Backup Data:</strong> Backups may be retained for recovery
              purposes for up to one (1) year
            </li>
          </ul>
          <p className="text-muted-foreground leading-relaxed">
            When information is no longer needed, we will securely delete or
            anonymize it, unless we are required by law to retain it.
          </p>
        </div>

        {/* International Data Transfers */}
        <div className="mb-12 pb-12 border-b border-border">
          <h2 className="text-2xl font-bold mb-4">
            7. International Data Transfers
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            SRCA operates globally. Your information may be transferred to,
            stored in, and processed in countries other than your country of
            residence, which may have different data protection laws than your
            home country. By using our Platform, you consent to the transfer of
            your information to countries outside your country of residence,
            which may include countries that do not have data protection laws
            equivalent to those in your country.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Where required by law, we will implement standard contractual
            clauses, adequacy decisions, or other safeguards to protect your
            information during international transfers.
          </p>
        </div>

        {/* Third-Party Links */}
        <div className="mb-12 pb-12 border-b border-border">
          <h2 className="text-2xl font-bold mb-4">
            8. Third-Party Links and Services
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Our Platform may contain links to third-party websites and services
            that are not operated by SRCA. This Privacy Policy does not apply to
            third-party services, and we are not responsible for their privacy
            practices. We encourage you to review the privacy policies of any
            third-party services before providing your information or using
            their services.
          </p>
        </div>

        {/* Children's Privacy */}
        <div className="mb-12 pb-12 border-b border-border">
          <h2 className="text-2xl font-bold mb-4">9. Children's Privacy</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            SRCA is not intended for children under the age of 13 (or the
            applicable age of digital consent in your jurisdiction). We do not
            knowingly collect personal information from children under 13. If we
            become aware that we have collected information from a child under
            13, we will take steps to delete such information promptly.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            For school-based users, only authorized school administrators and
            teachers should create accounts and provide information on behalf of
            their institutions.
          </p>
        </div>

        {/* California Privacy Rights */}
        <div className="mb-12 pb-12 border-b border-border">
          <h2 className="text-2xl font-bold mb-4">
            10. California Consumer Privacy Rights
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            If you are a California resident, you have additional rights under
            the California Consumer Privacy Act (CCPA):
          </p>
          <ul className="list-disc list-inside text-muted-foreground leading-relaxed space-y-2 mb-6">
            <li>
              <strong>Right to Know:</strong> You can request what personal
              information we collect, use, share, and sell
            </li>
            <li>
              <strong>Right to Delete:</strong> You can request deletion of
              personal information we collect, subject to exceptions
            </li>
            <li>
              <strong>Right to Opt-Out:</strong> You can opt out of the "sale"
              or "sharing" of personal information (if applicable)
            </li>
            <li>
              <strong>Right to Non-Discrimination:</strong> We will not
              discriminate against you for exercising your privacy rights
            </li>
          </ul>
          <p className="text-muted-foreground leading-relaxed">
            To exercise CCPA rights, contact us at privacy@srca.io. We will
            verify your identity and respond within forty-five (45) days.
          </p>
        </div>

        {/* Contact Us */}
        <div className="mb-12 pb-12 border-b border-border">
          <h2 className="text-2xl font-bold mb-4">11. Contact Us</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            If you have questions about this Privacy Policy or our privacy
            practices, please contact us:
          </p>
          <Card className="p-6 bg-secondary/30">
            <p className="mb-2">
              <strong>Email:</strong> privacy@srca.io
            </p>
            <p className="mb-2">
              <strong>Mailing Address:</strong> SRCA Headquarters, Nairobi,
              Kenya
            </p>
            <p className="mb-2">
              <strong>Contact Form:</strong> Use our{' '}
              <Link href="/contact" className="text-primary hover:underline">
                contact form
              </Link>
            </p>
            <p className="text-sm text-muted-foreground mt-4">
              We will respond to privacy inquiries within thirty (30) days.
            </p>
          </Card>
        </div>

        {/* Policy Changes */}
        <div className="pb-12">
          <h2 className="text-2xl font-bold mb-4">
            12. Updates to This Privacy Policy
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            We may update this Privacy Policy from time to time to reflect
            changes in our practices, technology, legal requirements, or other
            factors. We will notify you of material changes by updating the
            "Last Updated" date at the top of this policy and, if changes are
            significant, by sending you an email notification or displaying a
            prominent notice on our Platform. Your continued use of SRCA after
            changes become effective constitutes your acceptance of the updated
            Privacy Policy.
          </p>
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
