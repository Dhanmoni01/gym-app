import { useEffect, useState } from 'react';

/**
 * Debounces a value — only returns the latest value after the delay has elapsed.
 * @param value The value to debounce.
 * @param delay Delay in milliseconds (default 300ms).
 */
export function useDebounce<T>(value: T, delay = 300): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
