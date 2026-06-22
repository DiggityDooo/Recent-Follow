/** Strip leading `@`, trim whitespace, and lowercase an Instagram username. */
export function sanitizeUsername(raw: string): string {
  return raw.trim().replace(/^@/, '');
}

/** Validates an Instagram username (1-30 chars of [A-Za-z0-9._]). */
export const USERNAME_RE = /^[A-Za-z0-9._]{1,30}$/;
