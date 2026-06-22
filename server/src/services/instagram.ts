import type { Account, LookupResult, Profile } from '../types.js';
import { generateMock } from './mock.js';

const IG_APP_ID = '936619743392459';
const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';

class InstagramApiError extends Error {
  constructor(
    message: string,
    public readonly statusCode?: number,
    public readonly retryable: boolean = false,
  ) {
    super(message);
    this.name = 'InstagramApiError';
  }
}

function classifyHttpStatus(status: number, context: string): InstagramApiError {
  switch (status) {
    case 401:
    case 403:
      return new InstagramApiError(
        `Authentication failed for ${context} (HTTP ${status}). Check IG_SESSIONID.`,
        status,
      );
    case 404:
      return new InstagramApiError(`Not found: ${context} (HTTP 404)`, status);
    case 429:
      return new InstagramApiError(
        `Rate-limited by Instagram during ${context}. Try again later.`,
        status,
        true,
      );
    default:
      return new InstagramApiError(
        `Instagram API error during ${context} (HTTP ${status})`,
        status,
        status >= 500,
      );
  }
}

/**
 * Fetch public profile metadata from Instagram's web endpoint.
 * This works without auth but returns NO follower/following lists — only counts and flags.
 */
async function fetchPublicProfile(username: string): Promise<Profile | null> {
  const url = `https://i.instagram.com/api/v1/users/web_profile_info/?username=${encodeURIComponent(
    username,
  )}`;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 6000);
  try {
    const res = await fetch(url, {
      headers: {
        'x-ig-app-id': IG_APP_ID,
        'User-Agent': UA,
        Accept: '*/*',
      },
      signal: controller.signal,
    });
    if (!res.ok) {
      if (res.status === 404) return null;
      throw classifyHttpStatus(res.status, `profile lookup for "${username}"`);
    }
    const data: any = await res.json();
    const u = data?.data?.user;
    if (!u) return null;
    return {
      id: u.id,
      username: u.username,
      fullName: u.full_name ?? '',
      avatarUrl: u.profile_pic_url_hd ?? u.profile_pic_url ?? '',
      isVerified: Boolean(u.is_verified),
      isPrivate: Boolean(u.is_private),
      followerCount: u.edge_followed_by?.count ?? 0,
      followingCount: u.edge_follow?.count ?? 0,
      postCount: u.edge_owner_to_timeline_media?.count ?? 0,
      bio: u.biography ?? '',
    };
  } catch (err) {
    if (err instanceof InstagramApiError) throw err;
    if (err instanceof DOMException && err.name === 'AbortError') {
      console.warn(`[instagram] Profile fetch for "${username}" timed out`);
      return null;
    }
    console.error(`[instagram] Profile fetch for "${username}" failed:`, err);
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

/**
 * Fetch recent followers/following LISTS. These endpoints require an authenticated
 * session, supplied via the IG_SESSIONID env var. Without it, returns null and the
 * caller falls back to generated demo data. Note: scraping these lists violates
 * Instagram's Terms of Service — provide your own session at your own risk.
 */
async function fetchRelationships(
  userId: string,
  kind: 'followers' | 'following',
): Promise<Account[] | null> {
  const sessionId = process.env.IG_SESSIONID;
  if (!sessionId) return null;
  const url = `https://i.instagram.com/api/v1/friendships/${userId}/${kind}/?count=12`;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 6000);
  try {
    const res = await fetch(url, {
      headers: {
        'x-ig-app-id': IG_APP_ID,
        'User-Agent': UA,
        Cookie: `sessionid=${sessionId}`,
      },
      signal: controller.signal,
    });
    if (!res.ok) {
      const err = classifyHttpStatus(res.status, `${kind} list for user ${userId}`);
      console.warn(`[instagram] ${err.message}`);
      return null;
    }
    const data: any = await res.json();
    const users: any[] = data?.users ?? [];
    if (!users.length) return null;
    return users.slice(0, 12).map((u, i): Account => ({
      id: String(u.pk ?? i),
      username: u.username,
      fullName: u.full_name ?? '',
      avatarUrl: u.profile_pic_url ?? '',
      isVerified: Boolean(u.is_verified),
      followedAt: '',
    }));
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      console.warn(`[instagram] ${kind} fetch for user ${userId} timed out`);
    } else {
      console.error(`[instagram] ${kind} fetch for user ${userId} failed:`, err);
    }
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

export async function lookup(username: string): Promise<LookupResult> {
  let profile: Profile | null;
  try {
    profile = await fetchPublicProfile(username);
  } catch (err) {
    if (err instanceof InstagramApiError && err.statusCode === 429) {
      throw err;
    }
    console.error(`[instagram] lookup for "${username}" falling back to demo:`, err);
    return generateMock(username);
  }

  if (!profile) {
    return generateMock(username);
  }

  // Private accounts expose no list data.
  if (profile.isPrivate) {
    return {
      profile,
      followers: [],
      following: [],
      source: 'live',
      private: true,
    };
  }

  const [followers, following] = await Promise.all([
    fetchRelationships(profile.id, 'followers'),
    fetchRelationships(profile.id, 'following'),
  ]);

  // Real lists require an authenticated session; otherwise blend real profile
  // metadata with generated lists so the experience is still complete.
  if (followers && following) {
    return { profile, followers, following, source: 'live' };
  }

  const demo = generateMock(username, profile);
  return { ...demo, profile, source: 'demo' };
}
