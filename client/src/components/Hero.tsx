import { motion } from 'framer-motion';
import { ShieldCheck, EyeOff, Globe2, Sparkles } from 'lucide-react';
import { fadeUp } from '../lib/motion';
import { SearchBar } from './SearchBar';
import { SplineScene } from './SplineScene';

interface Props {
  onSubmit: (username: string) => void;
  loading: boolean;
}

const trust = [
  { icon: EyeOff, label: 'No login' },
  { icon: ShieldCheck, label: 'Anonymous' },
  { icon: Globe2, label: 'Public accounts' },
];

export function Hero({ onSubmit, loading }: Props) {
  return (
    <section id="search" className="relative mx-auto grid max-w-6xl gap-10 px-4 pt-32 md:grid-cols-2 md:pt-40">
      <div className="flex flex-col justify-center">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.5 }}
          className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-brand-300"
        >
          <Sparkles className="h-4 w-4" />
          Instagram activity, decoded
        </motion.div>

        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.5, delay: 0.05 }}
          className="text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl"
        >
          See who they
          <br />
          <span className="gradient-text">just followed.</span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-5 max-w-md text-lg text-slate-400"
        >
          Drop in any public Instagram handle and instantly see their most recent
          followers and the accounts they just started following — newest first.
        </motion.p>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-8"
        >
          <SearchBar onSubmit={onSubmit} loading={loading} />
        </motion.div>

        <motion.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mt-6 flex flex-wrap gap-5 text-sm text-slate-300"
        >
          {trust.map((t) => (
            <li key={t.label} className="flex items-center gap-2">
              <t.icon className="h-4 w-4 text-accent-cyan" />
              {t.label}
            </li>
          ))}
        </motion.ul>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="relative flex items-center justify-center"
      >
        <SplineScene />
      </motion.div>
    </section>
  );
}
