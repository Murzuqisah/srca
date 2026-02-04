"use client"

import Link from "next/link"

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-slate-950/70 px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div>
            <h4 className="font-bold text-2xl mb-4 text-cyan-200">SRCA</h4>
            <p className="text-slate-300 leading-relaxed">
              AI-powered connectivity mapping for rural Africa. Bridging the digital divide with intelligent insights.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-6 text-slate-100">Product</h4>
            <ul className="space-y-3 text-slate-300">
              <li>
                <Link href="/#features" className="hover:text-cyan-200 transition-colors">
                  Features
                </Link>
              </li>
              <li>
                <Link href="/#pricing" className="hover:text-cyan-200 transition-colors">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-cyan-200 transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-cyan-200 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-6 text-slate-100">Resources</h4>
            <ul className="space-y-3 text-slate-300">
              <li>
                <Link href="/blog" className="hover:text-cyan-200 transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-cyan-200 transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/docs" className="hover:text-cyan-200 transition-colors">
                  Documentation
                </Link>
              </li>
              <li>
                <Link href="/support" className="hover:text-cyan-200 transition-colors">
                  Support
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-6 text-slate-100">Legal</h4>
            <ul className="space-y-3 text-slate-300">
              <li>
                <Link href="/privacy" className="hover:text-cyan-200 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-cyan-200 transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/cookies" className="hover:text-cyan-200 transition-colors">
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link href="/security" className="hover:text-cyan-200 transition-colors">
                  Security
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-slate-400 text-sm">© 2026 SRCA. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="/auth/login" className="text-slate-300 hover:text-cyan-200 transition-colors text-sm">
              Login
            </Link>
            <Link href="/auth/signup" className="text-slate-300 hover:text-cyan-200 transition-colors text-sm">
              Sign Up
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
