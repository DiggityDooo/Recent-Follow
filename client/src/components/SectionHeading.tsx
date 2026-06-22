import type { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  subtitle?: string;
  className?: string;
}

export function SectionHeading({ children, subtitle, className = 'mb-14' }: Props) {
  return (
    <div className={`text-center ${className}`}>
      <h2 className="text-3xl font-bold text-white sm:text-4xl">{children}</h2>
      {subtitle && <p className="mt-3 text-slate-400">{subtitle}</p>}
    </div>
  );
}
