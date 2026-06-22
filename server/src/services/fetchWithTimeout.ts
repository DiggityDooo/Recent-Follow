const DEFAULT_TIMEOUT_MS = 6_000;

/**
 * Thin wrapper around `fetch` that aborts after `timeoutMs` (default 6 s).
 * Returns `null` on any non-OK response or network error so callers can
 * fall back gracefully without individual try/catch blocks.
 */
export async function fetchWithTimeout(
  url: string,
  init: RequestInit = {},
  timeoutMs = DEFAULT_TIMEOUT_MS,
): Promise<Response | null> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { ...init, signal: controller.signal });
    if (!res.ok) return null;
    return res;
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}
