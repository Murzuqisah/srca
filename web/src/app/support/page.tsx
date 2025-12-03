"use client"

import Link from "next/link"
import { ArrowLeft, MessageCircle, Mail, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function SupportPage() {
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
        <h1 className="text-4xl font-bold mb-4">Support Center</h1>
        <p className="text-muted-foreground text-lg mb-12">We're here to help. Choose how you'd like to reach us.</p>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Card className="p-6 hover:shadow-lg transition-shadow">
            <Mail className="w-8 h-8 text-primary mb-4" />
            <h3 className="font-semibold mb-2">Email Support</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Contact us via email and we'll respond within 24 hours.
            </p>
            <Link href="mailto:support@srca.app" className="text-primary hover:underline text-sm font-semibold">
              support@srca.app
            </Link>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow">
            <Phone className="w-8 h-8 text-primary mb-4" />
            <h3 className="font-semibold mb-2">Phone Support</h3>
            <p className="text-sm text-muted-foreground mb-4">Call us for urgent issues. Available 9 AM - 5 PM EAT.</p>
            <Link href="tel:+254700000000" className="text-primary hover:underline text-sm font-semibold">
              +254 700 000 000
            </Link>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow">
            <MessageCircle className="w-8 h-8 text-primary mb-4" />
            <h3 className="font-semibold mb-2">Live Chat</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Chat with our support team in real-time during business hours.
            </p>
            <Button className="w-full text-sm" disabled>
              Coming Soon
            </Button>
          </Card>
        </div>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Common Issues</h2>
          <div className="space-y-4">
            <details className="border border-border rounded-lg p-4 cursor-pointer hover:bg-muted/50">
              <summary className="font-semibold flex justify-between items-center">
                <span>I can't log in to my account</span>
                <span>+</span>
              </summary>
              <p className="text-muted-foreground mt-4 text-sm">
                Try resetting your password using the "Forgot Password" link on the login page. If you still have
                issues, contact support@srca.app with your account email.
              </p>
            </details>

            <details className="border border-border rounded-lg p-4 cursor-pointer hover:bg-muted/50">
              <summary className="font-semibold flex justify-between items-center">
                <span>The map isn't loading on my dashboard</span>
                <span>+</span>
              </summary>
              <p className="text-muted-foreground mt-4 text-sm">
                Ensure you have granted location permissions and have a stable internet connection. Try refreshing the
                page or clearing your browser cache.
              </p>
            </details>

            <details className="border border-border rounded-lg p-4 cursor-pointer hover:bg-muted/50">
              <summary className="font-semibold flex justify-between items-center">
                <span>How do I report a connectivity issue?</span>
                <span>+</span>
              </summary>
              <p className="text-muted-foreground mt-4 text-sm">
                Log in to your dashboard, click "Report Issue," select the issue type, provide location details, and
                submit. Your report will be analyzed by our AI system.
              </p>
            </details>

            <details className="border border-border rounded-lg p-4 cursor-pointer hover:bg-muted/50">
              <summary className="font-semibold flex justify-between items-center">
                <span>Is my location data private?</span>
                <span>+</span>
              </summary>
              <p className="text-muted-foreground mt-4 text-sm">
                Yes. Your location data is encrypted and only used for connectivity mapping. See our Privacy Policy for
                complete details on data protection.
              </p>
            </details>
          </div>
        </section>

        <section className="bg-muted p-8 rounded-lg">
          <h2 className="text-xl font-bold mb-4">Can't find what you need?</h2>
          <p className="text-muted-foreground mb-6">
            Check our documentation or FAQ for more information about SRCA features and usage.
          </p>
          <div className="flex gap-4">
            <Link href="/docs">
              <Button variant="outline">View Documentation</Button>
            </Link>
            <Link href="/faq">
              <Button variant="outline">View FAQ</Button>
            </Link>
          </div>
        </section>
      </div>
    </div>
  )
}
