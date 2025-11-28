'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { authService } from '@/lib/auth';

export function DashboardRouter() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const redirectToDashboard = () => {
      const authState = authService.getAuthState();

      if (!authState.isAuthenticated) {
        router.push('/auth/login');
        return;
      }

      // Redirect based on user role
      switch (authState.user?.role) {
        case 'admin':
          router.push('/dashboard/admin');
          break;
        case 'government':
          router.push('/dashboard/government');
          break;
        case 'ngo':
          router.push('/dashboard/ngo');
          break;
        case 'school':
          router.push('/dashboard/school');
          break;
        case 'community':
          router.push('/dashboard/community');
          break;
        default:
          router.push('/dashboard');
      }

      setIsLoading(false);
    };

    authService.initializeAuth();
    redirectToDashboard();
  }, [router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return null;
}
