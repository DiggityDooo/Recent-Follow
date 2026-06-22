import { describe, it, expect, vi, afterEach } from 'vitest';
import { lookupUser } from '../api';

describe('lookupUser', () => {
  const originalFetch = globalThis.fetch;

  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  it('calls the correct API endpoint with encoded username', async () => {
    const mockData = {
      profile: { id: '1', username: 'test', fullName: '', avatarUrl: '', isVerified: false, isPrivate: false, followerCount: 0, followingCount: 0, postCount: 0, bio: '' },
      followers: [],
      following: [],
      source: 'demo',
    };

    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockData),
    });

    const result = await lookupUser('test');
    expect(globalThis.fetch).toHaveBeenCalledWith('/api/lookup?username=test');
    expect(result).toEqual(mockData);
  });

  it('encodes special characters in username', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ profile: {}, followers: [], following: [], source: 'demo' }),
    });

    await lookupUser('user.name');
    expect(globalThis.fetch).toHaveBeenCalledWith('/api/lookup?username=user.name');
  });

  it('throws an error with server message on non-ok response', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: false,
      json: () => Promise.resolve({ error: 'Username not found' }),
    });

    await expect(lookupUser('bad')).rejects.toThrow('Username not found');
  });

  it('throws a default error when server provides no error message', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: false,
      json: () => Promise.resolve({}),
    });

    await expect(lookupUser('bad')).rejects.toThrow('Something went wrong');
  });

  it('returns the parsed JSON as LookupResult', async () => {
    const mockData = {
      profile: { id: '42', username: 'alice', fullName: 'Alice', avatarUrl: '', isVerified: true, isPrivate: false, followerCount: 100, followingCount: 50, postCount: 10, bio: 'hello' },
      followers: [{ id: '1', username: 'f1', fullName: '', avatarUrl: '', isVerified: false, followedAt: '2m' }],
      following: [],
      source: 'live',
    };

    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockData),
    });

    const result = await lookupUser('alice');
    expect(result.profile.username).toBe('alice');
    expect(result.followers).toHaveLength(1);
    expect(result.source).toBe('live');
  });
});
