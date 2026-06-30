import Image from "next/image";
import { Play } from "lucide-react";

type VideoPlaceholderProps = {
  thumbnail: string;
  title: string;
  videoUrl?: string;
};

export function VideoPlaceholder({
  thumbnail,
  title,
  videoUrl
}: VideoPlaceholderProps) {
  if (videoUrl?.toLowerCase().endsWith(".mp4")) {
    return (
      <video
        controls
        preload="metadata"
        poster={thumbnail}
        className="aspect-video w-full rounded-2xl border border-white/[0.08] bg-black object-contain"
      >
        <source src={videoUrl} type="video/mp4" />
        Your browser does not support embedded video.
      </video>
    );
  }

  if (videoUrl) {
    return (
      <a
        href={videoUrl}
        target="_blank"
        rel="noreferrer"
        className="group relative grid aspect-video place-items-center overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0d1511]"
      >
        <Image src={thumbnail} alt="" fill sizes="380px" className="object-contain opacity-35" />
        <span className="relative grid h-14 w-14 place-items-center rounded-full border border-white/15 bg-white/10 backdrop-blur-md transition group-hover:scale-105 group-hover:border-primary/30">
          <Play size={19} className="ml-1" />
        </span>
        <span className="sr-only">Watch {title}</span>
      </a>
    );
  }

  return (
    <div className="relative grid aspect-video place-items-center overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0d1511]">
      <Image src={thumbnail} alt="" fill sizes="380px" className="object-contain opacity-30" />
      <span className="absolute right-3 top-3 rounded-full border border-primary/20 bg-primary/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.13em] text-primary">
        Coming Soon
      </span>
      <span className="relative grid h-14 w-14 place-items-center rounded-full border border-white/15 bg-white/10 text-white/75 backdrop-blur-md">
        <Play size={19} className="ml-1" />
      </span>
      <span className="absolute bottom-3 text-[9px] font-bold uppercase tracking-[0.13em] text-white/40">
        {title} video
      </span>
    </div>
  );
}
