export default function Loading() {
  return (
    <div className="px-6 py-16 text-zinc-900">
      <div className="mx-auto w-full max-w-6xl space-y-6">
        <div className="h-10 w-64 rounded-2xl bg-zinc-200/70" />
        <div className="h-6 w-96 rounded-2xl bg-zinc-200/60" />
        <div className="grid gap-4">
          {[...Array(4)].map((_, index) => (
            <div
              key={`loading-${index}`}
              className="h-20 rounded-2xl border border-zinc-200 bg-white/70"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
