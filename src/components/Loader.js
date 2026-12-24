export default function Loader() {
  return (
    <div
      className="flex min-h-[50vh] flex-col items-center justify-center gap-4"
      role="status"
      aria-live="polite"
    >
      <span className="relative flex h-12 w-12 items-center justify-center">
        <span className="absolute inset-0 rounded-full bg-fuchsia-500/20 blur-md" />
        <span className="relative h-10 w-10 animate-spin rounded-full border-2 border-slate-700 border-t-fuchsia-400" />
      </span>
      <p className="animate-pulse bg-gradient-to-r from-purple-400 via-fuchsia-400 to-pink-400 bg-clip-text text-sm font-semibold tracking-wide text-transparent">
        SkillDesk
      </p>
      <span className="sr-only">Loading page</span>
    </div>
  );
}
