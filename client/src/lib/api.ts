import type { LookupResult } from './types';

export async function lookupUser(username: string): Promise<LookupResult> {
  let res: Response;
  try {
    res = await fetch(`/api/lookup?username=${encodeURIComponent(username)}`);
  } catch {
    throw new Error('Network error — check your connection and try again.');
  }

  let data: unknown;
  try {
    data = await res.json();
  } catch {
    throw new Error(
      res.ok
        ? 'Received an invalid response from the server.'
        : `Request failed (HTTP ${res.status}). Please try again.`,
    );
  }

  if (!res.ok) {
    const body = data as Record<string, unknown> | null;
    throw new Error(
      (typeof body?.error === 'string' ? body.error : null) ??
        'Something went wrong. Please try again.',
    );
  }
  return data as LookupResult;
}
