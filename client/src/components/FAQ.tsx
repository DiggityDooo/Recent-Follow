import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: 'Is this anonymous?',
    a: 'Yes. Recentr never logs into the target account and the person you search is never notified. Your search stays between you and your screen.',
  },
  {
    q: 'Do I need to log in with Instagram?',
    a: 'No. You never enter Instagram credentials. Just type a public username and go.',
  },
  {
    q: 'Why do some results show “demo data”?',
    a: 'Pulling real follower lists requires a configured Instagram session. Without one — or when Instagram rate-limits the request — Recentr shows realistic demo data so you can still explore the experience. It’s clearly labeled.',
  },
  {
    q: 'Can I look up private accounts?',
    a: 'No. Recentr only works with public profiles. Private accounts return no activity by design.',
  },
  {
    q: 'Is scraping Instagram allowed?',
    a: 'Accessing follower lists programmatically can violate Instagram’s Terms of Service. Recentr is a demonstration project — use it responsibly and at your own risk.',
  },
];

function Item({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="glass overflow-hidden rounded-2xl">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
      >
        <span className="font-medium text-white">{q}</span>
        <ChevronDown
          className={`h-5 w-5 shrink-0 text-slate-400 transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <p className="px-5 pb-4 text-sm leading-relaxed text-slate-400">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FAQ() {
  return (
    <section id="faq" className="mx-auto max-w-3xl px-4 py-24">
      <div className="mb-12 text-center">
        <h2 className="text-3xl font-bold text-white sm:text-4xl">Frequently asked</h2>
      </div>
      <div className="space-y-3">
        {faqs.map((f) => (
          <Item key={f.q} {...f} />
        ))}
      </div>
    </section>
  );
}
