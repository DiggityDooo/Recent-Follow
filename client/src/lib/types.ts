export interface Account {
  id: string;
  username: string;
  fullName: string;
  avatarUrl: string;
  isVerified: boolean;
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
  source: 'live' | 'demo';
  private?: boolean;
  cached?: boolean;
}
