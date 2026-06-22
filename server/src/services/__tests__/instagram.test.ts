import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { lookup } from '../instagram.js';

// We need to mock `fetch` and `generateMock`
vi.mock('../mock.js', () => ({
  generateMock: vi.fn(),
}));

import { generateMock } from '../mock.js';
const mockGenerateMock = vi.mocked(generateMock);

const demoResult = {
  profile: {
    id: 'mock-id',
    username: 'testuser',
    fullName: 'Test User',
    avatarUrl: 'https://example.com/pic.jpg',
    isVerified: false,
    isPrivate: false,
    followerCount: 1000,
    followingCount: 500,
    postCount: 100,
    bio: 'test bio',
  },
  followers: [],
  following: [],
  source: 'demo' as const,
};

describe('lookup', () => {
  const originalFetch = globalThis.fetch;
  const originalEnv = process.env.IG_SESSIONID;

  beforeEach(() => {
    vi.clearAllMocks();
    delete process.env.IG_SESSIONID;
    mockGenerateMock.mockReturnValue(demoResult);
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
    if (originalEnv !== undefined) {
      process.env.IG_SESSIONID = originalEnv;
    } else {
      delete process.env.IG_SESSIONID;
    }
  });

  it('returns demo fallback when profile fetch fails (non-ok response)', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 404,
    });

    const result = await lookup('nouser');
    expect(mockGenerateMock).toHaveBeenCalledWith('nouser');
    expect(result).toEqual(demoResult);
  });

  it('returns demo fallback when profile fetch throws (network error)', async () => {
    globalThis.fetch = vi.fn().mockRejectedValue(new Error('network error'));

    const result = await lookup('netfail');
    expect(mockGenerateMock).toHaveBeenCalledWith('netfail');
    expect(result).toEqual(demoResult);
  });

  it('returns demo fallback when profile response has no user data', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ data: { user: null } }),
    });

    const result = await lookup('nulluser');
    expect(mockGenerateMock).toHaveBeenCalledWith('nulluser');
  });

  it('returns private result for private accounts', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({
        data: {
          user: {
            id: '12345',
            username: 'privateuser',
            full_name: 'Private User',
            profile_pic_url_hd: 'https://pic.com/hd.jpg',
            is_verified: false,
            is_private: true,
            edge_followed_by: { count: 500 },
            edge_follow: { count: 200 },
            edge_owner_to_timeline_media: { count: 30 },
            biography: 'private bio',
          },
        },
      }),
    });

    const result = await lookup('privateuser');
    expect(result.private).toBe(true);
    expect(result.source).toBe('live');
    expect(result.followers).toEqual([]);
    expect(result.following).toEqual([]);
    expect(result.profile.isPrivate).toBe(true);
  });

  it('returns demo lists when no IG_SESSIONID and profile is public', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({
        data: {
          user: {
            id: '12345',
            username: 'publicuser',
            full_name: 'Public User',
            profile_pic_url_hd: 'https://pic.com/hd.jpg',
            is_verified: true,
            is_private: false,
            edge_followed_by: { count: 10000 },
            edge_follow: { count: 500 },
            edge_owner_to_timeline_media: { count: 200 },
            biography: 'public bio',
          },
        },
      }),
    });

    const result = await lookup('publicuser');
    // Without IG_SESSIONID, fetchRelationships returns null, so we get demo lists
    expect(result.source).toBe('demo');
    expect(result.profile.username).toBe('publicuser');
    expect(result.profile.isVerified).toBe(true);
    expect(mockGenerateMock).toHaveBeenCalledWith('publicuser', expect.objectContaining({
      username: 'publicuser',
    }));
  });

  it('returns live lists when IG_SESSIONID is set and API returns data', async () => {
    process.env.IG_SESSIONID = 'test-session-id';

    const profileResponse = {
      ok: true,
      json: () => Promise.resolve({
        data: {
          user: {
            id: '12345',
            username: 'liveuser',
            full_name: 'Live User',
            profile_pic_url_hd: 'https://pic.com/hd.jpg',
            is_verified: false,
            is_private: false,
            edge_followed_by: { count: 1000 },
            edge_follow: { count: 300 },
            edge_owner_to_timeline_media: { count: 50 },
            biography: 'live bio',
          },
        },
      }),
    };

    const followersResponse = {
      ok: true,
      json: () => Promise.resolve({
        users: [
          { pk: 1, username: 'follower1', full_name: 'F1', profile_pic_url: 'pic1', is_verified: false },
          { pk: 2, username: 'follower2', full_name: 'F2', profile_pic_url: 'pic2', is_verified: true },
        ],
      }),
    };

    const followingResponse = {
      ok: true,
      json: () => Promise.resolve({
        users: [
          { pk: 3, username: 'following1', full_name: 'Fg1', profile_pic_url: 'pic3', is_verified: false },
        ],
      }),
    };

    let callCount = 0;
    globalThis.fetch = vi.fn().mockImplementation((url: string) => {
      if (url.includes('web_profile_info')) return Promise.resolve(profileResponse);
      if (url.includes('followers')) return Promise.resolve(followersResponse);
      if (url.includes('following')) return Promise.resolve(followingResponse);
      return Promise.resolve({ ok: false });
    });

    const result = await lookup('liveuser');
    expect(result.source).toBe('live');
    expect(result.followers).toHaveLength(2);
    expect(result.following).toHaveLength(1);
    expect(result.followers[0].username).toBe('follower1');
    expect(result.following[0].username).toBe('following1');
    expect(result.private).toBeUndefined();
  });

  it('parses profile fields correctly from Instagram API shape', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({
        data: {
          user: {
            id: '99',
            username: 'fieldtest',
            full_name: 'Field Test',
            profile_pic_url_hd: 'https://hd.pic',
            profile_pic_url: 'https://normal.pic',
            is_verified: true,
            is_private: true,
            edge_followed_by: { count: 42 },
            edge_follow: { count: 7 },
            edge_owner_to_timeline_media: { count: 3 },
            biography: 'test bio 123',
          },
        },
      }),
    });

    const result = await lookup('fieldtest');
    const p = result.profile;
    expect(p.id).toBe('99');
    expect(p.username).toBe('fieldtest');
    expect(p.fullName).toBe('Field Test');
    expect(p.avatarUrl).toBe('https://hd.pic');
    expect(p.isVerified).toBe(true);
    expect(p.isPrivate).toBe(true);
    expect(p.followerCount).toBe(42);
    expect(p.followingCount).toBe(7);
    expect(p.postCount).toBe(3);
    expect(p.bio).toBe('test bio 123');
  });

  it('falls back to profile_pic_url when HD is missing', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({
        data: {
          user: {
            id: '100',
            username: 'nohd',
            profile_pic_url: 'https://normal.pic',
            is_verified: false,
            is_private: true,
            edge_followed_by: { count: 0 },
            edge_follow: { count: 0 },
            edge_owner_to_timeline_media: { count: 0 },
          },
        },
      }),
    });

    const result = await lookup('nohd');
    expect(result.profile.avatarUrl).toBe('https://normal.pic');
  });
});
