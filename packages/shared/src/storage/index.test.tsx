import { afterEach, describe, expect, it, vi } from 'vitest';

import { cache, sessionStorage, storage } from './index';

describe('storage', () => {
  afterEach(async () => {
    await storage.clear(sessionStorage);
    await cache.clear();
    vi.useRealTimers();
  });

  it('saves, reads and removes a value', async () => {
    await storage.set('greeting', { text: 'hello' }, sessionStorage);
    expect(await storage.get('greeting', sessionStorage)).toEqual({ text: 'hello' });

    await storage.remove('greeting', sessionStorage);
    expect(await storage.get('greeting', sessionStorage)).toBeNull();
  });

  it('lists keys and clears the store', async () => {
    await storage.set('a', 1, sessionStorage);
    await storage.set('b', 2, sessionStorage);
    expect((await storage.keys(sessionStorage)).sort()).toEqual(['a', 'b']);

    await storage.clear(sessionStorage);
    expect(await storage.keys(sessionStorage)).toEqual([]);
  });
});

describe('cache', () => {
  afterEach(async () => {
    await cache.clear();
    vi.useRealTimers();
  });

  it('returns cached data before it expires', async () => {
    await cache.set('courses', ['web', 'design'], 60_000);
    expect(await cache.get('courses')).toEqual(['web', 'design']);
  });

  it('drops data once it has expired', async () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date('2026-01-01T00:00:00Z'));
    await cache.set('news', 'old', 1_000);

    vi.setSystemTime(new Date('2026-01-01T00:00:05Z'));
    expect(await cache.get('news')).toBeNull();
  });

  it('lets the caller set a max age when reading', async () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date('2026-01-01T00:00:00Z'));
    await cache.set('stats', 42);

    vi.setSystemTime(new Date('2026-01-01T00:00:10Z'));
    expect(await cache.get('stats', 60_000)).toBe(42);
    expect(await cache.get('stats', 5_000)).toBeNull();
  });
});
