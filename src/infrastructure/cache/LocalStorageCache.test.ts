import { beforeEach, describe, expect, it, vi } from 'vitest';

import { ONE_DAY_MS } from './Cache';
import { LocalStorageCache } from './LocalStorageCache';

describe('LocalStorageCache', () => {
  let now: number;
  let cache: LocalStorageCache;

  beforeEach(() => {
    now = 1_000_000;
    cache = new LocalStorageCache({ ttlMs: ONE_DAY_MS, now: () => now });
  });

  it('returns a stored value within its time-to-live', () => {
    cache.set('key', { a: 1 });
    now += ONE_DAY_MS;
    expect(cache.get('key')).toEqual({ a: 1 });
  });

  it('expires values older than the time-to-live and removes them', () => {
    cache.set('key', 'value');
    now += ONE_DAY_MS + 1;
    expect(cache.get('key')).toBeUndefined();
    expect(localStorage.length).toBe(0);
  });

  it('namespaces keys so other apps on the origin are not affected', () => {
    cache.set('key', 'value');
    expect(localStorage.getItem('podcaster:v1:key')).not.toBeNull();
  });

  it('treats unreadable entries as a miss', () => {
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    localStorage.setItem('podcaster:v1:key', '{not json');
    expect(cache.get('key')).toBeUndefined();
    expect(localStorage.getItem('podcaster:v1:key')).toBeNull();
  });

  it('does not throw when storage is full', () => {
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Quota exceeded', 'QuotaExceededError');
    });
    expect(() => {
      cache.set('key', 'value');
    }).not.toThrow();
  });
});
