import type { Account, LookupResult, Profile } from '../types.js';

/** Deterministic PRNG so the same username always yields the same demo data. */
function mulberry32(seed: number): () => number {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hashString(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

const FIRST = [
  'Ava', 'Liam', 'Maya', 'Noah', 'Zara', 'Eli', 'Nina', 'Theo', 'Iris', 'Kai',
  'Luna', 'Owen', 'Mila', 'Leo', 'Sage', 'Ezra', 'Cleo', 'Finn', 'Remy', 'Juno',
  'Aria', 'Milo', 'Nova', 'Jude', 'Vera', 'Cody', 'Esme', 'Rhys', 'Wren', 'Dax',
];
const LAST = [
  'Reyes', 'Carter', 'Okafor', 'Lindqvist', 'Mori', 'Bauer', 'Costa', 'Haddad',
  'Nguyen', 'Silva', 'Park', 'Adeyemi', 'Rossi', 'Khan', 'Walsh', 'Ferraro',
  'Sato', 'Dubois', 'Novak', 'Ibrahim', 'Flores', 'Lund', 'Petrov', 'Cohen',
];
const HANDLE_BITS = [
  'studio', 'daily', 'shots', 'world', 'lab', 'co', 'hq', 'official', 'life',
  'makes', 'visuals', 'works', 'club', 'and.co', 'films', 'eats', 'travels',
];
const TIMES = ['just now', '2m', '11m', '38m', '1h', '2h', '5h', '9h', '14h', '1d', '2d', '4d', '6d', '1w', '2w'];

function avatar(seed: string): string {
  return `https://api.dicebear.com/9.x/notionists/svg?seed=${encodeURIComponent(seed)}&backgroundColor=transparent`;
}

function makeAccount(rand: () => number, index: number): Account {
  const first = FIRST[Math.floor(rand() * FIRST.length)];
  const last = LAST[Math.floor(rand() * LAST.length)];
  const useRealName = rand() > 0.45;
  const fullName = useRealName ? `${first} ${last}` : '';
  const handleStyle = rand();
  let username: string;
  if (handleStyle < 0.4) {
    username = `${first.toLowerCase()}.${last.toLowerCase()}`;
  } else if (handleStyle < 0.75) {
    username = `${first.toLowerCase()}${HANDLE_BITS[Math.floor(rand() * HANDLE_BITS.length)]}`;
  } else {
    username = `${first.toLowerCase()}_${Math.floor(rand() * 900 + 100)}`;
  }
  return {
    id: `m_${index}_${Math.floor(rand() * 1e9)}`,
    username,
    fullName,
    avatarUrl: avatar(username),
    isVerified: rand() > 0.88,
    // Newest-first: earlier indices get smaller relative times.
    followedAt: TIMES[Math.min(TIMES.length - 1, index + Math.floor(rand() * 2))],
  };
}

function makeList(rand: () => number, count: number): Account[] {
  return Array.from({ length: count }, (_, i) => makeAccount(rand, i));
}

const BIOS = [
  'making things on the internet ✦',
  'photographer · here for the light',
  'coffee, code & long walks',
  'building something new',
  'designer. dog person. occasional chef.',
  'just vibes',
  'storyteller | she/her',
  'founder · runner · over-thinker',
];

export function generateMock(username: string, existingProfile?: Partial<Profile>): LookupResult {
  const seed = hashString(username.toLowerCase());
  const rand = mulberry32(seed);
  const followerCount =
    existingProfile?.followerCount ?? Math.floor(rand() * 240_000 + 800);
  const followingCount =
    existingProfile?.followingCount ?? Math.floor(rand() * 1800 + 120);

  const profile: Profile = {
    id: existingProfile?.id ?? `${seed}`,
    username,
    fullName: existingProfile?.fullName ?? `${FIRST[seed % FIRST.length]} ${LAST[seed % LAST.length]}`,
    avatarUrl: existingProfile?.avatarUrl ?? avatar(username),
    isVerified: existingProfile?.isVerified ?? rand() > 0.7,
    isPrivate: existingProfile?.isPrivate ?? false,
    followerCount,
    followingCount,
    postCount: existingProfile?.postCount ?? Math.floor(rand() * 900 + 12),
    bio: existingProfile?.bio ?? BIOS[seed % BIOS.length],
  };

  return {
    profile,
    followers: makeList(rand, 12),
    following: makeList(rand, 12),
    source: 'demo',
  };
}
