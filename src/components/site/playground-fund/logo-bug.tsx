import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * The Playground logo pinned to the lower right of a photo, as on the
 * /playground-fund hero. Place inside a `relative` image container. The
 * drop shadow keeps the white lettering readable on light photos.
 */
export function PlaygroundLogoBug({ className }: { className?: string }) {
  return (
    <Image
      src="/images/playground/the-playground-logo.png"
      alt="Gary Spatz's The Playground, A Young Actors' Conservatory"
      width={364}
      height={160}
      className={cn(
        "pointer-events-none absolute bottom-[5%] right-[4%] h-auto w-[34%] [filter:drop-shadow(0_2px_6px_rgba(0,0,0,0.6))]",
        className,
      )}
    />
  );
}
