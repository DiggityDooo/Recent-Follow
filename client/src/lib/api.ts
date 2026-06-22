import type { LookupResult } from './types';

export async function lookupUser(username: string): Promise<LookupResult> {
  const res = await fetch(`/api/lookup?username=${encodeURIComponent(username)}`);
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data?.error ?? 'Something went wrong. Please try again.');
  }
  return data as LookupResult;
}
