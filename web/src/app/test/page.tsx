'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { apiClient } from '@/lib/api-client';
import { CheckCircle, XCircle, AlertCircle, Loader2 } from 'lucide-react';

interface TestResult {
  name: string;
  status: 'pending' | 'success' | 'error';
  message: string;
  endpoint?: string;
}

export default function TestPage() {
  const [tests, setTests] = useState<TestResult[]>([
    {
      name: 'Backend Health Check',
      status: 'pending',
      message: '',
      endpoint: '/docs',
    },
    {
      name: 'Map Towers API',
      status: 'pending',
      message: '',
      endpoint: '/map/towers',
    },
    {
      name: 'Analytics Dashboard API',
      status: 'pending',
      message: '',
      endpoint: '/analytics/dashboard',
    },
    {
      name: 'Auth Login API',
      status: 'pending',
      message: '',
      endpoint: '/auth/login',
    },
  ]);
  const [running, setRunning] = useState(false);

  const runTests = async () => {
    setRunning(true);
    const updatedTests = [...tests];

    // Test 1: Backend Health Check
    try {
      const response = await fetch('http://localhost:8000/docs');
      updatedTests[0] = {
        ...updatedTests[0],
        status: response.ok ? 'success' : 'error',
        message: response.ok ? 'Backend is running' : `HTTP ${response.status}`,
      };
    } catch (error) {
      updatedTests[0] = {
        ...updatedTests[0],
        status: 'error',
        message: 'Backend not accessible. Start with: cd api && python main.py',
      };
    }
    setTests([...updatedTests]);

    // Test 2: Map Towers API
    try {
      const result = await apiClient.get<{ towers: unknown[] }>('/map/towers');
      updatedTests[1] = {
        ...updatedTests[1],
        status: 'success',
        message: `Found ${result.towers?.length || 0} towers`,
      };
    } catch (error) {
      updatedTests[1] = {
        ...updatedTests[1],
        status: 'error',
        message: error instanceof Error ? error.message : 'API call failed',
      };
    }
    setTests([...updatedTests]);

    // Test 3: Analytics Dashboard API
    try {
      await apiClient.get('/analytics/dashboard');
      updatedTests[2] = {
        ...updatedTests[2],
        status: 'success',
        message: 'Analytics endpoint accessible',
      };
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : 'Unknown error';
      updatedTests[2] = {
        ...updatedTests[2],
        status: errorMsg.includes('401') ? 'success' : 'error',
        message: errorMsg.includes('401')
          ? 'Endpoint exists (requires auth)'
          : errorMsg,
      };
    }
    setTests([...updatedTests]);

    // Test 4: Auth Login API
    try {
      await apiClient.post('/auth/login', {
        email: 'test@example.com',
        password: 'wrongpassword',
      });
      updatedTests[3] = {
        ...updatedTests[3],
        status: 'success',
        message: 'Login endpoint accessible',
      };
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : 'Unknown error';
      updatedTests[3] = {
        ...updatedTests[3],
        status:
          errorMsg.includes('Invalid') || errorMsg.includes('401')
            ? 'success'
            : 'error',
        message:
          errorMsg.includes('Invalid') || errorMsg.includes('401')
            ? 'Endpoint working'
            : errorMsg,
      };
    }
    setTests([...updatedTests]);

    setRunning(false);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'error':
        return <XCircle className="w-5 h-5 text-red-500" />;
      default:
        return <AlertCircle className="w-5 h-5 text-gray-400" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'success':
        return <Badge className="bg-green-100 text-green-800">PASS</Badge>;
      case 'error':
        return <Badge className="bg-red-100 text-red-800">FAIL</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800">PENDING</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">SRCA API Tests</h1>

        <Button onClick={runTests} disabled={running} className="mb-6">
          {running ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Running Tests...
            </>
          ) : (
            'Run Tests'
          )}
        </Button>

        <div className="space-y-4">
          {tests.map((test, index) => (
            <Card key={index} className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {getStatusIcon(test.status)}
                  <div>
                    <h3 className="font-semibold">{test.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {test.endpoint}
                    </p>
                  </div>
                </div>
                {getStatusBadge(test.status)}
              </div>
              {test.message && (
                <p className="mt-3 text-sm text-muted-foreground">
                  {test.message}
                </p>
              )}
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
