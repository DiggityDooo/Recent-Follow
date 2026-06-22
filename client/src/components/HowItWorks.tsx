import { motion } from 'framer-motion';
import { Type, Cpu, ListOrdered } from 'lucide-react';

const steps = [
  {
    icon: Type,
    title: 'Enter a username',
    body: 'Paste any public Instagram handle. No password, no login, nothing to install.',
  },
  {
    icon: Cpu,
    title: 'We fetch the activity',
    body: 'Recentr pulls the account’s latest followers and follows and sorts them newest-first.',
  },
  {
    icon: ListOrdered,
    title: 'See recent moves',
    body: 'Scan who they just followed and who just followed them — in seconds, anonymously.',
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="mx-auto max-w-6xl px-4 py-24">
      <div className="mb-14 text-center">
        <h2 className="text-3xl font-bold text-white sm:text-4xl">How it works</h2>
        <p className="mt-3 text-slate-400">Three steps. No account required.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {steps.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="glass group relative rounded-3xl p-7"
          >
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent-violet text-white shadow-lg shadow-brand-600/30">
              <s.icon className="h-6 w-6" />
            </div>
            <span className="absolute right-6 top-6 text-5xl font-black text-white/5">
              {i + 1}
            </span>
            <h3 className="text-lg font-semibold text-white">{s.title}</h3>
            <p className="mt-2 text-sm text-slate-400">{s.body}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
