import type { Account, LookupResult, Profile } from '../types.js';
import { generateMock } from './mock.js';

const IG_APP_ID = process.env.IG_APP_ID ?? '936619743392459';
const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';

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
    if (!res.ok) return null;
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
  } catch {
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
    if (!res.ok) return null;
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
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

export async function lookup(username: string): Promise<LookupResult> {
  const profile = await fetchPublicProfile(username);

  // No public profile reachable (blocked/non-existent) → full demo fallback.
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
