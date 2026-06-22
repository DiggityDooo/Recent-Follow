import { motion } from 'framer-motion';
import { BadgeCheck } from 'lucide-react';
import type { Account } from '../lib/types';

export function FollowerRow({ account, index }: { account: Account; index: number }) {
  return (
    <motion.li
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.05, 0.4) }}
      className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-white/5"
    >
      <img
        src={account.avatarUrl}
        alt={account.username}
        loading="lazy"
        className="h-11 w-11 shrink-0 rounded-full border border-white/10 bg-ink-800 object-cover"
      />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1">
          <span className="truncate text-sm font-semibold text-white">@{account.username}</span>
          {account.isVerified && <BadgeCheck className="h-4 w-4 shrink-0 text-brand-400" />}
        </div>
        {account.fullName && (
          <span className="truncate text-xs text-slate-400">{account.fullName}</span>
        )}
      </div>
      {account.followedAt && (
        <span className="shrink-0 rounded-full bg-white/5 px-2.5 py-1 text-xs text-slate-400">
          {account.followedAt}
        </span>
      )}
    </motion.li>
  );
}
