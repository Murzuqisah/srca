"use client"

import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default function DocsPage() {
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
        <div className="prose dark:prose-invert max-w-none">
          <h1 className="text-4xl font-bold mb-4">Documentation</h1>
          <p className="text-muted-foreground text-lg mb-8">
            Complete guide to using the Smart Rural Connectivity Assist (SRCA) platform.
          </p>

          <div className="space-y-12 mt-12">
            <section>
              <h2 className="text-2xl font-bold mb-4 mt-8">Getting Started</h2>
              <p className="text-muted-foreground mb-4">
                Welcome to SRCA. This documentation will help you navigate the platform and make the most of its
                features.
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>Create an account and select your user role</li>
                <li>Enable location services for connectivity tracking</li>
                <li>Access your role-specific dashboard</li>
                <li>Start reporting or monitoring connectivity issues</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 mt-8">User Roles</h2>
              <div className="space-y-4">
                <div className="border border-border rounded-lg p-4">
                  <h3 className="font-semibold mb-2">Community Member</h3>
                  <p className="text-sm text-muted-foreground">
                    Report connectivity issues, view local network status, and receive optimization tips.
                  </p>
                </div>
                <div className="border border-border rounded-lg p-4">
                  <h3 className="font-semibold mb-2">School Representative</h3>
                  <p className="text-sm text-muted-foreground">
                    Monitor institutional connectivity, access analytics, and plan infrastructure improvements.
                  </p>
                </div>
                <div className="border border-border rounded-lg p-4">
                  <h3 className="font-semibold mb-2">NGO Representative</h3>
                  <p className="text-sm text-muted-foreground">
                    Manage community programs, track outreach efforts, and monitor network coverage expansion.
                  </p>
                </div>
                <div className="border border-border rounded-lg p-4">
                  <h3 className="font-semibold mb-2">Government Official</h3>
                  <p className="text-sm text-muted-foreground">
                    Plan infrastructure, allocate resources, and coordinate with telecom providers.
                  </p>
                </div>
                <div className="border border-border rounded-lg p-4">
                  <h3 className="font-semibold mb-2">Administrator</h3>
                  <p className="text-sm text-muted-foreground">
                    Manage the entire system, users, reports, and analytics dashboards.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 mt-8">Connectivity Dashboard</h2>
              <p className="text-muted-foreground mb-4">
                The dashboard provides real-time insights into network coverage and quality:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>
                  <strong>Heat Map:</strong> Visualize signal strength across regions
                </li>
                <li>
                  <strong>Analytics:</strong> Track connectivity trends over time
                </li>
                <li>
                  <strong>Reports:</strong> Review community-submitted issues
                </li>
                <li>
                  <strong>Alerts:</strong> Receive notifications about network changes
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 mt-8">Reporting Issues</h2>
              <p className="text-muted-foreground mb-4">Help improve rural connectivity by reporting network issues:</p>
              <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
                <li>Navigate to your dashboard</li>
                <li>Click "Report Issue" button</li>
                <li>Select issue type (no signal, slow internet, high cost, etc.)</li>
                <li>Add location details and description</li>
                <li>Submit report for AI analysis</li>
              </ol>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 mt-8">Privacy & Security</h2>
              <p className="text-muted-foreground mb-4">
                Your data is protected with industry-standard encryption. Location data is only used to:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>Map connectivity patterns</li>
                <li>Provide personalized recommendations</li>
                <li>Generate anonymized analytics</li>
              </ul>
              <p className="text-muted-foreground mt-4">
                See our{" "}
                <Link href="/privacy" className="text-primary hover:underline">
                  Privacy Policy
                </Link>{" "}
                for complete details.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 mt-8">API Integration</h2>
              <p className="text-muted-foreground mb-4">
                Developers can integrate SRCA with third-party applications using our REST API.
              </p>
              <p className="text-muted-foreground">
                Full API documentation is available at <code className="bg-muted px-2 py-1 rounded">/api/docs</code>
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}
