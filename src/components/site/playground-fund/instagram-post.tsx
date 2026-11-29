"use client";

import { useEffect, useRef } from "react";

declare global {
  interface Window {
    instgrm?: { Embeds: { process: () => void } };
  }
}

const SCRIPT_ID = "instagram-embed-js";
const SCRIPT_SRC = "https://www.instagram.com/embed.js";

/**
 * Instagram embedded post. Renders Instagram's standard blockquote and
 * loads embed.js once (only on pages that use this), which swaps the
 * blockquote for the post iframe and keeps it sized to its content.
 *
 * The blockquote goes in via innerHTML so React never owns the nodes
 * Instagram's script replaces. Until the script runs (or if it is
 * blocked), visitors see a plain "View this post on Instagram" link.
 */
export function InstagramPost({
  permalink,
  captioned = true,
  title,
}: {
  /** The post or reel URL, e.g. https://www.instagram.com/reel/ID/ */
  permalink: string;
  captioned?: boolean;
  /** Link text for the fallback before the embed loads. */
  title: string;
}) {
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const process = () => window.instgrm?.Embeds.process();
    if (window.instgrm) {
      process();
      return;
    }
    let script = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement("script");
      script.id = SCRIPT_ID;
      script.src = SCRIPT_SRC;
      script.async = true;
      document.body.appendChild(script);
    }
    script.addEventListener("load", process);
    return () => script?.removeEventListener("load", process);
  }, [permalink]);

  const url = escapeAttr(permalink);
  const html = `<blockquote class="instagram-media"${
    captioned ? " data-instgrm-captioned" : ""
  } data-instgrm-permalink="${url}" data-instgrm-version="14" style="background:#FFF;border:0;border-radius:3px;box-shadow:0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15);margin:1px;max-width:540px;min-width:326px;padding:0;width:calc(100% - 2px);"><div style="padding:16px;text-align:center;"><a href="${url}" target="_blank" rel="noopener" style="color:#3897f0;font-family:Arial,sans-serif;font-size:14px;font-weight:600;text-decoration:none;">${escapeHtml(
    title,
  )}</a></div></blockquote>`;

  return (
    <div
      ref={boxRef}
      className="mx-auto flex w-full max-w-[540px] justify-center"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

function escapeAttr(s: string) {
  return s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}

function escapeHtml(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
