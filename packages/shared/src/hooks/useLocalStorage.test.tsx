import { act, renderHook, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { sessionStorage, storage } from '../storage';
import { useLocalStorage } from './useLocalStorage';

describe('useLocalStorage', () => {
  afterEach(async () => {
    await storage.clear(sessionStorage);
  });

  it('starts with the initial value when nothing is stored', () => {
    const { result } = renderHook(() => useLocalStorage('theme', 'light', sessionStorage));
    expect(result.current[0]).toBe('light');
  });

  it('loads a value that was stored earlier', async () => {
    await storage.set('theme', 'dark', sessionStorage);
    const { result } = renderHook(() => useLocalStorage('theme', 'light', sessionStorage));
    await waitFor(() => expect(result.current[0]).toBe('dark'));
  });

  it('saves and removes values', async () => {
    const { result } = renderHook(() => useLocalStorage('count', 0, sessionStorage));

    await act(async () => {
      await result.current[1](5);
    });
    expect(result.current[0]).toBe(5);
    expect(await storage.get('count', sessionStorage)).toBe(5);

    await act(async () => {
      await result.current[2]();
    });
    expect(result.current[0]).toBe(0);
    expect(await storage.get('count', sessionStorage)).toBeNull();
  });
});
