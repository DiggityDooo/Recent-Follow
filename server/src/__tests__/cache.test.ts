import { describe, it, expect, vi, afterEach } from 'vitest';
import { TtlCache } from '../cache.js';

describe('TtlCache', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('returns undefined for a missing key', () => {
    const cache = new TtlCache<string>(1000);
    expect(cache.get('nope')).toBeUndefined();
  });

  it('stores and retrieves a value before TTL expires', () => {
    const cache = new TtlCache<number>(5000);
    cache.set('a', 42);
    expect(cache.get('a')).toBe(42);
  });

  it('returns undefined after TTL expires', () => {
    const now = 1000;
    vi.spyOn(Date, 'now').mockReturnValue(now);

    const cache = new TtlCache<string>(100);
    cache.set('k', 'v');

    // Still valid at now + 99
    vi.spyOn(Date, 'now').mockReturnValue(now + 99);
    expect(cache.get('k')).toBe('v');

    // Expired at now + 101
    vi.spyOn(Date, 'now').mockReturnValue(now + 101);
    expect(cache.get('k')).toBeUndefined();
  });

  it('overwrites existing key with new TTL', () => {
    const now = 1000;
    vi.spyOn(Date, 'now').mockReturnValue(now);

    const cache = new TtlCache<string>(100);
    cache.set('k', 'first');

    // Advance time, then overwrite
    vi.spyOn(Date, 'now').mockReturnValue(now + 80);
    cache.set('k', 'second');

    // At now + 150: first would be expired, but second still valid
    vi.spyOn(Date, 'now').mockReturnValue(now + 150);
    expect(cache.get('k')).toBe('second');
  });

  it('handles multiple keys independently', () => {
    const cache = new TtlCache<number>(5000);
    cache.set('a', 1);
    cache.set('b', 2);
    cache.set('c', 3);
    expect(cache.get('a')).toBe(1);
    expect(cache.get('b')).toBe(2);
    expect(cache.get('c')).toBe(3);
  });

  it('deletes expired entry from internal store on get', () => {
    const now = 1000;
    vi.spyOn(Date, 'now').mockReturnValue(now);

    const cache = new TtlCache<string>(50);
    cache.set('x', 'val');

    vi.spyOn(Date, 'now').mockReturnValue(now + 51);
    // First access returns undefined and deletes
    expect(cache.get('x')).toBeUndefined();
    // Second access also returns undefined (entry is gone)
    expect(cache.get('x')).toBeUndefined();
  });
});
