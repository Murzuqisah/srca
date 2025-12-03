"use client"

import Link from "next/link"
import { ArrowLeft, Shield, Lock, Eye, AlertTriangle } from "lucide-react"

export default function SecurityPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/" className="flex items-center gap-2 text-primary hover:underline">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-4">Security & Privacy</h1>
          <p className="text-muted-foreground text-lg">
            We take your data security and privacy seriously. Learn about our security measures and practices.
          </p>
        </div>

        <div className="space-y-12">
          <section>
            <div className="flex items-start gap-4">
              <Shield className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h2 className="text-2xl font-bold mb-4">Data Encryption</h2>
                <p className="text-muted-foreground mb-4">
                  All data transmitted between your device and SRCA servers is encrypted using industry-standard TLS 1.3
                  encryption protocols. Your sensitive information, including location data and personal details, is
                  protected with AES-256 encryption at rest.
                </p>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground text-sm">
                  <li>End-to-end encryption for all communications</li>
                  <li>AES-256 encryption for data at rest</li>
                  <li>TLS 1.3 for data in transit</li>
                  <li>Regular encryption audits by third-party security firms</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <div className="flex items-start gap-4">
              <Lock className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h2 className="text-2xl font-bold mb-4">Authentication & Access Control</h2>
                <p className="text-muted-foreground mb-4">
                  We use secure authentication mechanisms to protect your account access.
                </p>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground text-sm">
                  <li>JWT token-based authentication with 24-hour expiration</li>
                  <li>OAuth 2.0 integration for social login (Google, GitHub)</li>
                  <li>Multi-factor authentication support</li>
                  <li>Role-based access control (RBAC)</li>
                  <li>Automatic session timeout for inactive users</li>
                  <li>Secure password hashing using bcrypt</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <div className="flex items-start gap-4">
              <Eye className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h2 className="text-2xl font-bold mb-4">Privacy Practices</h2>
                <p className="text-muted-foreground mb-4">
                  Your location and personal data are handled with strict privacy protocols.
                </p>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground text-sm">
                  <li>Location data is only used with explicit user consent</li>
                  <li>Data is anonymized in analytics reports</li>
                  <li>No third-party data sharing without consent</li>
                  <li>GDPR compliant data handling</li>
                  <li>Right to access, modify, or delete your data</li>
                  <li>Data retention limited to necessary periods</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <div className="flex items-start gap-4">
              <AlertTriangle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h2 className="text-2xl font-bold mb-4">Security Practices</h2>
                <p className="text-muted-foreground mb-4">
                  We continuously improve our security posture through regular assessments and updates.
                </p>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground text-sm">
                  <li>Regular security audits by independent firms</li>
                  <li>Continuous vulnerability scanning and penetration testing</li>
                  <li>Automated security patching and updates</li>
                  <li>Content Security Policy (CSP) headers</li>
                  <li>Rate limiting to prevent brute force attacks</li>
                  <li>DDoS protection and mitigation</li>
                  <li>Incident response plan with 24/7 monitoring</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="bg-muted p-6 rounded-lg">
            <h2 className="text-xl font-bold mb-4">Report a Security Issue</h2>
            <p className="text-muted-foreground mb-4">
              If you discover a security vulnerability, please report it responsibly to our security team at{" "}
              <strong>security@srca.app</strong>
            </p>
            <p className="text-sm text-muted-foreground">
              Do not publicly disclose the vulnerability. We take security reports seriously and will acknowledge
              receipt within 48 hours.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Compliance</h2>
            <p className="text-muted-foreground mb-4">
              SRCA complies with international data protection and security standards:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>GDPR (General Data Protection Regulation)</li>
              <li>CCPA (California Consumer Privacy Act)</li>
              <li>PIPEDA (Personal Information Protection and Electronic Documents Act)</li>
              <li>SOC 2 Type II certification</li>
              <li>ISO 27001 security management standards</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  )
}
