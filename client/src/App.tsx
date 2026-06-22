import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ResultsPanel } from './components/ResultsPanel';
import { ResultsSkeleton } from './components/ResultsSkeleton';
import { HowItWorks } from './components/HowItWorks';
import { Features } from './components/Features';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { useLookup } from './hooks/useLookup';

export default function App() {
  const { status, data, error, run, reset } = useLookup();
  const resultsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === 'loading' || status === 'success') {
      resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [status]);

  return (
    <div id="top" className="min-h-screen">
      <Navbar />
      <main>
        <Hero onSubmit={run} loading={status === 'loading'} />

        <div ref={resultsRef} className="scroll-mt-28">
          <AnimatePresence mode="wait">
            {status === 'loading' && <ResultsSkeleton key="skeleton" />}
            {status === 'success' && data && (
              <ResultsPanel key="results" data={data} onReset={reset} />
            )}
            {status === 'error' && (
              <motion.div
                key="error"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="mx-auto mt-8 flex max-w-md items-center gap-3 rounded-2xl border border-red-500/20 bg-red-500/10 px-5 py-4 text-sm text-red-200"
              >
                <AlertCircle className="h-5 w-5 shrink-0" />
                <span>{error}</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <HowItWorks />
        <Features />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
