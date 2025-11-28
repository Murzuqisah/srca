'use client';

import { useEffect, useRef, useState } from 'react';

export function usePerformanceMonitor(componentName: string) {
  const renderStart = useRef<number>(0);

  useEffect(() => {
    renderStart.current = performance.now();

    return () => {
      const renderTime = performance.now() - renderStart.current;
      if (renderTime > 100) {
        // Log slow renders
        console.warn(
          `Slow render detected in ${componentName}: ${renderTime.toFixed(2)}ms`
        );
      }
    };
  });

  const measureAsync = async <T>(
    operation: () => Promise<T>,
    operationName: string
  ): Promise<T> => {
    const start = performance.now();
    try {
      const result = await operation();
      const duration = performance.now() - start;
      if (duration > 1000) {
        // Log slow operations
        console.warn(
          `Slow operation in ${componentName}.${operationName}: ${duration.toFixed(2)}ms`
        );
      }
      return result;
    } catch (error) {
      const duration = performance.now() - start;
      console.error(
        `Failed operation in ${componentName}.${operationName} after ${duration.toFixed(2)}ms:`,
        error
      );
      throw error;
    }
  };

  return { measureAsync };
}

export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}
