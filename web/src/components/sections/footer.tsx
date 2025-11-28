'use client';

import Link from 'next/link';
import { Globe, Phone, Mail, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-earth-darkGreen/40 border-t border-earth-cream/10 py-8 sm:py-12 px-3 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-6 sm:mb-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center space-x-2 mb-3 sm:mb-4">
              <Globe className="w-6 h-6 sm:w-8 sm:h-8 text-earth-gold" />
              <span className="text-lg sm:text-xl font-bold text-earth-cream">
                SRCA
              </span>
            </div>
            <p className="text-sm text-earth-cream/70 mb-3 sm:mb-4 max-w-xs">
              AI-powered connectivity mapping for rural African communities.
            </p>
            <div className="text-xs text-earth-cream/60">
              Emergency: *123*1#
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-earth-cream mb-3">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="#features"
                  className="text-sm text-earth-cream/70 hover:text-earth-cream"
                >
                  Features
                </Link>
              </li>
              <li>
                <Link
                  href="#coverage"
                  className="text-sm text-earth-cream/70 hover:text-earth-cream"
                >
                  Coverage
                </Link>
              </li>
              <li>
                <Link
                  href="/dashboard"
                  className="text-sm text-earth-cream/70 hover:text-earth-cream"
                >
                  Dashboard
                </Link>
              </li>
              <li>
                <Link
                  href="/docs"
                  className="text-sm text-earth-cream/70 hover:text-earth-cream"
                >
                  Documentation
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-sm font-semibold text-earth-cream mb-3">
              Support
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/help"
                  className="text-sm text-earth-cream/70 hover:text-earth-cream"
                >
                  Help Center
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-earth-cream/70 hover:text-earth-cream"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  href="/status"
                  className="text-sm text-earth-cream/70 hover:text-earth-cream"
                >
                  System Status
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-sm text-earth-cream/70 hover:text-earth-cream"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-earth-cream mb-3">
              Contact
            </h3>
            <ul className="space-y-2">
              <li className="flex items-center text-sm text-earth-cream/70">
                <Phone className="w-4 h-4 mr-2" />
                *123*1#
              </li>
              <li className="flex items-center text-sm text-earth-cream/70">
                <Mail className="w-4 h-4 mr-2" />
                support@srca.com
              </li>
              <li className="flex items-start text-sm text-earth-cream/70">
                <MapPin className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" />
                Rural Africa
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-earth-cream/10 pt-6 sm:pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-3 sm:space-y-0">
            <div className="text-xs sm:text-sm text-earth-cream/60 text-center sm:text-left">
              © 2024 SRCA. Built for African rural communities with ❤️
            </div>
            <div className="flex space-x-4 sm:space-x-6">
              <Link
                href="/terms"
                className="text-xs sm:text-sm text-earth-cream/60 hover:text-earth-cream"
              >
                Terms
              </Link>
              <Link
                href="/privacy"
                className="text-xs sm:text-sm text-earth-cream/60 hover:text-earth-cream"
              >
                Privacy
              </Link>
              <Link
                href="/cookies"
                className="text-xs sm:text-sm text-earth-cream/60 hover:text-earth-cream"
              >
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
