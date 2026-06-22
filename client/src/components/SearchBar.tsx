import { useState, type FormEvent } from 'react';
import { Search, Loader2, AtSign } from 'lucide-react';

interface Props {
  onSubmit: (username: string) => void;
  loading: boolean;
  autoFocus?: boolean;
}

const SUGGESTIONS = ['nasa', 'natgeo', 'nike', 'spotify'];

export function SearchBar({ onSubmit, loading, autoFocus }: Props) {
  const [value, setValue] = useState('');

  function submit(e: FormEvent) {
    e.preventDefault();
    onSubmit(value);
  }

  return (
    <div className="w-full">
      <form
        onSubmit={submit}
        className="glass-strong flex items-center gap-2 rounded-2xl p-2 shadow-2xl shadow-black/40 focus-within:border-brand-400/60"
      >
        <div className="flex flex-1 items-center gap-2 pl-3">
          <AtSign className="h-5 w-5 shrink-0 text-slate-400" />
          <input
            // eslint-disable-next-line jsx-a11y/no-autofocus
            autoFocus={autoFocus}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Enter an Instagram username"
            className="w-full bg-transparent py-3 text-base text-white placeholder:text-slate-500 focus:outline-none"
            spellCheck={false}
            autoCapitalize="none"
            autoCorrect="off"
          />
        </div>
        <button type="submit" className="btn-primary" disabled={loading || !value.trim()}>
          {loading ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" /> Searching
            </>
          ) : (
            <>
              <Search className="h-5 w-5" /> Reveal
            </>
          )}
        </button>
      </form>
      <div className="mt-3 flex flex-wrap items-center gap-2 pl-1 text-sm text-slate-400">
        <span>Try:</span>
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => {
              setValue(s);
              onSubmit(s);
            }}
            className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-slate-300 transition-colors hover:border-brand-400/50 hover:text-white"
          >
            @{s}
          </button>
        ))}
      </div>
    </div>
  );
}
