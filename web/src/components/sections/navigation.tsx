'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Menu, X, Globe } from 'lucide-react';
import { useState } from 'react';

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-navbar">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Globe className="w-6 h-6 sm:w-8 sm:h-8 text-muted" />
            <span className="text-lg sm:text-xl font-bold text-primary-foreground font-serif">
              SRCA
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link
              href="#features"
              className="text-primary-foreground/80 hover:text-primary-foreground transition-smooth"
            >
              Features
            </Link>
            <Link
              href="#coverage"
              className="text-primary-foreground/80 hover:text-primary-foreground transition-smooth"
            >
              Coverage
            </Link>
            <Link
              href="/dashboard"
              className="text-primary-foreground/80 hover:text-primary-foreground transition-smooth"
            >
              Dashboard
            </Link>
            <Link href="/auth/login">
              <Button
                size="sm"
                variant="outline"
                className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 transition-smooth"
              >
                Login
              </Button>
            </Link>
            <Link href="/auth/signup">
              <Button
                size="sm"
                className="bg-muted text-primary hover:bg-muted/90 transition-smooth"
              >
                Sign Up
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-primary-foreground hover:text-muted transition-smooth"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden border-t border-primary-foreground/10 glass backdrop-blur-lg">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link
                href="#features"
                className="block px-3 py-2 text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10 rounded-md transition-smooth"
                onClick={() => setIsOpen(false)}
              >
                Features
              </Link>
              <Link
                href="#coverage"
                className="block px-3 py-2 text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10 rounded-md transition-smooth"
                onClick={() => setIsOpen(false)}
              >
                Coverage
              </Link>
              <Link
                href="/dashboard"
                className="block px-3 py-2 text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10 rounded-md transition-smooth"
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
                    className="w-full border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 transition-smooth"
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
                    className="w-full bg-muted text-primary hover:bg-muted/90 transition-smooth"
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
