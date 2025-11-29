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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Demo signup - redirect to dashboard
    window.location.href = '/dashboard';
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12" style={{background: 'linear-gradient(135deg, #283618 0%, #606c38 100%)'}}>
      <div className="max-w-md w-full mx-4">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Globe className="w-12 h-12" style={{color: '#dda15e'}} />
          </div>
          <h1 className="text-3xl font-bold" style={{color: '#fefae0'}}>Join SRCA</h1>
          <p className="mt-2" style={{color: 'rgba(254, 250, 224, 0.8)'}}>Create your account</p>
        </div>

        <div className="p-8 rounded-2xl" style={{background: 'rgba(254, 250, 224, 0.1)', backdropFilter: 'blur(20px)', border: '1px solid rgba(254, 250, 224, 0.2)'}}>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2" style={{color: '#fefae0'}}>Full Name</label>
              <Input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                placeholder="John Doe"
                className="w-full"
                style={{background: 'rgba(254, 250, 224, 0.1)', border: '1px solid rgba(254, 250, 224, 0.3)', color: '#fefae0'}}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2" style={{color: '#fefae0'}}>Email</label>
              <Input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                placeholder="john@example.com"
                className="w-full"
                style={{background: 'rgba(254, 250, 224, 0.1)', border: '1px solid rgba(254, 250, 224, 0.3)', color: '#fefae0'}}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2" style={{color: '#fefae0'}}>Organization</label>
              <Input
                type="text"
                value={formData.organization}
                onChange={(e) => setFormData({...formData, organization: e.target.value})}
                placeholder="Community Center"
                className="w-full"
                style={{background: 'rgba(254, 250, 224, 0.1)', border: '1px solid rgba(254, 250, 224, 0.3)', color: '#fefae0'}}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2" style={{color: '#fefae0'}}>Role</label>
              <select
                value={formData.role}
                onChange={(e) => setFormData({...formData, role: e.target.value})}
                className="w-full p-3 rounded-lg"
                style={{background: 'rgba(254, 250, 224, 0.1)', border: '1px solid rgba(254, 250, 224, 0.3)', color: '#fefae0'}}
              >
                <option value="community">Community Member</option>
                <option value="ngo">NGO</option>
                <option value="government">Government</option>
                <option value="school">School</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2" style={{color: '#fefae0'}}>Password</label>
              <Input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                placeholder="Create password"
                className="w-full"
                style={{background: 'rgba(254, 250, 224, 0.1)', border: '1px solid rgba(254, 250, 224, 0.3)', color: '#fefae0'}}
              />
            </div>
            <Button
              type="submit"
              className="w-full py-3 mt-6"
              style={{background: 'linear-gradient(to right, #dda15e, #bc6c25)', color: '#fefae0'}}
            >
              Create Account
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p style={{color: 'rgba(254, 250, 224, 0.8)'}}>
              Already have an account?{' '}
              <Link href="/auth/login" className="font-medium hover:underline" style={{color: '#dda15e'}}>
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}