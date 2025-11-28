'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export default function TermsPage() {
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
          Terms of Service
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Effective Date: January 1, 2025 | Last Updated: January 1, 2025
        </p>
      </section>

      {/* Content */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24 max-w-4xl mx-auto">
        {/* Introduction */}
        <div className="mb-12 pb-12 border-b border-border">
          <h2 className="text-2xl font-bold mb-4">
            Terms of Service Agreement
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            These Terms of Service ("Terms," "Agreement," or "ToS") constitute a
            legal and binding agreement between you ("User," "You," "Your," or
            "Client") and Signal Reach Connectivity Analysis ("SRCA," "we,"
            "us," "our," "Company," or "Service Provider") regarding your access
            to and use of our website, mobile applications, dashboards, APIs,
            and related services (collectively, the "Platform" or "Service").
          </p>
          <p className="text-muted-foreground leading-relaxed mb-4">
            By accessing, browsing, creating an account on, or otherwise using
            the Platform, you acknowledge that you have read, understood, and
            agree to be bound by these Terms of Service in their entirety. If
            you do not agree to these Terms, you may not use the Platform, and
            you should discontinue access immediately.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            These Terms apply to all users, regardless of whether you are using
            a free tier, paid subscription, institutional account, or any other
            access tier. Different terms may apply to specific features or
            services, which will be clearly identified.
          </p>
        </div>

        {/* Eligibility and Account */}
        <div className="mb-12 pb-12 border-b border-border">
          <h2 className="text-2xl font-bold mb-4">
            1. Eligibility, Registration, and Account Management
          </h2>

          <h3 className="text-xl font-semibold mb-3">1.1 Eligibility</h3>
          <p className="text-muted-foreground leading-relaxed mb-6">
            By using SRCA, you represent and warrant that:
          </p>
          <ul className="list-disc list-inside text-muted-foreground leading-relaxed space-y-2 mb-6">
            <li>
              You are at least 13 years of age (or the legal age of digital
              consent in your jurisdiction)
            </li>
            <li>You have the legal authority to enter into this Agreement</li>
            <li>
              You are not a minor or are otherwise prohibited from using online
              services under applicable law
            </li>
            <li>
              You are not located in or a resident of any jurisdiction where
              SRCA is prohibited
            </li>
            <li>All information you provide is accurate, true, and complete</li>
            <li>
              You will comply with all applicable laws and regulations in your
              jurisdiction
            </li>
          </ul>

          <h3 className="text-xl font-semibold mb-3">
            1.2 Account Registration
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            To access certain features of SRCA, you must create an account by
            providing:
          </p>
          <ul className="list-disc list-inside text-muted-foreground leading-relaxed space-y-2 mb-6">
            <li>Your full name</li>
            <li>A valid email address</li>
            <li>A secure password</li>
            <li>
              Your organization name and type (government, NGO, school,
              community, or operator)
            </li>
            <li>Your job title and role within your organization</li>
            <li>
              Your phone number (for multi-factor authentication and alert
              delivery)
            </li>
            <li>Any other information requested during registration</li>
          </ul>

          <h3 className="text-xl font-semibold mb-3">
            1.3 Account Responsibility
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-6">
            You are solely responsible for:
          </p>
          <ul className="list-disc list-inside text-muted-foreground leading-relaxed space-y-2 mb-6">
            <li>
              Maintaining the confidentiality of your password and account
              credentials
            </li>
            <li>
              Ensuring that your login information is not shared with
              unauthorized individuals
            </li>
            <li>
              Promptly notifying SRCA of any unauthorized access or security
              breaches
            </li>
            <li>
              All activities that occur under your account, whether authorized
              or not
            </li>
            <li>
              Ensuring that all information in your account remains accurate and
              current
            </li>
            <li>Maintaining the security of devices used to access SRCA</li>
          </ul>

          <h3 className="text-xl font-semibold mb-3">
            1.4 Account Suspension and Termination
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            SRCA reserves the right to suspend, disable, or terminate your
            account if we determine that:
          </p>
          <ul className="list-disc list-inside text-muted-foreground leading-relaxed space-y-2">
            <li>You have violated these Terms of Service</li>
            <li>
              Your account activity violates applicable laws or regulations
            </li>
            <li>
              You have engaged in fraudulent, abusive, or harassing behavior
            </li>
            <li>
              You are using the Platform for unauthorized or illegal purposes
            </li>
            <li>Your subscription payment has failed or is overdue</li>
            <li>
              We determine that continued account access poses a security risk
            </li>
          </ul>
        </div>

        {/* Permitted Use */}
        <div className="mb-12 pb-12 border-b border-border">
          <h2 className="text-2xl font-bold mb-4">
            2. Permitted Use and Acceptable Conduct
          </h2>

          <h3 className="text-xl font-semibold mb-3">2.1 Permitted Uses</h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            You may use SRCA only for lawful purposes and in accordance with
            these Terms. Specifically, you agree to use SRCA to:
          </p>
          <ul className="list-disc list-inside text-muted-foreground leading-relaxed space-y-2 mb-6">
            <li>
              Map, monitor, and analyze network connectivity across your region
              or organization
            </li>
            <li>Report connectivity issues and network performance problems</li>
            <li>
              Access anonymized, aggregated connectivity data and insights
            </li>
            <li>
              Generate reports and dashboards for your role (admin, government,
              NGO, school, or community)
            </li>
            <li>
              Collaborate with other authorized users within your organization
            </li>
            <li>
              Receive alerts and notifications about connectivity status and
              issues
            </li>
            <li>Communicate with SRCA support and provide feedback</li>
          </ul>

          <h3 className="text-xl font-semibold mb-3">2.2 Prohibited Conduct</h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            You agree NOT to use SRCA for any of the following purposes or in
            any of the following ways:
          </p>
          <ul className="list-disc list-inside text-muted-foreground leading-relaxed space-y-2 mb-6">
            <li>
              <strong>Illegal Activity:</strong> Any activity that violates
              applicable laws, regulations, or court orders
            </li>
            <li>
              <strong>Unauthorized Access:</strong> Attempting to access areas
              of the Platform you are not authorized to use or hacking into SRCA
              systems
            </li>
            <li>
              <strong>Data Scraping:</strong> Collecting, extracting, or
              harvesting data from SRCA without authorization using bots,
              crawlers, or other automated tools
            </li>
            <li>
              <strong>Reverse Engineering:</strong> Attempting to decompile,
              reverse engineer, or discover source code or technical details of
              SRCA
            </li>
            <li>
              <strong>Malicious Software:</strong> Uploading, transmitting, or
              distributing viruses, malware, or other malicious code
            </li>
            <li>
              <strong>False Information:</strong> Submitting false, misleading,
              or fraudulent connectivity data, reports, or information
            </li>
            <li>
              <strong>Harassment and Abuse:</strong> Engaging in harassment,
              bullying, threatening, or abusive behavior toward other users or
              SRCA staff
            </li>
            <li>
              <strong>Spam and Flooding:</strong> Sending unsolicited messages,
              spam, or flooding the system with requests to disrupt service
            </li>
            <li>
              <strong>Intellectual Property Infringement:</strong> Violating the
              intellectual property rights, copyrights, or trademarks of SRCA or
              others
            </li>
            <li>
              <strong>Privacy Violations:</strong> Attempting to access, obtain,
              or disclose personal information about other users without
              authorization
            </li>
            <li>
              <strong>Impersonation:</strong> Pretending to be someone else or
              misrepresenting your identity or affiliation
            </li>
            <li>
              <strong>Defamation:</strong> Making false statements that damage
              the reputation of individuals or organizations
            </li>
            <li>
              <strong>Obscene Content:</strong> Posting or sharing sexually
              explicit, pornographic, or obscene content
            </li>
            <li>
              <strong>Disruptive Activity:</strong> Taking actions that disrupt
              or interfere with the normal operation of SRCA
            </li>
            <li>
              <strong>Reselling or Redistribution:</strong> Reselling,
              redistributing, or providing SRCA access to unauthorized third
              parties
            </li>
          </ul>

          <h3 className="text-xl font-semibold mb-3">
            2.3 Data Submission Standards
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            When submitting connectivity data, reports, or any content to SRCA,
            you warrant that:
          </p>
          <ul className="list-disc list-inside text-muted-foreground leading-relaxed space-y-2">
            <li>
              All data is accurate, truthful, and reflects genuine measurements
            </li>
            <li>You have authorization to collect and submit the data</li>
            <li>
              The data does not infringe on others' intellectual property or
              privacy rights
            </li>
            <li>
              Location data is submitted with appropriate accuracy and context
            </li>
            <li>
              Network performance metrics are measured using standard tools and
              methodologies
            </li>
          </ul>
        </div>

        {/* Intellectual Property */}
        <div className="mb-12 pb-12 border-b border-border">
          <h2 className="text-2xl font-bold mb-4">
            3. Intellectual Property Rights
          </h2>

          <h3 className="text-xl font-semibold mb-3">
            3.1 SRCA's Intellectual Property
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            All content, features, functionality, design, graphics, text, code,
            algorithms, and other materials on or within SRCA (collectively,
            "Content") are the exclusive property of SRCA or its licensors and
            are protected by copyright, trademark, patent, and other
            intellectual property laws.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-6">
            This includes, without limitation:
          </p>
          <ul className="list-disc list-inside text-muted-foreground leading-relaxed space-y-2 mb-6">
            <li>The SRCA Platform, including all code and algorithms</li>
            <li>The "SRCA" trademark and logo</li>
            <li>Dashboard interfaces, visualizations, and layouts</li>
            <li>
              AI-powered analytics and predictive models (powered by Vertex AI)
            </li>
            <li>Original content, documentation, and guides</li>
            <li>User interface and user experience design elements</li>
          </ul>

          <h3 className="text-xl font-semibold mb-3">
            3.2 Limited License to Users
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Subject to your compliance with these Terms, SRCA grants you a
            limited, non-exclusive, non-transferable, and revocable license to
            access and use the Platform for the purposes authorized in Section
            2.1. This license does not include the right to:
          </p>
          <ul className="list-disc list-inside text-muted-foreground leading-relaxed space-y-2 mb-6">
            <li>Modify, copy, or create derivative works from the Platform</li>
            <li>Download or save content except as explicitly permitted</li>
            <li>
              Sell, resell, rent, lease, or transfer your access to others
            </li>
            <li>
              Use the Platform for commercial purposes without authorization
            </li>
            <li>
              Compete with or build alternative platforms using SRCA content
            </li>
          </ul>

          <h3 className="text-xl font-semibold mb-3">
            3.3 User-Submitted Content
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            When you submit connectivity data, reports, comments, or other
            content to SRCA ("User Content"), you grant SRCA a worldwide,
            non-exclusive, royalty-free, and perpetual license to:
          </p>
          <ul className="list-disc list-inside text-muted-foreground leading-relaxed space-y-2 mb-6">
            <li>Use your User Content to provide and improve SRCA services</li>
            <li>
              Analyze your data to identify connectivity trends and patterns
            </li>
            <li>
              Create aggregated and anonymized datasets for research and policy
              development
            </li>
            <li>
              Share anonymized insights derived from your data with other users
              and stakeholders
            </li>
            <li>Train machine learning models using your anonymized data</li>
          </ul>

          <h3 className="text-xl font-semibold mb-3">
            3.4 Ownership of User Content
          </h3>
          <p className="text-muted-foreground leading-relaxed">
            You retain ownership of the User Content you submit and grant SRCA a
            license to use it as described above. You are responsible for
            ensuring that you have the right to submit User Content and that it
            does not violate others' intellectual property rights.
          </p>
        </div>

        {/* Warranties and Disclaimers */}
        <div className="mb-12 pb-12 border-b border-border">
          <h2 className="text-2xl font-bold mb-4">
            4. Warranties and Disclaimers
          </h2>

          <h3 className="text-xl font-semibold mb-3">
            4.1 Disclaimer of Warranties
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            SRCA IS PROVIDED ON AN "AS-IS" AND "AS-AVAILABLE" BASIS WITHOUT
            WARRANTY OF ANY KIND, EXPRESS OR IMPLIED. SRCA SPECIFICALLY
            DISCLAIMS ALL IMPLIED WARRANTIES, INCLUDING BUT NOT LIMITED TO:
          </p>
          <ul className="list-disc list-inside text-muted-foreground leading-relaxed space-y-2 mb-6">
            <li>
              Warranty of merchantability or fitness for a particular purpose
            </li>
            <li>Warranty of title or non-infringement</li>
            <li>
              Warranty that SRCA will be error-free, bug-free, or uninterrupted
            </li>
            <li>Warranty that SRCA meets your expectations or requirements</li>
            <li>
              Warranty that services will be available 24/7 without downtime
            </li>
          </ul>

          <h3 className="text-xl font-semibold mb-3">4.2 Data Accuracy</h3>
          <p className="text-muted-foreground leading-relaxed mb-6">
            While we strive to provide accurate, up-to-date connectivity data:
          </p>
          <ul className="list-disc list-inside text-muted-foreground leading-relaxed space-y-2 mb-6">
            <li>We do not warrant that all data is 100% accurate or current</li>
            <li>
              Data may have latency or time delays between collection and
              display
            </li>
            <li>Device-specific factors may affect measurement accuracy</li>
            <li>
              Network conditions vary and are subject to real-time changes
            </li>
            <li>
              You assume all responsibility for decisions made based on SRCA
              data
            </li>
          </ul>

          <h3 className="text-xl font-semibold mb-3">
            4.3 AI and Predictive Analytics Disclaimers
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            SRCA uses Google Vertex AI for predictive analytics and insights. We
            do not warrant that:
          </p>
          <ul className="list-disc list-inside text-muted-foreground leading-relaxed space-y-2">
            <li>AI predictions are always accurate or correct</li>
            <li>
              Machine learning models will account for all possible scenarios
            </li>
            <li>Alerts are generated with 100% accuracy or completeness</li>
            <li>Insights cannot be misinterpreted or misapplied</li>
          </ul>
        </div>

        {/* Limitation of Liability */}
        <div className="mb-12 pb-12 border-b border-border">
          <h2 className="text-2xl font-bold mb-4">
            5. Limitation of Liability
          </h2>

          <h3 className="text-xl font-semibold mb-3">
            5.1 Limitation of Damages
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-6">
            TO THE FULLEST EXTENT PERMITTED BY LAW, IN NO EVENT SHALL SRCA, ITS
            OFFICERS, DIRECTORS, EMPLOYEES, AGENTS, OR LICENSORS BE LIABLE FOR
            ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, PUNITIVE, OR
            EXEMPLARY DAMAGES ARISING OUT OF OR IN CONNECTION WITH YOUR USE OF
            SRCA, INCLUDING BUT NOT LIMITED TO:
          </p>
          <ul className="list-disc list-inside text-muted-foreground leading-relaxed space-y-2 mb-6">
            <li>Loss of revenue, profit, or business opportunities</li>
            <li>Loss of data or information</li>
            <li>Lost productivity or business interruption</li>
            <li>Reputational harm or loss of goodwill</li>
            <li>Personal injury or emotional distress</li>
            <li>
              Any other damages arising from third-party actions or
              circumstances
            </li>
          </ul>

          <h3 className="text-xl font-semibold mb-3">
            5.2 Cap on Direct Liability
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            EXCEPT IN CASES OF GROSS NEGLIGENCE, WILLFUL MISCONDUCT, OR FRAUD,
            SRCA'S TOTAL LIABILITY FOR ANY DIRECT DAMAGES ARISING OUT OF OR IN
            CONNECTION WITH YOUR USE OF SRCA SHALL NOT EXCEED THE TOTAL AMOUNT
            YOU PAID TO SRCA IN THE TWELVE (12) MONTHS PRECEDING THE CLAIM, OR
            $100 USD, WHICHEVER IS GREATER.
          </p>

          <h3 className="text-xl font-semibold mb-3">
            5.3 Exclusions to Limitations
          </h3>
          <p className="text-muted-foreground leading-relaxed">
            These limitations do not apply to: (a) personal injury or death; (b)
            fraud, willful misconduct, or gross negligence; (c) breaches of
            confidentiality obligations; (d) indemnification obligations; or (e)
            violations of applicable law that cannot be limited or excluded.
          </p>
        </div>

        {/* Indemnification */}
        <div className="mb-12 pb-12 border-b border-border">
          <h2 className="text-2xl font-bold mb-4">6. Indemnification</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            You agree to defend, indemnify, and hold harmless SRCA and its
            officers, directors, employees, agents, and licensors from any and
            all third-party claims, damages, losses, costs, and expenses
            (including reasonable attorneys' fees) arising out of or in
            connection with:
          </p>
          <ul className="list-disc list-inside text-muted-foreground leading-relaxed space-y-2">
            <li>Your use of SRCA in violation of these Terms</li>
            <li>Your violation of applicable laws or regulations</li>
            <li>
              Your infringement of third-party intellectual property rights
            </li>
            <li>Your violation of third-party privacy or publicity rights</li>
            <li>Content you submit to SRCA</li>
            <li>
              Your violation of these Terms or any other agreement with SRCA
            </li>
          </ul>
        </div>

        {/* Data Protection and Privacy */}
        <div className="mb-12 pb-12 border-b border-border">
          <h2 className="text-2xl font-bold mb-4">
            7. Data Protection and Privacy
          </h2>

          <h3 className="text-xl font-semibold mb-3">7.1 Data Processing</h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            By using SRCA, you acknowledge that:
          </p>
          <ul className="list-disc list-inside text-muted-foreground leading-relaxed space-y-2 mb-6">
            <li>
              Your personal information is processed in accordance with our
              Privacy Policy
            </li>
            <li>
              Your location data may be collected, stored, and analyzed for
              connectivity mapping
            </li>
            <li>
              Your connectivity measurements are used to train AI models and
              improve the Platform
            </li>
            <li>
              Your data may be transferred to Google Cloud Platform and other
              third-party processors
            </li>
            <li>
              You have reviewed and agree to the terms of our Privacy Policy and
              Cookie Policy
            </li>
          </ul>

          <h3 className="text-xl font-semibold mb-3">7.2 Data Retention</h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            We retain data in accordance with our Privacy Policy:
          </p>
          <ul className="list-disc list-inside text-muted-foreground leading-relaxed space-y-2">
            <li>Raw connectivity data: 12 months for real-time analysis</li>
            <li>Aggregated data: Longer retention for trend analysis</li>
            <li>
              Personal account information: While account is active and
              reasonable period thereafter
            </li>
            <li>Anonymized data: Indefinite retention for research purposes</li>
          </ul>
        </div>

        {/* Payment Terms */}
        <div className="mb-12 pb-12 border-b border-border">
          <h2 className="text-2xl font-bold mb-4">
            8. Payment Terms (If Applicable)
          </h2>

          <h3 className="text-xl font-semibold mb-3">
            8.1 Subscription and Fees
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-6">
            If you elect to subscribe to a paid tier of SRCA:
          </p>
          <ul className="list-disc list-inside text-muted-foreground leading-relaxed space-y-2 mb-6">
            <li>You authorize SRCA to charge your selected payment method</li>
            <li>Fees are due in advance of the billing period</li>
            <li>
              Billing occurs on the same day each month or annually, as selected
            </li>
            <li>
              You are responsible for maintaining accurate payment information
            </li>
            <li>SRCA may change fees with 30 days' notice</li>
          </ul>

          <h3 className="text-xl font-semibold mb-3">
            8.2 Cancellation and Refunds
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Subscription cancellation and refund policies are as follows:
          </p>
          <ul className="list-disc list-inside text-muted-foreground leading-relaxed space-y-2 mb-6">
            <li>
              You may cancel your subscription at any time through your account
              settings
            </li>
            <li>
              Cancellation takes effect at the end of the current billing period
            </li>
            <li>
              No refunds are issued for partial months unless required by law
            </li>
            <li>Refund requests must be submitted within 30 days of payment</li>
            <li>
              Refunds are issued via the original payment method within 7-10
              business days
            </li>
          </ul>
        </div>

        {/* Termination */}
        <div className="mb-12 pb-12 border-b border-border">
          <h2 className="text-2xl font-bold mb-4">9. Termination</h2>

          <h3 className="text-xl font-semibold mb-3">
            9.1 Termination by User
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            You may terminate your account and cease using SRCA at any time by:
          </p>
          <ul className="list-disc list-inside text-muted-foreground leading-relaxed space-y-2 mb-6">
            <li>
              Logging into your account and selecting the "Delete Account"
              option
            </li>
            <li>Sending a termination request to support@srca.io</li>
            <li>Submitting a request through our contact form</li>
          </ul>

          <h3 className="text-xl font-semibold mb-3">
            9.2 Termination by SRCA
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            SRCA may terminate or suspend your account immediately if:
          </p>
          <ul className="list-disc list-inside text-muted-foreground leading-relaxed space-y-2 mb-6">
            <li>You breach these Terms of Service</li>
            <li>
              You engage in illegal activity or behavior that violates our
              content policies
            </li>
            <li>Your account poses a security risk to SRCA or other users</li>
            <li>Payment for your subscription fails or is overdue</li>
            <li>
              We determine that continued provision of service is inadvisable
            </li>
          </ul>

          <h3 className="text-xl font-semibold mb-3">
            9.3 Effect of Termination
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Upon termination:
          </p>
          <ul className="list-disc list-inside text-muted-foreground leading-relaxed space-y-2">
            <li>Your access to SRCA is terminated immediately</li>
            <li>
              Your personal data is handled in accordance with our Privacy
              Policy
            </li>
            <li>
              Any content you submitted may be retained for legal or compliance
              purposes
            </li>
            <li>Provisions surviving termination continue in effect</li>
          </ul>
        </div>

        {/* Modifications to Service */}
        <div className="mb-12 pb-12 border-b border-border">
          <h2 className="text-2xl font-bold mb-4">10. Modifications to SRCA</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            SRCA reserves the right to modify, suspend, or discontinue the
            Platform or any features or functionality at any time. We may also
            perform maintenance that may temporarily interrupt service. SRCA
            will make reasonable efforts to notify users of significant changes
            or planned maintenance, but we do not guarantee uninterrupted
            service.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Changes to these Terms take effect upon publication, and your
            continued use of SRCA constitutes acceptance of modified terms. If
            you do not agree with changes, you must stop using SRCA.
          </p>
        </div>

        {/* Governing Law and Dispute Resolution */}
        <div className="mb-12 pb-12 border-b border-border">
          <h2 className="text-2xl font-bold mb-4">
            11. Governing Law and Dispute Resolution
          </h2>

          <h3 className="text-xl font-semibold mb-3">11.1 Governing Law</h3>
          <p className="text-muted-foreground leading-relaxed mb-6">
            These Terms of Service and all related disputes shall be governed by
            and construed in accordance with the laws of Kenya, without regard
            to its conflict of law principles. The application of the United
            Nations Convention on Contracts for the International Sale of Goods
            is expressly excluded.
          </p>

          <h3 className="text-xl font-semibold mb-3">
            11.2 Dispute Resolution
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            In the event of any dispute arising out of or in connection with
            these Terms, your use of SRCA, or your relationship with SRCA:
          </p>
          <ul className="list-disc list-inside text-muted-foreground leading-relaxed space-y-2 mb-6">
            <li>
              <strong>Informal Resolution:</strong> You agree to contact SRCA at
              legal@srca.io and attempt to resolve the dispute informally within
              30 days
            </li>
            <li>
              <strong>Escalation:</strong> If informal resolution fails, either
              party may initiate formal dispute resolution
            </li>
            <li>
              <strong>Arbitration:</strong> Any unresolved disputes shall be
              resolved through binding arbitration under the Rules of
              Arbitration of the International Chamber of Commerce (ICC)
            </li>
            <li>
              <strong>Venue:</strong> Arbitration shall take place in Nairobi,
              Kenya, unless mutually agreed otherwise
            </li>
            <li>
              <strong>Language:</strong> The language of arbitration shall be
              English
            </li>
          </ul>

          <h3 className="text-xl font-semibold mb-3">11.3 Injunctive Relief</h3>
          <p className="text-muted-foreground leading-relaxed">
            Notwithstanding the arbitration clause above, SRCA may seek
            injunctive relief in any court of competent jurisdiction to prevent
            irreparable harm or enforce intellectual property rights.
          </p>
        </div>

        {/* Severability and Entire Agreement */}
        <div className="mb-12 pb-12 border-b border-border">
          <h2 className="text-2xl font-bold mb-4">
            12. Severability and Entire Agreement
          </h2>

          <h3 className="text-xl font-semibold mb-3">12.1 Severability</h3>
          <p className="text-muted-foreground leading-relaxed mb-6">
            If any provision of these Terms is deemed invalid, illegal, or
            unenforceable by a court of competent jurisdiction, that provision
            shall be severed, and the remaining provisions shall continue in
            full force and effect to the maximum extent permitted by law.
          </p>

          <h3 className="text-xl font-semibold mb-3">12.2 Entire Agreement</h3>
          <p className="text-muted-foreground leading-relaxed mb-6">
            These Terms of Service, together with our Privacy Policy, Cookie
            Policy, and any other referenced agreements, constitute the entire
            agreement between you and SRCA regarding your use of the Platform
            and supersede all prior negotiations, understandings, and
            agreements, whether written or oral.
          </p>

          <h3 className="text-xl font-semibold mb-3">12.3 No Waiver</h3>
          <p className="text-muted-foreground leading-relaxed">
            SRCA's failure to enforce any provision of these Terms does not
            constitute a waiver of that provision or any other provision. Any
            waiver must be in writing and signed by an authorized representative
            of SRCA.
          </p>
        </div>

        {/* Contact Us */}
        <div className="mb-12 pb-12 border-b border-border">
          <h2 className="text-2xl font-bold mb-4">13. Contact Information</h2>
          <Card className="p-6 bg-secondary/30 mb-6">
            <p className="mb-4 text-muted-foreground">
              For questions about these Terms of Service, please contact us:
            </p>
            <p className="mb-2">
              <strong>Email:</strong> legal@srca.io
            </p>
            <p className="mb-2">
              <strong>Support:</strong> support@srca.io
            </p>
            <p className="mb-2">
              <strong>Contact Form:</strong> Use our{' '}
              <Link href="/contact" className="text-primary hover:underline">
                contact form
              </Link>
            </p>
            <p className="mb-2">
              <strong>Mailing Address:</strong> SRCA Headquarters, Nairobi,
              Kenya
            </p>
            <p className="text-sm text-muted-foreground mt-4">
              We will respond to legal inquiries within 30 days.
            </p>
          </Card>
        </div>

        {/* Final Provisions */}
        <div className="pb-12">
          <h2 className="text-2xl font-bold mb-4">
            14. Updates and Amendments
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            SRCA may update these Terms of Service from time to time to reflect:
          </p>
          <ul className="list-disc list-inside text-muted-foreground leading-relaxed space-y-2 mb-6">
            <li>Changes to our services and features</li>
            <li>Changes in applicable laws and regulations</li>
            <li>Updates to business practices and policies</li>
            <li>Improvements in clarity and transparency</li>
          </ul>
          <p className="text-muted-foreground leading-relaxed">
            Updates become effective immediately upon publication. We will
            notify you of material changes by email or prominent notice on the
            Platform. Your continued use of SRCA after changes constitutes your
            acceptance of the revised Terms.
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
