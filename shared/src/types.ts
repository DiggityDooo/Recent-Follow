export interface Account {
  id: string;
  username: string;
  fullName: string;
  avatarUrl: string;
  isVerified: boolean;
  /** Approximate relative time this follow happened, e.g. "2h", "3d". */
  followedAt: string;
}

export interface Profile {
  id: string;
  username: string;
  fullName: string;
  avatarUrl: string;
  isVerified: boolean;
  isPrivate: boolean;
  followerCount: number;
  followingCount: number;
  postCount: number;
  bio: string;
}

export interface LookupResult {
  profile: Profile;
  followers: Account[];
  following: Account[];
  /** "live" when sourced from Instagram, "demo" when generated locally. */
  source: 'live' | 'demo';
  /** Present when the requested account is private. */
  private?: boolean;
  cached?: boolean;
}
