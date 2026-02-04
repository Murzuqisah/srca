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

jest.mock('next/link', () => {
  return ({ href, children, ...props }) => (
    <a href={href} {...props}>
      {children}
    </a>
  );
});

jest.mock('next/dynamic', () => {
  return () => {
    const DynamicComponent = () => null;
    return DynamicComponent;
  };
});

jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }) => {
      const {
        whileInView,
        whileHover,
        initial,
        animate,
        transition,
        viewport,
        variants,
        ...rest
      } = props;
      return <div {...rest}>{children}</div>;
    },
  },
}));

// Mock Lucide React icons (return a harmless component for any icon)
jest.mock('lucide-react', () => {
  return new Proxy(
    {},
    {
      get: () => () => <div data-testid="icon" />,
    }
  );
});

describe('Page Components', () => {
  describe('Landing Page', () => {
    test('renders landing page with main sections', () => {
      render(<LandingPage />);

      // Check main heading
      expect(
        screen.getByText(/Decisions you can trust/i)
      ).toBeInTheDocument();

      // Check navigation
      expect(screen.getAllByText('SRCA').length).toBeGreaterThan(0);
      expect(screen.getAllByText('Features').length).toBeGreaterThan(0);
      expect(screen.getAllByText('Pricing').length).toBeGreaterThan(0);
      expect(screen.getAllByText('Impact').length).toBeGreaterThan(0);

      // Check CTA buttons
      expect(screen.getByText('Learn More')).toBeInTheDocument();
      expect(screen.getAllByText('Get Started').length).toBeGreaterThan(0);

      // Check features section
      expect(
        screen.getByText(/Every signal, mapped\./i)
      ).toBeInTheDocument();
      expect(screen.getByText('Explore the platform')).toBeInTheDocument();
    });

    test('has proper navigation links', () => {
      render(<LandingPage />);

      const featureLinks = screen.getAllByRole('link', { name: /features/i });
      expect(
        featureLinks.some((link) => link.getAttribute('href') === '#features')
      ).toBe(true);

      const pricingLinks = screen.getAllByRole('link', { name: /pricing/i });
      expect(
        pricingLinks.some((link) => link.getAttribute('href') === '#pricing')
      ).toBe(true);

      const loginLinks = screen.getAllByRole('link', { name: /login/i });
      expect(
        loginLinks.some((link) => link.getAttribute('href') === '/auth/login')
      ).toBe(true);

      const signupLinks = screen.getAllByRole('link', {
        name: /get started/i,
      });
      expect(
        signupLinks.some(
          (link) => link.getAttribute('href') === '/auth/signup'
        )
      ).toBe(true);
    });
  });
});
