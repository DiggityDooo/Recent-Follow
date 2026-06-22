import { describe, it, expect, vi, beforeEach } from 'vitest';
import express from 'express';
import request from 'supertest';
import { lookupRouter } from '../lookup.js';

// Mock the instagram service so tests don't make real HTTP calls
vi.mock('../../services/instagram.js', () => ({
  lookup: vi.fn(),
}));

import { lookup } from '../../services/instagram.js';
const mockLookup = vi.mocked(lookup);

function createApp() {
  const app = express();
  app.use('/api', lookupRouter);
  return app;
}

describe('GET /api/lookup', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns 400 when username is missing', async () => {
    const app = createApp();
    const res = await request(app).get('/api/lookup');
    expect(res.status).toBe(400);
    expect(res.body.error).toMatch(/username/i);
  });

  it('returns 400 when username is empty after trim', async () => {
    const app = createApp();
    const res = await request(app).get('/api/lookup?username=   ');
    expect(res.status).toBe(400);
    expect(res.body.error).toMatch(/username/i);
  });

  it('returns 400 for invalid username characters', async () => {
    const app = createApp();
    const res = await request(app).get('/api/lookup?username=invalid!user');
    expect(res.status).toBe(400);
    expect(res.body.error).toMatch(/valid/i);
  });

  it('returns 400 for username exceeding 30 chars', async () => {
    const app = createApp();
    const longName = 'a'.repeat(31);
    const res = await request(app).get(`/api/lookup?username=${longName}`);
    expect(res.status).toBe(400);
  });

  it('strips leading @ from username', async () => {
    const app = createApp();
    const fakeResult = {
      profile: { id: '1', username: 'testuser', fullName: '', avatarUrl: '', isVerified: false, isPrivate: false, followerCount: 0, followingCount: 0, postCount: 0, bio: '' },
      followers: [],
      following: [],
      source: 'demo' as const,
    };
    mockLookup.mockResolvedValue(fakeResult);

    const res = await request(app).get('/api/lookup?username=@testuser');
    expect(res.status).toBe(200);
    expect(mockLookup).toHaveBeenCalledWith('testuser');
  });

  it('lowercases the username key', async () => {
    const app = createApp();
    const fakeResult = {
      profile: { id: '1', username: 'casecheck', fullName: '', avatarUrl: '', isVerified: false, isPrivate: false, followerCount: 0, followingCount: 0, postCount: 0, bio: '' },
      followers: [],
      following: [],
      source: 'demo' as const,
    };
    mockLookup.mockResolvedValue(fakeResult);

    await request(app).get('/api/lookup?username=CaseCheck');
    expect(mockLookup).toHaveBeenCalledWith('casecheck');
  });

  it('returns lookup result on success', async () => {
    const app = createApp();
    const fakeResult = {
      profile: { id: '1', username: 'alice', fullName: 'Alice', avatarUrl: '', isVerified: false, isPrivate: false, followerCount: 100, followingCount: 50, postCount: 10, bio: 'hi' },
      followers: [],
      following: [],
      source: 'demo' as const,
    };
    mockLookup.mockResolvedValue(fakeResult);

    const res = await request(app).get('/api/lookup?username=alice');
    expect(res.status).toBe(200);
    expect(res.body.profile.username).toBe('alice');
    expect(res.body.source).toBe('demo');
  });

  it('returns cached result with cached flag on second request', async () => {
    const app = createApp();
    const fakeResult = {
      profile: { id: '1', username: 'bob', fullName: 'Bob', avatarUrl: '', isVerified: false, isPrivate: false, followerCount: 100, followingCount: 50, postCount: 10, bio: '' },
      followers: [],
      following: [],
      source: 'demo' as const,
    };
    mockLookup.mockResolvedValue(fakeResult);

    // First request
    await request(app).get('/api/lookup?username=bob');
    expect(mockLookup).toHaveBeenCalledTimes(1);

    // Second request should return cached result
    const res2 = await request(app).get('/api/lookup?username=bob');
    expect(res2.status).toBe(200);
    expect(res2.body.cached).toBe(true);
    // lookup should not be called again
    expect(mockLookup).toHaveBeenCalledTimes(1);
  });

  it('returns 502 when lookup throws', async () => {
    const app = createApp();
    mockLookup.mockRejectedValue(new Error('network fail'));

    const res = await request(app).get('/api/lookup?username=failuser');
    expect(res.status).toBe(502);
    expect(res.body.error).toBeDefined();
  });

  it('accepts valid usernames with dots, underscores, and numbers', async () => {
    const app = createApp();
    const fakeResult = {
      profile: { id: '1', username: 'user.name_123', fullName: '', avatarUrl: '', isVerified: false, isPrivate: false, followerCount: 0, followingCount: 0, postCount: 0, bio: '' },
      followers: [],
      following: [],
      source: 'demo' as const,
    };
    mockLookup.mockResolvedValue(fakeResult);

    const res = await request(app).get('/api/lookup?username=user.name_123');
    expect(res.status).toBe(200);
  });
});
