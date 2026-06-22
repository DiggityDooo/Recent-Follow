import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="border-t border-white/5 px-4 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="flex items-center gap-2.5">
          <Logo className="h-7 w-7" />
          <span className="font-bold text-white">
            Recent<span className="gradient-text">r</span>
          </span>
        </div>
        <p className="max-w-md text-center text-xs text-slate-500 sm:text-right">
          Recentr is an independent demo project and is not affiliated with, endorsed by, or
          connected to Instagram or Meta. Use responsibly and in line with Instagram’s Terms of
          Service.
        </p>
      </div>
      <p className="mt-6 text-center text-xs text-slate-600">
        © {new Date().getFullYear()} Recentr · Built for curiosity.
      </p>
    </footer>
  );
}
