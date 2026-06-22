import { motion } from 'framer-motion';
import { EyeOff, Zap, ShieldCheck, Clock, Users, Search } from 'lucide-react';
import { fadeUp } from '../lib/motion';
import { SectionHeading } from './SectionHeading';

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
      <SectionHeading subtitle="Built for curiosity, made for speed.">
        Everything you need to <span className="gradient-text">stay in the loop</span>
      </SectionHeading>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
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
