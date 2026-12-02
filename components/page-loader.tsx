"use client";

export function PageLoader({ label }: { label: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[100dvh] w-full flex-col items-center justify-center gap-3.5 bg-[var(--bg)] px-6 text-[var(--muted)]"
    >
      <span
        aria-hidden="true"
        className="block h-8 w-8 animate-spin rounded-full border-[3px] border-accent-border border-t-accent"
      />
      <p className="text-sm font-semibold">{label}</p>
    </div>
  );
}
