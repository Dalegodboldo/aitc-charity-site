import Image from "next/image";
import { ImageIcon, PlayCircle } from "lucide-react";
import { FacebookPost } from "@/components/site/playground-fund/facebook-post";
import { InstagramPost } from "@/components/site/playground-fund/instagram-post";
import { YouTubeEmbed } from "@/components/site/youtube-embed";
import { cn } from "@/lib/utils";

/** One piece of media for a slot on /playground-fund. */
export type Media =
  | {
      kind: "image";
      /** Path under /public, e.g. "/images/playground/class.jpg". */
      src: string;
      /** Names adults only, minors by first name. */
      alt: string;
      /** Which part stays in frame when cropped, e.g. "center 30%". */
      position?: string;
    }
  | {
      kind: "youtube";
      /** The YouTube video ID (the part after v= or youtu.be/). */
      id: string;
      title: string;
      /** Optional poster. Defaults to YouTube's own thumbnail. */
      poster?: string;
      posterAlt?: string;
    }
  | {
      kind: "instagram";
      /** The post or reel URL. */
      permalink: string;
      /** Fallback link text shown before the embed loads. */
      title: string;
    }
  | {
      kind: "facebook";
      /** The plugin URL from Facebook's embed code (plugins/post.php?...). */
      src: string;
      /** Width and height from Facebook's embed code. */
      width: number;
      height: number;
      title: string;
    }
  | {
      kind: "video";
      /** Self-hosted file under /public, e.g. "/videos/gary.mp4". */
      src: string;
      title: string;
      poster?: string;
    };

type Props = {
  media: Media | null;
  /** What belongs here. Shown only on the review placeholder. */
  placeholder: string;
  /** Show a labeled box when the slot is empty (review mode). */
  showPlaceholder: boolean;
  aspect?: "video" | "photo" | "square" | "portrait";
  /** Placeholder styling for dark sections. */
  dark?: boolean;
  sizes?: string;
  priority?: boolean;
  className?: string;
};

const ASPECT = {
  video: "aspect-video",
  photo: "aspect-[3/2]",
  square: "aspect-square",
  portrait: "aspect-[4/5]",
};

/**
 * A photo or video slot. Empty slots render a labeled placeholder while
 * the page is in review, and nothing at all once placeholders are off,
 * so the public page never shows an empty box.
 */
export function MediaSlot({
  media,
  placeholder,
  showPlaceholder,
  aspect = "photo",
  dark = false,
  sizes = "(min-width: 1200px) 600px, 100vw",
  priority,
  className,
}: Props) {
  if (!media) {
    if (!showPlaceholder) return null;
    const isVideo = placeholder.toLowerCase().startsWith("video");
    const Icon = isVideo ? PlayCircle : ImageIcon;
    return (
      <div
        className={cn(
          "flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed p-6 text-center",
          ASPECT[aspect],
          dark
            ? "border-zinc-600 bg-white/[0.03] text-zinc-400"
            : "border-zinc-300 bg-zinc-50 text-zinc-600",
          className,
        )}
      >
        <Icon className="h-8 w-8" aria-hidden />
        <p className="max-w-xs text-[13px] font-medium leading-snug">
          {placeholder}
        </p>
      </div>
    );
  }

  if (media.kind === "youtube") {
    return (
      <div className={className}>
        <YouTubeEmbed
          videoId={media.id}
          title={media.title}
          posterSrc={
            media.poster ?? `https://i.ytimg.com/vi/${media.id}/hqdefault.jpg`
          }
          posterAlt={media.posterAlt ?? media.title}
        />
      </div>
    );
  }

  if (media.kind === "instagram") {
    return (
      <div className={className}>
        <InstagramPost permalink={media.permalink} title={media.title} />
      </div>
    );
  }

  if (media.kind === "facebook") {
    return (
      <div className={className}>
        <FacebookPost
          src={media.src}
          width={media.width}
          height={media.height}
          title={media.title}
        />
      </div>
    );
  }

  if (media.kind === "video") {
    return (
      <video
        controls
        preload="metadata"
        poster={media.poster}
        title={media.title}
        className={cn(
          "w-full rounded-2xl bg-ink object-cover",
          ASPECT[aspect],
          className,
        )}
      >
        <source src={media.src} />
      </video>
    );
  }

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl",
        ASPECT[aspect],
        className,
      )}
    >
      <Image
        src={media.src}
        alt={media.alt}
        fill
        sizes={sizes}
        priority={priority}
        style={media.position ? { objectPosition: media.position } : undefined}
        className="object-cover"
      />
    </div>
  );
}
