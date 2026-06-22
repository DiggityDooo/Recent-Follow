import type { Variants } from 'framer-motion';

/** Standard fade-up entrance used across landing page sections. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

/** Slightly larger travel distance for hero/panel-level entrances. */
export const fadeUpLarge: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

/** Stagger delay for sequential items in a list (pass `i * STAGGER_DELAY`). */
export const STAGGER_DELAY = 0.05;
