export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5" aria-label="Rise High AI">
      <span className="relative grid h-8 w-8 place-items-center rounded-xl border border-primary/30 bg-primary/10 shadow-[0_0_24px_rgba(25,195,125,.14)]">
        <span className="h-2.5 w-2.5 rotate-45 rounded-[3px] bg-primary shadow-[0_0_12px_rgba(25,195,125,.8)]" />
      </span>
      {!compact ? (
        <span className="font-display text-sm font-semibold tracking-[-0.02em] text-white">
          RISE HIGH <span className="text-primary">AI</span>
        </span>
      ) : null}
    </span>
  );
}
