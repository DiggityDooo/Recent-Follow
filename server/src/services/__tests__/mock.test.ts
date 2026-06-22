import { describe, it, expect } from 'vitest';
import { generateMock } from '../mock.js';

describe('generateMock', () => {
  it('returns a complete LookupResult shape', () => {
    const result = generateMock('testuser');
    expect(result).toHaveProperty('profile');
    expect(result).toHaveProperty('followers');
    expect(result).toHaveProperty('following');
    expect(result.source).toBe('demo');
  });

  it('profile contains all required fields', () => {
    const { profile } = generateMock('alice');
    expect(profile.username).toBe('alice');
    expect(typeof profile.id).toBe('string');
    expect(typeof profile.fullName).toBe('string');
    expect(typeof profile.avatarUrl).toBe('string');
    expect(typeof profile.isVerified).toBe('boolean');
    expect(typeof profile.isPrivate).toBe('boolean');
    expect(typeof profile.followerCount).toBe('number');
    expect(typeof profile.followingCount).toBe('number');
    expect(typeof profile.postCount).toBe('number');
    expect(typeof profile.bio).toBe('string');
  });

  it('generates 12 followers and 12 following', () => {
    const result = generateMock('bob');
    expect(result.followers).toHaveLength(12);
    expect(result.following).toHaveLength(12);
  });

  it('each account has the expected shape', () => {
    const { followers } = generateMock('carol');
    for (const f of followers) {
      expect(typeof f.id).toBe('string');
      expect(typeof f.username).toBe('string');
      expect(typeof f.fullName).toBe('string');
      expect(typeof f.avatarUrl).toBe('string');
      expect(typeof f.isVerified).toBe('boolean');
      expect(typeof f.followedAt).toBe('string');
    }
  });

  it('is deterministic — same username yields identical results', () => {
    const a = generateMock('deterministic');
    const b = generateMock('deterministic');
    expect(a).toEqual(b);
  });

  it('is case-insensitive for seeding — same seed produces same lists', () => {
    const upper = generateMock('TestUser');
    const lower = generateMock('testuser');
    // The hash seed is case-insensitive, so generated lists match
    expect(upper.followers).toEqual(lower.followers);
    expect(upper.following).toEqual(lower.following);
    // But the profile.username preserves original casing
    expect(upper.profile.username).toBe('TestUser');
    expect(lower.profile.username).toBe('testuser');
  });

  it('different usernames produce different data', () => {
    const a = generateMock('alpha');
    const b = generateMock('bravo');
    expect(a.profile.id).not.toBe(b.profile.id);
  });

  it('uses existingProfile fields when provided', () => {
    const existing = {
      id: 'existing-id',
      fullName: 'Existing User',
      avatarUrl: 'https://example.com/pic.jpg',
      isVerified: true,
      isPrivate: true,
      followerCount: 999,
      followingCount: 111,
      postCount: 50,
      bio: 'custom bio',
    };
    const { profile } = generateMock('someone', existing);
    expect(profile.id).toBe('existing-id');
    expect(profile.fullName).toBe('Existing User');
    expect(profile.avatarUrl).toBe('https://example.com/pic.jpg');
    expect(profile.isVerified).toBe(true);
    expect(profile.isPrivate).toBe(true);
    expect(profile.followerCount).toBe(999);
    expect(profile.followingCount).toBe(111);
    expect(profile.postCount).toBe(50);
    expect(profile.bio).toBe('custom bio');
  });

  it('generates reasonable follower/following counts when no existing profile', () => {
    const { profile } = generateMock('newuser');
    expect(profile.followerCount).toBeGreaterThanOrEqual(800);
    expect(profile.followerCount).toBeLessThan(240_800);
    expect(profile.followingCount).toBeGreaterThanOrEqual(120);
    expect(profile.followingCount).toBeLessThan(1920);
  });

  it('avatar URLs use dicebear API', () => {
    const { profile, followers } = generateMock('avatartest');
    expect(profile.avatarUrl).toContain('api.dicebear.com');
    for (const f of followers) {
      expect(f.avatarUrl).toContain('api.dicebear.com');
    }
  });

  it('followedAt values come from the expected time strings', () => {
    const validTimes = ['just now', '2m', '11m', '38m', '1h', '2h', '5h', '9h', '14h', '1d', '2d', '4d', '6d', '1w', '2w'];
    const { followers } = generateMock('timings');
    for (const f of followers) {
      expect(validTimes).toContain(f.followedAt);
    }
  });
});
