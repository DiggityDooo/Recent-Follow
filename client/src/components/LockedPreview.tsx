import { Lock, Sparkles } from 'lucide-react';
import type { Account } from '../lib/types';

/** Blurred teaser of the remaining results — the freemium upsell (visual only). */
export function LockedPreview({ accounts }: { accounts: Account[] }) {
  if (accounts.length === 0) return null;
  return (
    <div className="relative mt-1 overflow-hidden rounded-xl">
      <ul className="select-none space-y-1 blur-[6px]" aria-hidden>
        {accounts.slice(0, 4).map((a) => (
          <li key={a.id} className="flex items-center gap-3 px-3 py-2.5">
            <div className="h-11 w-11 shrink-0 rounded-full bg-white/10" />
            <div className="flex-1 space-y-1.5">
              <div className="h-3 w-32 rounded bg-white/10" />
              <div className="h-2.5 w-20 rounded bg-white/5" />
            </div>
          </li>
        ))}
      </ul>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-t from-ink-900/90 via-ink-900/60 to-transparent">
        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
          <Lock className="h-3.5 w-3.5" /> {accounts.length} more hidden
        </div>
        <button type="button" className="btn-primary text-sm">
          <Sparkles className="h-4 w-4" /> Unlock full activity
        </button>
      </div>
    </div>
  );
}
