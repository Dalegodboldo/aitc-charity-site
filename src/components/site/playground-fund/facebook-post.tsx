"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Facebook "embedded post" iframe that keeps the plugin's fixed layout
 * size (Facebook renders it at the width in its URL) and scales it down
 * to fit narrower containers, so it never gets cut off on phones.
 */
export function FacebookPost({
  src,
  width,
  height,
  title,
}: {
  /** The plugin URL from Facebook's embed code (facebook.com/plugins/post.php?...). */
  src: string;
  /** The width and height from Facebook's embed code. */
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
