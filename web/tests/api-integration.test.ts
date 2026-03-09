/**
 * API Integration Tests
 * Tests all frontend-backend connections
 */

import { apiClient } from '../lib/api-client';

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
    test('GET /map/locations - should fetch location data', async () => {
      const mockLocations = [
        {
          id: '1',
          name: 'Nairobi Central',
          latitude: -1.2921,
          longitude: 36.8219,
          quality_score: 7.5,
          provider: 'Safaricom',
          reports_count: 12,
          last_updated: '2024-01-15T10:30:00Z',
        },
      ];

      (fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockLocations,
      });

      const result = await apiClient.get('/map/locations');
      expect(result).toEqual(mockLocations);
    });
  });
});
