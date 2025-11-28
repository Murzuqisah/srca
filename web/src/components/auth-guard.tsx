'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { authService } from '@/lib/auth';

interface AuthGuardProps {
  children: React.ReactNode;
  requireAuth?: boolean;
  requiredRole?: string;
  redirectTo?: string;
}

export function AuthGuard({
  children,
  requireAuth = true,
  requiredRole,
  redirectTo = '/auth/login',
}: AuthGuardProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      authService.initializeAuth();
      const authState = authService.getAuthState();

      if (requireAuth && !authState.isAuthenticated) {
        router.push(redirectTo);
        return;
      }

      if (requiredRole && !authService.hasRole(requiredRole)) {
        router.push('/dashboard');
        return;
      }

      // Try to refresh user data if authenticated
      if (authState.isAuthenticated) {
        try {
          await authService.getCurrentUser();
        } catch (error) {
          authService.clearAuth();
          router.push(redirectTo);
          return;
        }
      }

      setIsAuthorized(true);
      setIsLoading(false);
    };

    checkAuth();
  }, [requireAuth, requiredRole, redirectTo, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!isAuthorized) {
    return null;
  }

  return <>{children}</>;
}
