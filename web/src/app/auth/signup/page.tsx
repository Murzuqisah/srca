'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Globe } from 'lucide-react';

export default function SignupPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    organization: '',
    role: 'community'
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      window.location.href = '/dashboard';
    } catch (error) {
      console.error('Signup failed:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0" style={{background: 'linear-gradient(135deg, #283618 0%, #606c38 50%, #bc6c25 100%)'}}>
        <div className="absolute top-10 right-10 w-80 h-80 rounded-full blur-3xl animate-pulse" style={{background: 'rgba(221, 161, 94, 0.15)'}}></div>
        <div className="absolute bottom-10 left-10 w-96 h-96 rounded-full blur-3xl animate-pulse delay-1000" style={{background: 'rgba(96, 108, 56, 0.15)'}}></div>
        <div className="absolute top-1/3 right-1/3 w-64 h-64 rounded-full blur-3xl animate-pulse delay-2000" style={{background: 'rgba(254, 250, 224, 0.08)'}}></div>
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6" style={{background: 'rgba(221, 161, 94, 0.2)', backdropFilter: 'blur(20px)'}}>
              <Globe className="w-8 h-8" style={{color: '#dda15e'}} />
            </div>
            <h1 className="text-4xl font-bold mb-2" style={{color: '#fefae0'}}>
              Join SRCA
            </h1>
            <p className="text-lg" style={{color: 'rgba(254, 250, 224, 0.7)'}}>
              Create your account to get started
            </p>
          </div>

          {/* Form */}
          <div className="p-8 rounded-3xl" style={{background: 'rgba(254, 250, 224, 0.08)', backdropFilter: 'blur(20px)', border: '1px solid rgba(254, 250, 224, 0.15)'}}>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 gap-4">
                <Input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="Full name"
                  className="h-12 px-4 rounded-xl border-0 text-base"
                  style={{background: 'rgba(254, 250, 224, 0.1)', color: '#fefae0', fontSize: '16px'}}
                  required
                />
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  placeholder="Email address"
                  className="h-12 px-4 rounded-xl border-0 text-base"
                  style={{background: 'rgba(254, 250, 224, 0.1)', color: '#fefae0', fontSize: '16px'}}
                  required
                />
                <Input
                  type="text"
                  value={formData.organization}
                  onChange={(e) => setFormData({...formData, organization: e.target.value})}
                  placeholder="Organization (optional)"
                  className="h-12 px-4 rounded-xl border-0 text-base"
                  style={{background: 'rgba(254, 250, 224, 0.1)', color: '#fefae0', fontSize: '16px'}}
                />
                <select
                  value={formData.role}
                  onChange={(e) => setFormData({...formData, role: e.target.value})}
                  className="h-12 px-4 rounded-xl border-0 text-base"
                  style={{background: 'rgba(254, 250, 224, 0.1)', color: '#fefae0', fontSize: '16px'}}
                >
                  <option value="community">Community Member</option>
                  <option value="ngo">NGO</option>
                  <option value="government">Government</option>
                  <option value="school">School</option>
                </select>
                <Input
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  placeholder="Create password"
                  className="h-12 px-4 rounded-xl border-0 text-base"
                  style={{background: 'rgba(254, 250, 224, 0.1)', color: '#fefae0', fontSize: '16px'}}
                  required
                />
              </div>

              <Button
                type="submit"
                disabled={loading}
                className="w-full h-12 rounded-xl font-semibold text-base transition-all duration-200 hover:scale-[1.02] mt-6"
                style={{background: 'linear-gradient(135deg, #dda15e 0%, #bc6c25 100%)', color: '#fefae0', border: 'none'}}
              >
                {loading ? 'Creating account...' : 'Create account'}
              </Button>
            </form>

            <div className="mt-8 text-center">
              <p style={{color: 'rgba(254, 250, 224, 0.7)'}}>
                Already have an account?{' '}
                <Link href="/auth/login" className="font-semibold hover:underline transition-colors" style={{color: '#dda15e'}}>
                  Sign in
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}