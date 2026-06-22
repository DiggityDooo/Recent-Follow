import { motion } from 'framer-motion';
import { EyeOff, Zap, ShieldCheck, Clock, Users, Search } from 'lucide-react';

const features = [
  { icon: EyeOff, title: 'Completely anonymous', body: 'They’ll never know you looked. No notifications, ever.' },
  { icon: Zap, title: 'Instant results', body: 'Newest followers and follows surface in a couple of seconds.' },
  { icon: ShieldCheck, title: 'No login needed', body: 'We never ask for your Instagram credentials. Full stop.' },
  { icon: Clock, title: 'Sorted by recency', body: 'Always newest-first, so you see what changed right now.' },
  { icon: Users, title: 'Followers & following', body: 'Track both sides of the relationship in one view.' },
  { icon: Search, title: 'Any public account', body: 'Friends, creators, competitors — if it’s public, it’s searchable.' },
];

export function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-4 py-24">
      <div className="mb-14 text-center">
        <h2 className="text-3xl font-bold text-white sm:text-4xl">
          Everything you need to <span className="gradient-text">stay in the loop</span>
        </h2>
        <p className="mt-3 text-slate-400">Built for curiosity, made for speed.</p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
            className="glass rounded-3xl p-6 transition-colors hover:border-brand-400/40"
          >
            <f.icon className="h-7 w-7 text-accent-cyan" />
            <h3 className="mt-4 font-semibold text-white">{f.title}</h3>
            <p className="mt-1.5 text-sm text-slate-400">{f.body}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
