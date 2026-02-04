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
            <div className="w-9 h-9 bg-gradient-to-br from-cyan-500 to-emerald-400 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <Globe className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-semibold text-foreground tracking-tight">SRCA</span>
          </div>
          <div className="hidden md:flex gap-8">
            <Link href="#home" className="text-slate-200 hover:text-cyan-200 transition-colors font-medium">
              Home
            </Link>
            <Link href="#features" className="text-slate-200 hover:text-cyan-200 transition-colors font-medium">
              Features
            </Link>
            <Link href="#pricing" className="text-slate-200 hover:text-cyan-200 transition-colors font-medium">
              Pricing
            </Link>
            <Link href="#coverage" className="text-slate-200 hover:text-cyan-200 transition-colors font-medium">
              Impact
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <ThemeSwitcher />
            <Link href="/auth/login">
              <Button variant="ghost" className="text-slate-200 hover:text-white btn-curvy">
                Login
              </Button>
            </Link>
            <Link href="/auth/signup">
              <Button className="bg-gradient-to-r from-cyan-500 to-emerald-400 hover:from-cyan-400 hover:to-emerald-300 text-slate-950 border-0 btn-curvy shadow-lg shadow-cyan-500/20">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </nav>
    </>
  );
}
