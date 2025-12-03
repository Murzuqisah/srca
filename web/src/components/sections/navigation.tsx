'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Globe } from 'lucide-react';
import { ThemeSwitcher } from '@/components/theme-switcher';

export function Navigation() {
  return (
    <>
      {/* EYEBROW: Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-nav px-4 sm:px-6 lg:px-8 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
              <Globe className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-foreground">ZytraVPN</span>
          </div>
          <div className="hidden md:flex gap-8">
            <Link href="#home" className="text-gray-300 hover:text-blue-400 transition-colors font-medium">
              Home
            </Link>
            <Link href="#features" className="text-gray-300 hover:text-blue-400 transition-colors font-medium">
              Features
            </Link>
            <Link href="#pricing" className="text-gray-300 hover:text-blue-400 transition-colors font-medium">
              Pricing
            </Link>
            <Link href="#about" className="text-gray-300 hover:text-blue-400 transition-colors font-medium">
              About
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <ThemeSwitcher />
            <Link href="/auth/login">
              <Button variant="ghost" className="text-gray-300 hover:text-white btn-curvy">
                Login
              </Button>
            </Link>
            <Link href="/auth/signup">
              <Button className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white border-0 btn-curvy">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </nav>
    </>
  );
}
