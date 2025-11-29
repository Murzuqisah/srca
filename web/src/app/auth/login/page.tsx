'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Globe } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Demo login - redirect to dashboard
    window.location.href = '/dashboard';
  };

  return (
    <div className="min-h-screen flex items-center justify-center" style={{background: 'linear-gradient(135deg, #283618 0%, #606c38 100%)'}}>
      <div className="max-w-md w-full mx-4">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Globe className="w-12 h-12" style={{color: '#dda15e'}} />
          </div>
          <h1 className="text-3xl font-bold" style={{color: '#fefae0'}}>Welcome to SRCA</h1>
          <p className="mt-2" style={{color: 'rgba(254, 250, 224, 0.8)'}}>Sign in to your account</p>
        </div>

        <div className="p-8 rounded-2xl" style={{background: 'rgba(254, 250, 224, 0.1)', backdropFilter: 'blur(20px)', border: '1px solid rgba(254, 250, 224, 0.2)'}}>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2" style={{color: '#fefae0'}}>Email</label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@srca.com"
                className="w-full"
                style={{background: 'rgba(254, 250, 224, 0.1)', border: '1px solid rgba(254, 250, 224, 0.3)', color: '#fefae0'}}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2" style={{color: '#fefae0'}}>Password</label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="password"
                className="w-full"
                style={{background: 'rgba(254, 250, 224, 0.1)', border: '1px solid rgba(254, 250, 224, 0.3)', color: '#fefae0'}}
              />
            </div>
            <Button
              type="submit"
              className="w-full py-3"
              style={{background: 'linear-gradient(to right, #dda15e, #bc6c25)', color: '#fefae0'}}
            >
              Sign In
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p style={{color: 'rgba(254, 250, 224, 0.8)'}}>
              Don't have an account?{' '}
              <Link href="/auth/signup" className="font-medium hover:underline" style={{color: '#dda15e'}}>
                Sign up
              </Link>
            </p>
          </div>

          <div className="mt-4 text-center">
            <p className="text-sm" style={{color: 'rgba(254, 250, 224, 0.6)'}}>
              Demo: admin@srca.com / password
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}