"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A third-party embed iframe (Facebook post, Instagram post, ...) shown
 * at a fixed size and scaled down as a whole to fit narrower containers,
 * so it is never cut off on phones. Giving several embeds the same
 * width and height makes them line up exactly.
 */
export function EmbedFrame({
  src,
  width,
  height,
  title,
}: {
  /** The iframe URL, e.g. Facebook's plugins/post.php?... or an
   *  Instagram https://www.instagram.com/p/ID/embed/ URL. */
  src: string;
  /** The size the embed is laid out at before any scaling. */
  width: number;
  height: number;
  title: string;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const update = () =>
      setScale(Math.min(1, box.clientWidth / width) || 1);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(box);
    return () => ro.disconnect();
  }, [width]);

  return (
    <div ref={boxRef} className="mx-auto w-full" style={{ maxWidth: width }}>
      {/* The iframe keeps its native size for layout even when scaled,
          so it is taken out of flow (absolute) and the box clips it. */}
      <div
        className="relative overflow-hidden rounded-2xl bg-white shadow-soft-sm ring-1 ring-zinc-200"
        style={{ height: Math.round(height * scale) }}
      >
        <iframe
          src={src}
          title={title}
          width={width}
          height={height}
          loading="lazy"
          scrolling="no"
          allowFullScreen
          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
          className="absolute left-0 top-0 block origin-top-left border-0"
          style={{ transform: scale < 1 ? `scale(${scale})` : undefined }}
        />
      </div>
    </div>
  );
}
