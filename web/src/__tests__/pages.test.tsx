/**
 * Page Component Tests
 * Tests all page components render correctly
 */

import { render, screen } from '@testing-library/react';
import LandingPage from '@/app/page';

// Mock Next.js router
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: jest.fn(),
    replace: jest.fn(),
    prefetch: jest.fn(),
  }),
}));

// Mock Lucide React icons
jest.mock('lucide-react', () => ({
  ChevronRight: () => <div data-testid="chevron-right" />,
  MapPin: () => <div data-testid="map-pin" />,
  TrendingUp: () => <div data-testid="trending-up" />,
  AlertCircle: () => <div data-testid="alert-circle" />,
  Users: () => <div data-testid="users" />,
  Zap: () => <div data-testid="zap" />,
}));

describe('Page Components', () => {
  describe('Landing Page', () => {
    test('renders landing page with main sections', () => {
      render(<LandingPage />);

      // Check main heading
      expect(
        screen.getByText("Map Africa's Connectivity Future")
      ).toBeInTheDocument();

      // Check navigation
      expect(screen.getByText('SRCA')).toBeInTheDocument();
      expect(screen.getByText('Features')).toBeInTheDocument();
      expect(screen.getByText('Benefits')).toBeInTheDocument();

      // Check CTA buttons
      expect(screen.getByText('Get Started')).toBeInTheDocument();
      expect(screen.getByText('Learn More')).toBeInTheDocument();

      // Check features section
      expect(
        screen.getByText('Real-Time Location Mapping')
      ).toBeInTheDocument();
      expect(screen.getByText('AI-Powered Analytics')).toBeInTheDocument();
      expect(screen.getByText('Smart Alerting')).toBeInTheDocument();
    });

    test('has proper navigation links', () => {
      render(<LandingPage />);

      const loginLink = screen.getByRole('link', { name: /login/i });
      const signupLinks = screen.getAllByRole('link', { name: /get started/i });

      expect(loginLink).toHaveAttribute('href', '/login');
      expect(signupLinks[0]).toHaveAttribute('href', '/signup');
    });
  });
});
