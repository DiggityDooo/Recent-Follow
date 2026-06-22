import { UserPlus, UserCheck } from 'lucide-react';
import type { Account } from '../lib/types';
import { FollowerRow } from './FollowerRow';
import { LockedPreview } from './LockedPreview';

const FREE_LIMIT = 5;

interface Props {
  title: string;
  variant: 'followers' | 'following';
  accounts: Account[];
}

export function FollowerList({ title, variant, accounts }: Props) {
  const visible = accounts.slice(0, FREE_LIMIT);
  const locked = accounts.slice(FREE_LIMIT);
  const Icon = variant === 'followers' ? UserPlus : UserCheck;

  return (
    <div className="glass flex flex-col rounded-3xl p-4">
      <div className="mb-2 flex items-center justify-between px-2">
        <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-slate-300">
          <Icon className="h-4 w-4 text-brand-400" />
          {title}
        </h3>
        <span className="text-xs text-slate-500">newest first</span>
      </div>
      {accounts.length === 0 ? (
        <p className="px-3 py-8 text-center text-sm text-slate-500">No recent activity found.</p>
      ) : (
        <>
          <ul className="space-y-0.5">
            {visible.map((a, i) => (
              <FollowerRow key={a.id} account={a} index={i} />
            ))}
          </ul>
          <LockedPreview accounts={locked} />
        </>
      )}
    </div>
  );
}
