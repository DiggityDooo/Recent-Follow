export function Logo({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden>
      <defs>
        <linearGradient id="logo-g" x1="0" y1="0" x2="64" y2="64">
          <stop offset="0" stopColor="#818cf8" />
          <stop offset="0.5" stopColor="#a78bfa" />
          <stop offset="1" stopColor="#f472b6" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="#0b0b18" />
      <circle cx="32" cy="26" r="10" stroke="url(#logo-g)" strokeWidth="4" />
      <path
        d="M16 50c2-9 8-13 16-13s14 4 16 13"
        stroke="url(#logo-g)"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="48" cy="16" r="5" fill="url(#logo-g)" />
    </svg>
  );
}
