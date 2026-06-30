import Image from "next/image";

type LogoProps = {
  compact?: boolean;
  useBrandMark?: boolean;
};

export function Logo({ compact = false, useBrandMark = false }: LogoProps) {
  return (
    <span
      className={`inline-flex items-center ${useBrandMark ? "gap-2" : "gap-2.5"}`}
      aria-label="Rise High AI"
    >
      {useBrandMark ? (
        <span className="relative h-9 w-9 shrink-0 overflow-hidden">
          <Image
            src="/images/rise-high-logo.png"
            alt=""
            width={1600}
            height={1600}
            className="absolute left-[-44px] top-[-31px] h-[124px] w-[124px] max-w-none"
            priority
          />
        </span>
      ) : (
        <span className="relative grid h-8 w-8 place-items-center rounded-xl border border-primary/30 bg-primary/10 shadow-[0_0_24px_rgba(25,195,125,.14)]">
          <span className="h-2.5 w-2.5 rotate-45 rounded-[3px] bg-primary shadow-[0_0_12px_rgba(25,195,125,.8)]" />
        </span>
      )}
      {!compact ? (
        <span className="font-display text-sm font-semibold tracking-[-0.02em] text-white">
          RISE HIGH <span className="text-primary">AI</span>
        </span>
      ) : null}
    </span>
  );
}
