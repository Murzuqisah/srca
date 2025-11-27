"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"
import { ChevronRight, MapPin, TrendingUp, AlertCircle, Users, Zap } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-primary">SRCA</div>
          <div className="hidden md:flex gap-8">
            <Link href="#features" className="hover:text-primary transition">
              Features
            </Link>
            <Link href="#benefits" className="hover:text-primary transition">
              Benefits
            </Link>
            <Link href="#about" className="hover:text-primary transition">
              About
            </Link>
            <Link href="/contact" className="hover:text-primary transition">
              Contact
            </Link>
          </div>
          <div className="flex gap-3">
            <Link href="/login">
              <Button variant="outline">Login</Button>
            </Link>
            <Link href="/signup">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6 text-balance">
              Map Africa's Connectivity Future
            </h1>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              SRCA uses AI-powered analysis and real-time data to optimize network connectivity across Africa. Monitor,
              analyze, and improve connectivity for communities, schools, and businesses.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/signup">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 w-full sm:w-auto">
                  Start Mapping <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href="#features">
                <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg p-8 aspect-square flex items-center justify-center">
              <MapPin className="w-32 h-32 text-primary/40" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="px-4 sm:px-6 lg:px-8 py-16 md:py-24 bg-secondary/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Powerful Features</h2>
            <p className="text-lg text-muted-foreground">Everything you need to map and optimize connectivity</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: MapPin,
                title: "Real-Time Location Mapping",
                description: "Track connectivity data across specific locations with precise GPS coordinates",
              },
              {
                icon: TrendingUp,
                title: "AI-Powered Analytics",
                description: "Vertex AI analyzes trends and provides actionable insights for optimization",
              },
              {
                icon: AlertCircle,
                title: "Smart Alerting",
                description: "Receive SMS alerts and notifications for connectivity issues in real-time",
              },
              {
                icon: Zap,
                title: "Network Performance",
                description: "Monitor signal strength, speed, latency, and network type across providers",
              },
              {
                icon: Users,
                title: "Collaborative Platform",
                description: "NGOs, schools, and governments work together on connectivity improvement",
              },
              {
                icon: MapPin,
                title: "USSD Integration",
                description: "Enable feature phone users to report and access connectivity data via USSD",
              },
            ].map((feature, idx) => (
              <Card key={idx} className="p-6 hover:shadow-lg transition">
                <feature.icon className="w-8 h-8 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Who Benefits?</h2>
            <p className="text-lg text-muted-foreground">SRCA serves multiple stakeholders</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Governments",
                items: ["Infrastructure planning", "Policy decisions", "Regional coverage reports"],
              },
              {
                title: "NGOs & Communities",
                items: ["Identify connectivity gaps", "Community reporting", "Resource allocation"],
              },
              {
                title: "Educational Institutions",
                items: ["Connectivity monitoring", "Performance tracking", "Access reports"],
              },
              {
                title: "Network Operators",
                items: ["Coverage optimization", "Performance insights", "Service improvement"],
              },
            ].map((group, idx) => (
              <Card key={idx} className="p-8">
                <h3 className="text-2xl font-semibold mb-4 text-primary">{group.title}</h3>
                <ul className="space-y-3">
                  {group.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <ChevronRight className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="px-4 sm:px-6 lg:px-8 py-16 md:py-24 bg-secondary/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">About SRCA</h2>
              <p className="text-lg text-muted-foreground mb-4 leading-relaxed">
                SRCA (Signal Reach Connectivity Analysis) is an AI-powered system designed to map, monitor, and optimize
                network connectivity across Africa. We combine real-time data collection with advanced analytics to help
                communities, governments, and organizations make informed decisions about connectivity infrastructure.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Built with integration to Africa's Talking, our platform enables multi-channel communication including
                SMS alerts, USSD menus, and web dashboards to ensure everyone has access to connectivity insights.
              </p>
            </div>
            <div className="bg-gradient-to-br from-accent/30 to-primary/20 rounded-lg p-12 aspect-square flex items-center justify-center">
              <TrendingUp className="w-40 h-40 text-primary/30" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Map Connectivity?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join thousands of organizations improving connectivity across Africa
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/signup">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                Get Started Free
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline">
                Schedule a Demo
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-secondary/30 px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-bold text-lg mb-4">SRCA</h4>
              <p className="text-sm text-muted-foreground">AI-powered connectivity mapping for Africa</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#features" className="hover:text-foreground">
                    Features
                  </Link>
                </li>
                <li>
                  <Link href="#about" className="hover:text-foreground">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-foreground">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/blog" className="hover:text-foreground">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="hover:text-foreground">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-foreground">
                    About Us
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/privacy" className="hover:text-foreground">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/cookies" className="hover:text-foreground">
                    Cookie Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-foreground">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>Copyright 2025 SRCA. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
