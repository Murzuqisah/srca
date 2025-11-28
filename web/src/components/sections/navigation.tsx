'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Menu, X, Globe } from 'lucide-react';
import { useState } from 'react';

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-nav">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Globe className="w-6 h-6 sm:w-8 sm:h-8 text-earth-gold" />
            <span className="text-lg sm:text-xl font-bold text-earth-cream">
              SRCA
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link
              href="#features"
              className="text-earth-cream/80 hover:text-earth-cream transition-colors"
            >
              Features
            </Link>
            <Link
              href="#coverage"
              className="text-earth-cream/80 hover:text-earth-cream transition-colors"
            >
              Coverage
            </Link>
            <Link
              href="/dashboard"
              className="text-earth-cream/80 hover:text-earth-cream transition-colors"
            >
              Dashboard
            </Link>
            <Link href="/auth/login">
              <Button
                size="sm"
                variant="outline"
                className="border-earth-cream/30 text-earth-cream hover:bg-earth-cream/10"
              >
                Login
              </Button>
            </Link>
            <Link href="/auth/signup">
              <Button
                size="sm"
                className="bg-earth-gold text-earth-darkGreen hover:bg-earth-cream"
              >
                Sign Up
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-earth-cream hover:text-earth-gold transition-colors"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden border-t border-earth-cream/10 bg-earth-darkGreen/95 backdrop-blur-lg">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link
                href="#features"
                className="block px-3 py-2 text-earth-cream/80 hover:text-earth-cream hover:bg-earth-cream/10 rounded-md transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Features
              </Link>
              <Link
                href="#coverage"
                className="block px-3 py-2 text-earth-cream/80 hover:text-earth-cream hover:bg-earth-cream/10 rounded-md transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Coverage
              </Link>
              <Link
                href="/dashboard"
                className="block px-3 py-2 text-earth-cream/80 hover:text-earth-cream hover:bg-earth-cream/10 rounded-md transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Dashboard
              </Link>
              <div className="flex flex-col space-y-2 px-3 pt-2">
                <Link
                  href="/auth/login"
                  className="w-full"
                  onClick={() => setIsOpen(false)}
                >
                  <Button
                    size="sm"
                    variant="outline"
                    className="w-full border-earth-cream/30 text-earth-cream hover:bg-earth-cream/10"
                  >
                    Login
                  </Button>
                </Link>
                <Link
                  href="/auth/signup"
                  className="w-full"
                  onClick={() => setIsOpen(false)}
                >
                  <Button
                    size="sm"
                    className="w-full bg-earth-gold text-earth-darkGreen hover:bg-earth-cream"
                  >
                    Sign Up
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
