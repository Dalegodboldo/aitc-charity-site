import type { NextRequest } from "next/server";

/**
 * Same-origin proxy for sender.net Mouseketeer Roundup campaign
 * pages. We fetch the share URL, strip the literal personalization
 * placeholder ("Hi {{ firstname }},") that sender.net renders for
 * shared previews, and serve the cleaned HTML so the iframe in the
 * Roundup modal can show the issue without that leftover greeting.
 *
 * The original share URLs are still used for the modal's "Open in
 * new tab" escape hatch.
 */
const campaignUrls: Record<string, string> = {
  holiday:
    "https://share.sender.net/campaigns/j6Hs/mouseketeer-roundup-mmc-holidays-",
  october:
    "https://share.sender.net/campaigns/iktR/mouseketeer-roundup-october-edition",
  august:
    "https://share.sender.net/campaigns/hrOg/mouseketeer-roundup-august-special-edition",
  july: "https://share.sender.net/campaigns/gLgN/mouseketeer-roundup-july",
  june: "https://share.sender.net/campaigns/go3e/mouseketeer-roundup-june",
  may: "https://share.sender.net/campaigns/fXxG/mouseketeer-roundup-may",
  april: "https://share.sender.net/campaigns/fiqk/mouseketeer-roundup-april",
  march: "https://share.sender.net/campaigns/d7pe/mouseketeer-roundup-march",
};

/** Copy fixes for issues already sent from Sender, applied to the version
 *  shown on the site. Each pair is [text as sent, corrected text]. */
const copyFixes: Record<string, [string, string][]> = {
  holiday: [
    ["his experiences both the Club and after", "his experiences both during the Club and after"],
    ["Now we get to see true story told from his side.", "Now we get to see the true story told from his side."],
  ],
};

/** Text of an HTML fragment with tags, entities for spaces and invisible
 *  characters (zero-width / BOM) removed. */
function visibleText(fragment: string): string {
  return fragment
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;|&#160;|&#xa0;|&#65279;|&#xfeff;/gi, " ")
    .replace(/[\u00a0\u200b-\u200d\u2060\ufeff]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const FIRSTNAME = /\{\{\s*firstname\s*\}\}/i;
const EMPTY_SPAN = /<span[^>]*>\s*<\/span>/i;
/** What's left of a greeting line once the name is gone. */
const GREETING =
  /^(hi|hey|hello|dear|greetings|happy [a-z' ]{1,25}|merry [a-z' ]{1,25}|season'?s greetings)[\s,!.]*$/i;

/**
 * Remove the personalized greeting paragraph ("Hi {{ firstname }},",
 * "Happy Holidays, {{ firstname }}!", or the "Hi ," that sender.net
 * leaves when it blanks the name) along with any empty paragraphs right
 * after it. Those blank lines are what left a gap under the hero image.
 */
function stripGreeting(html: string): string {
  let lastRemovedEnd = -1;
  return html.replace(
    /<p\b[^>]*>[\s\S]*?<\/p>/gi,
    (para: string, offset: number) => {
      const text = visibleText(para);
      const followsRemoved =
        lastRemovedEnd >= 0 &&
        /^\s*$/.test(html.slice(lastRemovedEnd, offset).replace(/<br\s*\/?>/gi, ""));
      // A blank line directly after the greeting.
      if (followsRemoved && text === "") {
        lastRemovedEnd = offset + para.length;
        return "";
      }
      const hasName = FIRSTNAME.test(para) || EMPTY_SPAN.test(para);
      const rest = text.replace(FIRSTNAME, "").trim();
      if (hasName && GREETING.test(rest)) {
        lastRemovedEnd = offset + para.length;
        return "";
      }
      lastRemovedEnd = -1;
      return para;
    },
  );
}

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const url = campaignUrls[slug];
  if (!url) return new Response("Not Found", { status: 404 });

  let upstream: Response;
  try {
    upstream = await fetch(url, {
      // Cache the fetched HTML for an hour at the edge so we are not
      // hitting sender.net on every modal open.
      next: { revalidate: 3600 },
      headers: { "User-Agent": "Mozilla/5.0 (AITCF roundup proxy)" },
    });
  } catch {
    return new Response("Upstream error", { status: 502 });
  }
  if (!upstream.ok) return new Response("Upstream error", { status: 502 });

  let html = await upstream.text();

  html = stripGreeting(html);
  for (const [from, to] of copyFixes[slug] ?? []) {
    html = html.split(from).join(to);
  }

  // Strip "Hi {{ firstname }}," (with tolerance for whitespace and
  // case variations) and any bare {{ firstname }} occurrences.
  html = html.replace(/Hi\s*\{\{\s*firstname\s*\}\}\s*,?/gi, "");
  html = html.replace(/\{\{\s*firstname\s*\}\}/gi, "");
  // sender.net's share-URL preview already substitutes
  // {{ firstname }} server-side with an empty <span></span>, leaving
  // a literal "Hi ," paragraph that the rules above can't catch.
  // Remove the whole greeting paragraph in that form.
  html = html.replace(
    /<p[^>]*>\s*Hi\s*(?:<span[^>]*>\s*<\/span>\s*)?,?\s*<\/p>/gi,
    "",
  );

  // Defensive: strip <script> tags. Email HTML almost never contains
  // them, but the iframe still gives us isolation either way.
  html = html.replace(/<script[\s\S]*?<\/script>/gi, "");

  // Open every link in a new tab. Without this, links navigate the
  // modal's iframe itself, and most destinations (Netflix, YouTube,
  // Instagram, ...) refuse to be framed, so the click shows a blank
  // or "refused to connect" page. A <base target> sets the default for
  // all anchors; explicit _self/_parent/_top targets are rewritten too.
  html = html.replace(
    /\starget\s*=\s*(["'])_(?:self|parent|top)\1/gi,
    ' target="_blank"',
  );
  const base = '<base target="_blank">';
  html = /<head(\s[^>]*)?>/i.test(html)
    ? html.replace(/<head(\s[^>]*)?>/i, (m) => m + base)
    : base + html;

  return new Response(html, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "public, max-age=600, s-maxage=3600",
    },
  });
}
