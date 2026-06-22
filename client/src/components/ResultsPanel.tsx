import { motion } from 'framer-motion';
import { BadgeCheck, Lock, RefreshCw, FlaskConical } from 'lucide-react';
import type { LookupResult } from '../lib/types';
import { formatCount } from '../lib/cn';
import { fadeUpLarge } from '../lib/motion';
import { FollowerList } from './FollowerList';

interface Props {
  data: LookupResult;
  onReset: () => void;
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="text-center">
      <div className="text-lg font-bold text-white">{value}</div>
      <div className="text-xs uppercase tracking-wide text-slate-500">{label}</div>
    </div>
  );
}

export function ResultsPanel({ data, onReset }: Props) {
  const { profile } = data;

  return (
    <motion.section
      variants={fadeUpLarge}
      initial="hidden"
      animate="visible"
      transition={{ duration: 0.5 }}
      className="mx-auto mt-8 max-w-4xl px-4"
    >
      {/* Profile header */}
      <div className="glass-strong relative overflow-hidden rounded-3xl p-6">
        <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center">
          <img
            src={profile.avatarUrl}
            alt={profile.username}
            className="h-20 w-20 rounded-full border-2 border-brand-400/40 bg-ink-800 object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="flex-1 text-center sm:text-left">
            <div className="flex items-center justify-center gap-1.5 sm:justify-start">
              <h2 className="text-xl font-bold text-white">
                {profile.fullName || `@${profile.username}`}
              </h2>
              {profile.isVerified && <BadgeCheck className="h-5 w-5 text-brand-400" />}
            </div>
            <p className="text-sm text-slate-400">@{profile.username}</p>
            {profile.bio && <p className="mt-1 text-sm text-slate-400">{profile.bio}</p>}
          </div>
          <div className="flex gap-6">
            <Stat label="Posts" value={formatCount(profile.postCount)} />
            <Stat label="Followers" value={formatCount(profile.followerCount)} />
            <Stat label="Following" value={formatCount(profile.followingCount)} />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
              data.source === 'live'
                ? 'bg-emerald-500/15 text-emerald-300'
                : 'bg-amber-500/15 text-amber-300'
            }`}
          >
            <FlaskConical className="h-3.5 w-3.5" />
            {data.source === 'live' ? 'Live Instagram data' : 'Demo data (no IG session configured)'}
          </span>
          <button
            onClick={onReset}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300 transition-colors hover:text-white"
          >
            <RefreshCw className="h-4 w-4" /> New search
          </button>
        </div>
      </div>

      {profile.isPrivate ? (
        <div className="glass mt-5 flex flex-col items-center gap-3 rounded-3xl p-10 text-center">
          <Lock className="h-8 w-8 text-slate-400" />
          <p className="text-lg font-semibold text-white">This account is private</p>
          <p className="max-w-sm text-sm text-slate-400">
            Recentr can only surface activity from public Instagram accounts.
          </p>
        </div>
      ) : (
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <FollowerList title="Recent followers" variant="followers" accounts={data.followers} />
          <FollowerList title="Recently followed" variant="following" accounts={data.following} />
        </div>
      )}
    </motion.section>
  );
}
