import Image from "next/image";

type MediaPlaceholderProps = {
  src: string;
  alt: string;
  label?: string;
  className?: string;
  fit?: "cover" | "contain";
  priority?: boolean;
};

export function MediaPlaceholder({
  src,
  alt,
  label,
  className = "",
  fit = "cover",
  priority = false
}: MediaPlaceholderProps) {
  return (
    <div
      className={`relative overflow-hidden border border-white/[0.08] bg-[#08100c] ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, 520px"
        className={fit === "contain" ? "object-contain" : "object-cover"}
        priority={priority}
      />
      {label ? (
        <span className="absolute bottom-4 left-4 rounded-full border border-white/10 bg-black/45 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-white/55 backdrop-blur-md">
          {label}
        </span>
      ) : null}
    </div>
  );
}
