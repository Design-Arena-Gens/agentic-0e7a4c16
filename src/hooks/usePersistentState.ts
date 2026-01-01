'use client';

import { useEffect, useRef, useState } from 'react';

export function usePersistentState<T>(key: string, defaultValue: T) {
  const isMounted = typeof window !== 'undefined';
  const [state, setState] = useState<T>(() => {
    if (!isMounted) return defaultValue;
    const raw = window.localStorage.getItem(key);
    if (!raw) return defaultValue;
    try {
      return JSON.parse(raw) as T;
    } catch (error) {
      console.warn(`Failed to parse persisted state for ${key}`, error);
      return defaultValue;
    }
  });
  const initialized = useRef(false);

  useEffect(() => {
    if (!initialized.current && isMounted) {
      const raw = window.localStorage.getItem(key);
      if (raw) {
        try {
          setState(JSON.parse(raw));
        } catch (error) {
          console.warn(`Failed to parse persisted state for ${key}`, error);
        }
      }
      initialized.current = true;
    }
  }, [isMounted, key]);

  useEffect(() => {
    if (!initialized.current) return;
    if (!isMounted) return;
    try {
      window.localStorage.setItem(key, JSON.stringify(state));
    } catch (error) {
      console.warn(`Failed to persist state for ${key}`, error);
    }
  }, [key, state, isMounted]);

  return [state, setState] as const;
}
