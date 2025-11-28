/**
 * API Integration Tests
 * Tests all frontend-backend connections
 */

import { apiClient } from '@/lib/api-client';

// Mock fetch for testing
global.fetch = jest.fn();

describe('API Integration Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Authentication Endpoints', () => {
    test('POST /auth/login - should authenticate user', async () => {
      const mockResponse = {
        access_token: 'test-token',
        token_type: 'bearer',
      };

      (fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      });

      const result = await apiClient.post('/auth/login', {
        email: 'test@example.com',
        password: 'password',
      });

      expect(fetch).toHaveBeenCalledWith(
        'http://localhost:8000/auth/login',
        expect.objectContaining({
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: 'test@example.com',
            password: 'password',
          }),
        })
      );
      expect(result).toEqual(mockResponse);
    });
  });

  describe('Analytics Endpoints', () => {
    test('GET /analytics/dashboard - should fetch dashboard stats', async () => {
      const mockStats = {
        total_locations: 10,
        total_data_points: 150,
        active_alerts: 3,
        avg_signal_strength: -75,
      };

      (fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockStats,
      });

      const result = await apiClient.get('/analytics/dashboard', 'test-token');
      expect(result).toEqual(mockStats);
    });
  });

  describe('Map Endpoints', () => {
    test('GET /map/towers - should fetch cell tower data', async () => {
      const mockTowers = {
        towers: [
          {
            id: '1',
            name: 'Nairobi Central',
            latitude: -1.2921,
            longitude: 36.8219,
            provider: 'Safaricom',
          },
        ],
      };

      (fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockTowers,
      });

      const result = await apiClient.get('/map/towers');
      expect(result).toEqual(mockTowers);
    });
  });
});
