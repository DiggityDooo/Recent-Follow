function SkeletonRow() {
  return (
    <div className="flex items-center gap-3 px-3 py-2.5">
      <div className="relative h-11 w-11 overflow-hidden rounded-full bg-white/10 shimmer" />
      <div className="flex-1 space-y-2">
        <div className="relative h-3 w-32 overflow-hidden rounded bg-white/10 shimmer" />
        <div className="relative h-2.5 w-20 overflow-hidden rounded bg-white/5 shimmer" />
      </div>
    </div>
  );
}

export function ResultsSkeleton() {
  return (
    <section className="mx-auto mt-8 max-w-4xl px-4">
      <div className="glass-strong relative overflow-hidden rounded-3xl p-6 shimmer">
        <div className="flex items-center gap-5">
          <div className="h-20 w-20 rounded-full bg-white/10" />
          <div className="space-y-2">
            <div className="h-4 w-40 rounded bg-white/10" />
            <div className="h-3 w-24 rounded bg-white/5" />
          </div>
        </div>
      </div>
      <div className="mt-5 grid gap-5 md:grid-cols-2">
        {[0, 1].map((c) => (
          <div key={c} className="glass rounded-3xl p-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <SkeletonRow key={i} />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
