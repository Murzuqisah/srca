'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Globe } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      window.location.href = '/dashboard';
    } catch (error) {
      console.error('Login failed:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0" style={{background: 'linear-gradient(135deg, #283618 0%, #606c38 50%, #bc6c25 100%)'}}>
        <div className="absolute top-20 left-20 w-72 h-72 rounded-full blur-3xl animate-pulse" style={{background: 'rgba(221, 161, 94, 0.2)'}}></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 rounded-full blur-3xl animate-pulse delay-1000" style={{background: 'rgba(96, 108, 56, 0.2)'}}></div>
        <div className="absolute top-1/2 left-1/4 w-64 h-64 rounded-full blur-3xl animate-pulse delay-2000" style={{background: 'rgba(254, 250, 224, 0.1)'}}></div>
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center px-4">
        <div className="w-full max-w-md">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6" style={{background: 'rgba(221, 161, 94, 0.2)', backdropFilter: 'blur(20px)'}}>
              <Globe className="w-8 h-8" style={{color: '#dda15e'}} />
            </div>
            <h1 className="text-4xl font-bold mb-2" style={{color: '#fefae0'}}>
              Welcome back
            </h1>
            <p className="text-lg" style={{color: 'rgba(254, 250, 224, 0.7)'}}>
              Sign in to your SRCA account
            </p>
          </div>

          {/* Form */}
          <div className="p-8 rounded-3xl" style={{background: 'rgba(254, 250, 224, 0.08)', backdropFilter: 'blur(20px)', border: '1px solid rgba(254, 250, 224, 0.15)'}}>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-4">
                <div>
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email address"
                    className="w-full h-12 px-4 rounded-xl border-0 text-base"
                    style={{background: 'rgba(254, 250, 224, 0.1)', color: '#fefae0', fontSize: '16px'}}
                    required
                  />
                </div>
                <div>
                  <Input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password"
                    className="w-full h-12 px-4 rounded-xl border-0 text-base"
                    style={{background: 'rgba(254, 250, 224, 0.1)', color: '#fefae0', fontSize: '16px'}}
                    required
                  />
                </div>
              </div>

              <Button
                type="submit"
                disabled={loading}
                className="w-full h-12 rounded-xl font-semibold text-base transition-all duration-200 hover:scale-[1.02]"
                style={{background: 'linear-gradient(135deg, #dda15e 0%, #bc6c25 100%)', color: '#fefae0', border: 'none'}}
              >
                {loading ? 'Signing in...' : 'Sign in'}
              </Button>
            </form>

            <div className="mt-8 text-center">
              <p style={{color: 'rgba(254, 250, 224, 0.7)'}}>
                Don't have an account?{' '}
                <Link href="/auth/signup" className="font-semibold hover:underline transition-colors" style={{color: '#dda15e'}}>
                  Create account
                </Link>
              </p>
            </div>

            <div className="mt-6 p-4 rounded-xl text-center" style={{background: 'rgba(96, 108, 56, 0.1)'}}>
              <p className="text-sm font-medium mb-1" style={{color: '#dda15e'}}>Demo Credentials</p>
              <p className="text-sm" style={{color: 'rgba(254, 250, 224, 0.8)'}}>admin@srca.com / password</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}