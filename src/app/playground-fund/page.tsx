import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import { Raleway } from "next/font/google";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
} from "lucide-react";
import {
  MediaSlot,
  type Media,
} from "@/components/site/playground-fund/media-slot";
import { NotifyForm } from "@/components/site/playground-fund/notify-form";
import { ScrollRow } from "@/components/site/playground-fund/scroll-row";
import { ImageLightbox } from "@/components/site/image-lightbox";
import { TrackedOutboundLink } from "@/components/site/tracked-outbound-link";
import { siteConfig } from "@/lib/site-config";
import {
  PGF_DESCRIPTION,
  PGF_TITLE,
  pgfShareMetadata,
} from "@/lib/playground-fund/share";
import { cn } from "@/lib/utils";

/**
 * /playground-fund: The Playground Fund (Phase 1, GivingTuesday).
 *
 * Copy follows "The Playground Fund page: Claude Code build spec" word
 * for word. Public copy rules from that spec: no em dashes, no
 * semicolons, no application date, no goals or amount-raised bars,
 * minors by first name only.
 */

// Raleway 900 is used only for THE PLAYGROUND wordmark, so it loads on
// this page only.
const raleway = Raleway({
  subsets: ["latin"],
  weight: ["900"],
  display: "swap",
});

/* ---------------------------------------------------------------
   Photos and videos. Fill a slot by replacing null with one of:
     { kind: "image", src: "/images/playground/x.jpg", alt: "..." }
     { kind: "youtube", id: "VIDEO_ID", title: "..." }
     { kind: "video", src: "/videos/x.mp4", title: "..." }
   Approved images only, with consent for any minors shown. Alt text
   names adults only, and minors by first name.
--------------------------------------------------------------- */

/** While the page is in review (password protected), empty slots show a
 *  labeled placeholder. Set to false when the page opens to the public:
 *  any slot still empty then simply disappears. */
const SHOW_MEDIA_PLACEHOLDERS = true;


const MEDIA: Record<
  | "heroPhoto"
  | "garyInterview"
  | "classInSession"
  | "spotlight1"
  | "spotlight2"
  | "spotlight3"
  | "spotlight4"
  | "awards"
  | "workshop"
  | "teaching"
  | "graduate"
  | "inside1"
  | "inside2"
  | "inside3"
  | "inside4"
  | "inside5"
  | "inside6"
  | "showcaseVideo"
  | "classVideo"
  | "studio"
  | "families",
  Media | null
> = {
  heroPhoto: {
    kind: "image",
    src: "/images/playground/gary-spatz-students-outdoors.jpg",
    alt: "Gary Spatz with a group of smiling Playground students outdoors",
    width: 708,
    height: 600,
  },
  garyInterview: {
    kind: "youtube",
    id: "jA28J9Scxqo",
    title: "Gary Spatz on The Playground and its mission",
  },
  spotlight1: {
    kind: "image",
    src: "/images/playground/finnegan-unaccompanied-minor.jpg",
    alt: "Finnegan, a Playground student starring in the comedy film Unaccompanied Minor",
    width: 800,
    height: 988,
  },
  spotlight2: {
    kind: "image",
    src: "/images/playground/elizabeth-walmart-campaign.jpg",
    alt: "Elizabeth, a Playground student featured in a Walmart campaign",
    width: 800,
    height: 988,
  },
  spotlight3: {
    kind: "image",
    src: "/images/playground/arya-lizard-music.jpg",
    alt: "Arya, a Playground student starring in the feature film Lizard Music",
    width: 800,
    height: 1000,
  },
  spotlight4: {
    kind: "image",
    src: "/images/playground/ian-snoop-feature.jpg",
    alt: "Ian, a Playground student featured in the Snoop Dogg biopic Snoop",
    width: 403,
    height: 496,
  },
  classInSession: {
    kind: "image",
    src: "/images/playground/audition-skills-class.jpg",
    alt: "An audition skills class on The Playground stage",
    position: "center 40%",
  },
  awards: {
    kind: "image",
    src: "/images/playground/playground-acting-awards.jpg",
    alt: "Gary Spatz with young students holding Excellence in Acting certificates on The Playground red carpet",
  },
  workshop: {
    kind: "image",
    src: "/images/playground/playground-premiere-screening.jpg",
    alt: "Students and families watching a premiere screening in a movie theater",
  },
  teaching: {
    kind: "image",
    src: "/images/playground/gary-spatz-teaching-class.webp",
    alt: "Gary Spatz teaching a class as students raise their hands",
  },
  graduate: {
    kind: "image",
    src: "/images/playground/hannah-graduation-gary-spatz.jpg",
    alt: "Hannah, a two-year graduate, with Gary Spatz and her Excellence in Acting award",
    position: "center 25%",
  },
  inside1: {
    kind: "image",
    src: "/images/playground/playground-on-camera-set.jpg",
    alt: "Students rehearsing a scene on The Playground on-camera set",
  },
  inside2: {
    kind: "image",
    src: "/images/playground/sandlot-theater-costumes.jpg",
    alt: "Three Playground students in costume at The Sandlot Theater",
    position: "center 35%",
  },
  inside3: {
    kind: "image",
    src: "/images/playground/gary-spatz-with-class-lobby.jpg",
    alt: "Gary Spatz with a large group of Playground students in the studio lobby",
  },
  inside4: {
    kind: "image",
    src: "/images/playground/playground-students-on-stage.jpg",
    alt: "A group of Playground students striking poses on the stage",
  },
  inside5: {
    kind: "image",
    src: "/images/playground/playground-costume-wall.jpg",
    alt: "Costumes hanging in a Playground hallway",
  },
  inside6: {
    kind: "image",
    src: "/images/playground/playground-headshot-wall.jpg",
    alt: "A hallway wall covered with student headshots",
  },
  showcaseVideo: {
    kind: "video",
    src: "/videos/playground/playground-showcase.mp4",
    poster: "/videos/playground/playground-showcase-poster.jpg",
    title: "A Playground industry showcase for agents and managers",
  },
  classVideo: {
    kind: "video",
    src: "/videos/playground/playground-class.mp4",
    poster: "/videos/playground/playground-class-poster.jpg",
    title: "Inside a Playground acting class",
  },
  studio: {
    kind: "image",
    src: "/images/playground/playground-studio-doorway.jpg",
    alt: "Looking into a class at The Playground studio",
  },
  families: {
    kind: "image",
    src: "/images/playground/playground-workshop.jpg",
    alt: "Playground students raising their hands during a workshop",
  },
};


/** Archival photos of Gary on set, shown uncropped in one row at a
 *  shared height. Width and height are the files' real pixel sizes. */
const ARCHIVE_PHOTOS: {
  src: string;
  alt: string;
  width: number;
  height: number;
}[] = [
  {
    src: "/images/playground/gary-spatz-mmc-cast.jpg",
    alt: "Gary Spatz with Mickey Mouse Club cast members in the early 1990s",
    width: 612,
    height: 612,
  },
  {
    src: "/images/playground/gary-spatz-on-set-couch.jpg",
    alt: "Gary Spatz on set with Dylan and Cole Sprouse",
    width: 640,
    height: 360,
  },
  {
    src: "/images/playground/gary-spatz-on-set-script.jpg",
    alt: "Gary Spatz going over a script with a young actor on set",
    width: 340,
    height: 242,
  },
  {
    src: "/images/playground/gary-spatz-sitcom-set.jpg",
    alt: "Gary Spatz with young cast members on a sitcom set",
    width: 500,
    height: 314,
  },
];

const slot = { showPlaceholder: SHOW_MEDIA_PLACEHOLDERS };
/** Phones: a sideways-swipe row that snaps item by item with the next
 *  one peeking in. From `sm` up the same container becomes a grid
 *  (grid columns are added per use). */
const SWIPE_ROW =
  "-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:grid sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0";
const SWIPE_ITEM = "w-[72%] flex-none snap-start sm:w-auto";

const SPOTLIGHT_SLOTS = [
  "spotlight1",
  "spotlight2",
  "spotlight3",
  "spotlight4",
] as const;
const INSIDE_SLOTS = [
  "inside1",
  "inside2",
  "inside3",
  "inside4",
  "inside5",
  "inside6",
] as const;

export const metadata: Metadata = {
  title: { absolute: PGF_TITLE },
  description: PGF_DESCRIPTION,
  alternates: { canonical: "/playground-fund" },
  // Password protected while in review (src/proxy.ts). Remove this when
  // the page opens to the public.
  robots: { index: false, follow: false },
  ...pgfShareMetadata,
};

/* ---------------------------------------------------------------
   Design values from the spec. Site tokens are used where they
   exist (red, ink, gold). The rest are page-specific.
--------------------------------------------------------------- */
const LIGHT_GOLD = "text-[#E3B864]";
const ORANGE = "text-[#EF4D28]";


const CREDITS = [
  {
    label: "Seven seasons",
    title: "Roseanne",
    line: "On-set acting coach to the show’s young cast.",
  },
  {
    label: "Sister, Sister · Smart Guy",
    title: "Tia, Tamera and Tahj Mowry",
    line: "Acting coach to the Mowry siblings on both series.",
  },
  {
    label: "The Suite Life of Zack & Cody",
    title: "Dylan and Cole Sprouse",
    line: "Acting coach for the Disney Channel series, 2004 to 2008.",
  },
  {
    label: "The Jeff Foxworthy Show",
    title: "Jonathan Lipnicki",
    line: "Coached him on set for NBC.",
  },
  {
    label: "Everybody Loves Raymond",
    title: "The CBS sitcom’s kids",
    line: "On-set acting coach, 2003 to 2005.",
  },
  {
    label: "Film",
    title: "Honey, I Shrunk the Kids · Super 8 · Judy Moody",
    line: "Coaching for young casts on Disney and studio features.",
  },
];

const FORMER_STUDENT_CREDITS = [
  "This Is Us",
  "Gossip Girl",
  "Pretty Little Liars",
  "That ’70s Show",
  "Malcolm in the Middle",
  "Buffy the Vampire Slayer",
  "Full House",
  "The Wonder Years",
  "Jurassic Park",
  "Spy Kids",
  "Sleepless in Seattle",
  "The Notebook",
  "Million Dollar Baby",
  "The Social Network",
  "The Big Short",
  "Super 8",
  "The Kissing Booth",
];

const STEPS = [
  {
    title: "The Playground refers a student.",
    body: "Staff identify admitted students whose families need help with tuition.",
  },
  {
    title: "The family applies.",
    body: "AITCF sends the family a private application.",
  },
  {
    title: "A review panel decides.",
    body: "Decisions come within two weeks. We award only from money already raised, so every award is fully funded.",
  },
  {
    title: "AITCF pays the school.",
    body: "Tuition goes straight to The Playground. Awards cover six months of weekly workshops and can be renewed.",
  },
];

const SCHOLAR_GETS = [
  "24 weekly workshops in acting, voice and audition technique",
  "An industry showcase for agents and managers",
  "A video of their work and progress",
  "Mentoring from AITCF, whose mentors have trained more than 3,500 students",
];

const COSTS = [
  {
    amount: "$120",
    text: "covers about one week of workshops for one student.",
  },
  { amount: "$500", text: "covers about a month of weekly classes." },
  {
    amount: "About $2,800",
    text: "funds a full six-month scholarship for a child. A teen’s full award is about $3,150.",
  },
];


const linkClass =
  "font-semibold underline decoration-1 underline-offset-2 hover:no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

const FAQS: { q: string; a: ReactNode }[] = [
  {
    q: "How does the PayPal match work?",
    a: (
      <>
        Starting December 1, PayPal matches eligible gifts up to $250 per donor,
        and each charity can receive up to $10,000 in matching funds.
        PayPal&rsquo;s terms apply.{" "}
        <a
          href={siteConfig.external.paypalMatchTerms}
          target="_blank"
          rel="noopener"
          className={cn(linkClass, "text-red focus-visible:outline-red")}
        >
          Read PayPal&rsquo;s terms.
        </a>
      </>
    ),
  },
  {
    q: "What does my GivingTuesday gift pay for?",
    a: "Launch gifts go to AITCF to open the Young Artist Scholarship Fund and award its first scholarships, starting with The Playground Fund. Once the fund is open, gifts made to it go to tuition, with 15% for running the fund.",
  },
  {
    q: "Is my gift tax-deductible?",
    a: "Yes, as allowed by law. Gifts made through PayPal go to PayPal Giving Fund, a 501(c)(3) charity, which sends your receipt and passes the gift to Always In The Club Foundation (EIN 85-4015614).",
  },
  {
    q: "Does my money go to a family?",
    a: "No. AITCF pays The Playground directly. Families never receive or handle scholarship money.",
  },
  {
    q: "Who decides which students get awards?",
    a: "A three-person AITCF review panel. The Playground refers students, and AITCF makes every decision.",
  },
  {
    q: "How long does a scholarship last?",
    a: "Six months, or 24 weekly workshops. Scholars who keep up at least 70% attendance can apply to renew.",
  },
];

/* ---------------------------------------------------------------
   Small layout helpers
--------------------------------------------------------------- */

/** 1200px content width, 32px side padding (20px on small phones so
 *  nothing scrolls sideways), 88 to 96px vertical padding. Anchored
 *  sections get scroll margin so the sticky header doesn't cover them. */
function Section({
  id,
  className,
  background,
  children,
}: {
  id?: string;
  className?: string;
  /** Optional full-bleed layer rendered behind the content. */
  background?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-24 py-[88px] lg:py-24",
        background && "relative isolate overflow-hidden",
        className,
      )}
    >
      {background}
      <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8">
        {children}
      </div>
    </section>
  );
}

/** A well-known name in running copy: bold and darker than the gray
 *  paragraph so it stands out. */
function Star({ children }: { children: ReactNode }) {
  return <strong className="font-semibold text-ink">{children}</strong>;
}

function Eyebrow({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "text-[12px] font-semibold uppercase tracking-[0.22em] text-red",
        className,
      )}
    >
      {children}
    </p>
  );
}

function H2({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={cn(
        "font-display text-4xl font-medium leading-tight tracking-tight sm:text-5xl",
        className,
      )}
    >
      {children}
    </h2>
  );
}

/** THE PLAYGROUND (FUND) wordmark in Raleway 900, "PLAYGROUND" in
 *  orange. Used on dark backgrounds only. */
function Wordmark({
  fund = false,
  onLight = false,
  className,
}: {
  fund?: boolean;
  /** On white: ink lettering and a deeper orange that stays readable. */
  onLight?: boolean;
  className?: string;
}) {
  return (
    <p
      className={cn(
        raleway.className,
        "font-black uppercase leading-none tracking-[0.04em]",
        onLight ? "text-ink" : "text-white",
        className,
      )}
    >
      The{" "}
      <span className={onLight ? "text-[#D8401C]" : ORANGE}>Playground</span>
      {fund && " Fund"}
    </p>
  );
}

/* ---------------------------------------------------------------
   Donate box (#donate)
--------------------------------------------------------------- */
function DonateBox() {
  return (
    <div
      id="donate"
      className="scroll-mt-28 rounded-2xl border-t-4 border-red bg-white p-7 text-ink shadow-soft sm:p-9"
    >
      <h2 className="font-display text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
        Help launch the fund
      </h2>
      <p className="mt-3 text-[15px] leading-relaxed text-zinc-700">
        PayPal matches eligible gifts up to $250 per donor, up to $10,000 per
        charity.
      </p>

      <div className="mt-6 flex items-center justify-between gap-4 rounded-xl border-2 border-[#E8D3A6] bg-[#FBF4E6] px-5 py-4">
        <p className="font-display text-5xl font-medium leading-none">$25</p>
        <p className="text-right">
          <span className="block font-display text-2xl font-medium leading-tight">
            becomes $50
          </span>
          <span className="block text-sm text-zinc-700">
            when PayPal matches it
          </span>
        </p>
      </div>

      <TrackedOutboundLink
        href={siteConfig.external.paypalGive}
        target="_blank"
        rel="noopener"
        className="mt-6 flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-red px-6 text-base font-semibold text-white no-underline transition-colors hover:bg-red-deep hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red"
      >
        Give with PayPal
        <ArrowUpRight className="h-4 w-4" aria-hidden />
      </TrackedOutboundLink>

      <p className="mt-4 text-center">
        <a
          href="#gift"
          className="inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-ink underline decoration-zinc-300 underline-offset-4 transition-colors hover:text-red hover:decoration-red focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red"
        >
          Learn more about the fund
          <ArrowDown className="h-4 w-4" aria-hidden />
        </a>
      </p>
      <p className="mt-1 text-center text-[13px] leading-relaxed text-zinc-600">
        <a
          href={siteConfig.external.paypalMatchTerms}
          target="_blank"
          rel="noopener"
          className={cn(linkClass, "text-red focus-visible:outline-red")}
        >
          PayPal match terms apply.
        </a>
      </p>
    </div>
  );
}

/* ---------------------------------------------------------------
   Page
--------------------------------------------------------------- */
export default function PlaygroundFundPage() {
  return (
    <>
      {/* 3. Hero */}
      <Section className="bg-white pt-8 text-ink lg:pt-10">
        <div className="grid items-center gap-10 min-[900px]:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] min-[900px]:gap-14">
          {/* Photo right on desktop, first on phones. Shown whole (3:2),
              not under the copy, so every face stays visible. */}
          <div className="relative min-[900px]:order-last">
            <MediaSlot
              {...slot}
              media={MEDIA.heroPhoto}
              placeholder="Photo: Gary Spatz with Playground students"
              aspect="natural"
              dark
              priority
              sizes="(min-width: 900px) 540px, 100vw"
              className="shadow-soft"
            />
            {/* The Playground logo as a corner bug. Transparent PNG (cut
                out of its black background) with a soft shadow so the
                white lettering reads over light parts of the photo. */}
            {MEDIA.heroPhoto && (
              <Image
                src="/images/playground/the-playground-logo.png"
                alt="Gary Spatz's The Playground, A Young Actors' Conservatory"
                width={364}
                height={160}
                className="pointer-events-none absolute bottom-[4%] right-[4%] h-auto w-[34%] [filter:drop-shadow(0_2px_6px_rgba(0,0,0,0.6))]"
              />
            )}
          </div>
          <div>
            <div className="flex flex-wrap gap-2.5">
              <span className="inline-flex items-center rounded-full border border-gold px-3.5 py-1.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#8F6212]">
                GivingTuesday, December 1
              </span>
              <span className="inline-flex items-center rounded-full bg-gold px-3.5 py-1.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-ink">
                PayPal matches eligible gifts
              </span>
            </div>

            <Wordmark fund onLight className="mt-8 text-[22px] sm:text-[26px]" />

            <h1 className="mt-5 text-ink font-display text-[40px] font-medium leading-[1.08] tracking-tight text-balance sm:text-[54px] lg:text-[48px] xl:text-[52px]">
              They earned their spot.
              <span className="block text-[#8F6212]">
                Now help them find their voice.
              </span>
            </h1>

            <p className="mt-6 max-w-[38rem] text-[17px] leading-relaxed text-zinc-700">
              Gary Spatz was the acting coach on Disney Channel&rsquo;s Mickey
              Mouse Club, working with <Star>Ryan Gosling</Star>,{" "}
              <Star>Keri Russell</Star> and <Star>Justin Timberlake</Star>. His
              students over the years also include{" "}
              <Star>Joseph Gordon-Levitt</Star>, <Star>Elijah Wood</Star>,{" "}
              <Star>Maggie Gyllenhaal</Star> and two-time Oscar winner{" "}
              <Star>Hilary Swank</Star>.
            </p>
            <p className="mt-4 max-w-[38rem] text-[17px] leading-relaxed text-zinc-700">
              Today Gary runs <Star>The Playground</Star>, the young
              actors&rsquo; conservatory he founded in Los Angeles in 2005.
            </p>
            <p className="mt-4 max-w-[38rem] text-[17px] leading-relaxed text-ink">
              <Star>The Playground Fund</Star>
              {" "}pays tuition for young performers whose families can&rsquo;t
              afford it and pairs each scholar with an AITCF mentor.
              We&rsquo;re launching it on GivingTuesday, and PayPal
              matches eligible gifts up&nbsp;to&nbsp;$250.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
              <a
                href="#donate"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-red px-7 text-base font-semibold text-white no-underline transition-colors hover:bg-red-deep hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red"
              >
                Help launch the fund
              </a>
              <a
                href="#why"
                className={cn(
                  "inline-flex min-h-11 items-center gap-1.5 text-base font-semibold no-underline hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red text-red hover:text-red-deep",
                )}
              >
                Meet Gary and The Playground
                <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </Section>

      {/* 3b. Mission (left) and the donate card (right). Stacks on
          phones with the mission first. */}
      <Section className="bg-zinc-100 text-ink">
        <div className="grid items-start gap-10 min-[900px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] min-[900px]:gap-16">
          <div>
            <Eyebrow>Our mission</Eyebrow>
            <H2 className="mt-4">
              The right room shapes who a kid becomes.
            </H2>
            <div className="mt-6 space-y-4 text-[17px] leading-relaxed text-zinc-700">
              <p>
                Always In The Club Foundation exists to empower young people
                through the arts and mentorship. Some of our students will work
                in this business. All of them will grow up. We care most about
                who they become along the way.
              </p>
              <p>
                A good acting class teaches a kid to take a note without taking
                it personally and to stand up in front of a room and be heard.
                Students who study the arts show up more and stay more engaged
                in school. Kids with a mentor gain confidence and start to see a
                future worth working toward.
              </p>
              <p className="font-medium text-ink">
                Talent is everywhere. Tuition isn&rsquo;t. The Playground Fund
                puts young performers whose families can&rsquo;t afford classes
                in a room built to help them grow. Each scholar also gets an
                AITCF mentor, for support that reaches beyond the training, on
                stage and off.
              </p>
            </div>

            {/* Pull quote: tilted print-style photo on an offset gold
                block, quote beside it. Side by side on phones too. */}
            <figure className="mt-10 grid grid-cols-[108px_minmax(0,1fr)] items-center gap-6 sm:grid-cols-[150px_minmax(0,1fr)] sm:gap-8">
              <div className="relative">
                <div
                  aria-hidden
                  className="absolute inset-0 translate-x-2 translate-y-2 rounded-lg bg-gold"
                />
                <div className="relative -rotate-2 rounded-lg bg-white p-1.5 pb-5 shadow-soft">
                  <Image
                    src="/images/playground/gary-spatz-with-former-student.jpg"
                    alt="Gary Spatz with Keri Russell"
                    width={192}
                    height={201}
                    sizes="150px"
                    className="h-auto w-full rounded-[4px]"
                  />
                </div>
              </div>
              <div>
                <blockquote className="relative font-display text-xl font-medium italic leading-snug text-ink sm:text-[22px]">
                  <span
                    aria-hidden
                    className="absolute -left-1 -top-6 font-display text-6xl not-italic leading-none text-red sm:-top-7"
                  >
                    &ldquo;
                  </span>
                  Asked how she avoided some of the all too typical pitfalls of
                  child stardom to become a serious actor, Keri Russell chalked
                  it up to the unique environment of The All&#8209;New Mickey
                  Mouse Club.
                </blockquote>
                <figcaption className="mt-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-zinc-600">
                  PEOPLE on Keri Russell
                </figcaption>
              </div>
            </figure>
          </div>
          <DonateBox />
        </div>
      </Section>

      {/* 4. Why The Playground */}
      <Section id="why" className="bg-[#181817] text-white">
        {/* Intro: heading and Gary's interview on the left, copy on the
            right. Stacks on phones (heading, video, then copy). */}
        <div className="grid gap-8 min-[900px]:grid-cols-2 min-[900px]:gap-16">
          <div>
            <Eyebrow className={LIGHT_GOLD}>Why The Playground</Eyebrow>
            <H2 className="mt-4 text-white">
              Thirty years of coaching young actors
            </H2>
            <figure className="mt-8">
              <MediaSlot
                {...slot}
                media={MEDIA.garyInterview}
                placeholder="Video: interview with Gary Spatz on The Playground and its mission"
                aspect="video"
                dark
              />
              {(MEDIA.garyInterview || SHOW_MEDIA_PLACEHOLDERS) && (
                <figcaption className="mt-3 text-sm text-zinc-400">
                  Gary Spatz on The Playground and its mission
                </figcaption>
              )}
            </figure>
          </div>
          <div className="space-y-4 text-[17px] leading-relaxed text-zinc-300 min-[900px]:pt-9">
            <p>
              The Playground is a young actors&rsquo; conservatory where
              students are immersed in the craft of television and film acting.
              Young people of all ages look forward to class there, where they
              learn from a curriculum Gary Spatz designed himself.
            </p>
            <p>
              Gary, The Playground&rsquo;s founder, is one of the top child
              acting coaches in the world, with more than 30 years of
              experience working with children in the entertainment industry.
            </p>
            <p>
              His projects include the Mickey Mouse Club, The Suite Life of
              Zack &amp; Cody, Roseanne, Everybody Loves Raymond and many more.
              Film and television productions seek him out to work with their
              young actors, and he has coached many of Hollywood&rsquo;s most
              successful young performers, from Ryan and Keri to Dylan and
              Cole!
            </p>
            <div className="pt-2">
              <a
                href="https://theplayground.com/about/"
                target="_blank"
                rel="noopener"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#E3B864] px-6 text-base font-semibold text-[#E3B864] no-underline transition-colors hover:bg-[#E3B864] hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E3B864]"
              >
                Learn more
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </a>
            </div>
          </div>
        </div>

        {/* Credits scroll left in one continuous row (see .marquee in
            globals.css). The list is rendered twice for a seamless loop;
            the copy is hidden from screen readers. Pauses on hover. */}
        <div className="marquee mt-14 -mx-5 sm:-mx-8">
          <div
            className="marquee-track"
            style={{ ["--marquee-duration" as string]: "48s" }}
          >
            {[0, 1].map((copy) => (
              <ul
                key={copy}
                aria-hidden={copy === 1 ? true : undefined}
                className="flex shrink-0 gap-4 pr-4"
              >
                {CREDITS.map((c) => (
                  <li
                    key={c.title}
                    className="w-[280px] shrink-0 rounded-2xl border border-zinc-700 bg-white/[0.03] p-6 sm:w-[320px]"
                  >
                    <p
                      className={cn(
                        "text-[11px] font-semibold uppercase tracking-[0.16em]",
                        LIGHT_GOLD,
                      )}
                    >
                      {c.label}
                    </p>
                    <p className="mt-2 font-display text-xl font-medium leading-snug">
                      {c.title}
                    </p>
                    <p className="mt-2 text-[15px] leading-relaxed text-zinc-400">
                      {c.line}
                    </p>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        {ARCHIVE_PHOTOS.length > 0 && (
          <div className="mt-14">
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-zinc-400">
              From the archive
            </p>
            {/* Desktop: justified row, each photo grows in proportion to
                its aspect ratio so all share one height, none cropped.
                Phones: a swipeable row at one fixed height that snaps
                photo by photo, with the next photo peeking in. */}
            <div className="-mx-5 mt-4 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:snap-none sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 [&::-webkit-scrollbar]:hidden">
              {ARCHIVE_PHOTOS.map((photo) => (
                <div
                  key={photo.src}
                  className="relative h-[220px] flex-none snap-start overflow-hidden rounded-2xl sm:h-auto sm:[flex:var(--ratio)_1_0%]"
                  style={
                    {
                      "--ratio": photo.width / photo.height,
                      aspectRatio: `${photo.width} / ${photo.height}`,
                    } as React.CSSProperties
                  }
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 640px) 33vw, 400px"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-14">
          <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-zinc-400">
            His former students have worked on
          </p>
          <p className="mt-3 max-w-4xl text-[16px] leading-relaxed text-zinc-200">
            {FORMER_STUDENT_CREDITS.join(" · ")}
          </p>
        </div>
      </Section>

      {/* 5. How it works */}
      <Section id="how" className="bg-white text-ink">
        {/* The class photo is the section's hero on every screen, with the
            title over it: bottom-left on phones (taller photo, fade from
            the bottom), left and centered from tablets up. */}
        {MEDIA.classInSession?.kind === "image" && (
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-ink sm:aspect-[16/9] md:aspect-[16/8] lg:aspect-[16/7]">
            <Image
              src={MEDIA.classInSession.src}
              alt={MEDIA.classInSession.alt}
              fill
              sizes="(min-width: 1200px) 1136px, 100vw"
              style={{ objectPosition: "62% 40%" }}
              className="object-cover"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/75 via-40% to-ink/0 to-75% md:bg-gradient-to-r md:from-ink/90 md:via-ink/55 md:via-45% md:to-ink/0 md:to-75%"
            />
            <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8 md:right-auto md:max-w-[25rem] md:justify-center md:p-9 lg:max-w-xl lg:p-12">
              <H2 className="text-white">How your gift gets a kid into class</H2>
              <p className="mt-3 font-display text-xl leading-snug text-zinc-200 md:mt-4 md:text-2xl">
                From referral to first class in about two weeks
              </p>
            </div>
          </div>
        )}
        <ol className="mt-12 grid gap-6 sm:grid-cols-2 md:grid-cols-4 md:gap-4 lg:gap-6">
          {STEPS.map((s, i) => (
            <li
              key={s.title}
              className="rounded-2xl border border-zinc-200 p-6 md:p-5 lg:p-6"
            >
              <p className="font-display text-4xl font-medium text-red">
                {i + 1}
              </p>
              <p className="mt-3 text-lg font-semibold leading-snug">
                {s.title}
              </p>
              <p className="mt-2 text-[15px] leading-relaxed text-zinc-700">
                {s.body}
              </p>
            </li>
          ))}
        </ol>
        {/* Student spotlight cards (all 4:5): four across from tablets
            up, two across on phones. */}
        <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4">
          {SPOTLIGHT_SLOTS.map((k, i) => {
            const m = MEDIA[k];
            // Tap or click a card to see it full size.
            return m?.kind === "image" && m.width && m.height ? (
              <ImageLightbox
                key={k}
                src={m.src}
                alt={m.alt}
                width={m.width}
                height={m.height}
                sizes="(min-width: 768px) 25vw, 50vw"
                wrapperClassName="rounded-2xl"
                imgClassName="aspect-[4/5] object-cover"
                iconAlwaysVisible
              />
            ) : (
              <MediaSlot
                key={k}
                {...slot}
                media={m}
                placeholder={`Photo: student spotlight (${i + 1} of 4)`}
                aspect="portrait"
                sizes="(min-width: 768px) 25vw, 50vw"
              />
            );
          })}
        </div>
      </Section>

      {/* 6. What a scholar gets */}
      <Section className="bg-zinc-100 text-ink">
        <div className="grid gap-10 min-[900px]:grid-cols-2 min-[900px]:gap-16">
          <div>
            <H2>The same training as every Playground student</H2>
            <p className="mt-6 text-[17px] leading-relaxed text-zinc-700">
              Scholars aren&rsquo;t a separate track. They sit in the same
              classes as every other Playground student.
            </p>
          </div>
          <div>
            <ul className="divide-y divide-zinc-300 border-y border-zinc-300">
              {SCHOLAR_GETS.map((item) => (
                <li
                  key={item}
                  className="flex gap-4 py-4 text-[16px] leading-relaxed"
                >
                  <span
                    aria-hidden
                    className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-red"
                  />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[15px] leading-relaxed text-zinc-700">
              Scholars who complete the two-year program also earn a diploma and
              a red carpet premiere of their class work at AMC Theatres.
            </p>
          </div>
        </div>
        <div className={cn("mt-12 sm:grid-cols-2 md:grid-cols-4", SWIPE_ROW)}>
          <MediaSlot
            className={SWIPE_ITEM}
            {...slot}
            media={MEDIA.teaching}
            placeholder="Photo: Gary Spatz teaching a class"
            aspect="square"
            sizes="(min-width: 768px) 280px, (min-width: 640px) 45vw, 72vw"
          />
          <MediaSlot
            className={SWIPE_ITEM}
            {...slot}
            media={MEDIA.awards}
            placeholder="Photo: Playground students with acting awards"
            aspect="square"
            sizes="(min-width: 768px) 280px, (min-width: 640px) 45vw, 72vw"
          />
          <MediaSlot
            className={SWIPE_ITEM}
            {...slot}
            media={MEDIA.workshop}
            placeholder="Photo: weekly acting workshop"
            aspect="square"
            sizes="(min-width: 768px) 280px, (min-width: 640px) 45vw, 72vw"
          />
          <MediaSlot
            className={SWIPE_ITEM}
            {...slot}
            media={MEDIA.graduate}
            placeholder="Photo: a two-year graduate with Gary Spatz"
            aspect="square"
            sizes="(min-width: 768px) 280px, (min-width: 640px) 45vw, 72vw"
          />
        </div>
      </Section>

      {/* 6b. Inside The Playground (photo gallery + class video). Hidden
          entirely when every slot is empty and placeholders are off. */}
      {(SHOW_MEDIA_PLACEHOLDERS ||
        INSIDE_SLOTS.some((k) => MEDIA[k]) ||
        MEDIA.showcaseVideo ||
        MEDIA.classVideo) && (
        <Section className="bg-white text-ink">
          <H2 className="max-w-3xl">Inside The Playground</H2>
          {/* Two videos in one row at a shared height: the vertical
              showcase clip and the widescreen class clip. Each grows in
              proportion to its shape, so together they span the full
              width, aligned with the gallery below. Stack on phones. */}
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:gap-6">
            <div style={{ flex: `${9 / 16} 1 0%` }}>
              <MediaSlot
                {...slot}
                media={MEDIA.showcaseVideo}
                placeholder="Video: industry showcase"
                aspect="vertical"
              />
            </div>
            <div style={{ flex: `${16 / 9} 1 0%` }}>
              <MediaSlot
                {...slot}
                media={MEDIA.classVideo}
                placeholder="Video: a Playground class"
                aspect="video"
              />
            </div>
          </div>
          {/* One scrolling row at every size: swipe on touch, arrows
              from tablets up. About three photos show at a time on
              desktop, with the next one peeking in. */}
          <div className="mt-6">
            <ScrollRow label="Inside The Playground photos">
              {INSIDE_SLOTS.map((k, i) => (
                <MediaSlot
                  key={k}
                  className="w-[72%] flex-none snap-start sm:w-[42%] lg:w-[31%]"
                  {...slot}
                  media={MEDIA[k]}
                  placeholder={`Photo: inside The Playground (${i + 1} of 6)`}
                  aspect="square"
                  sizes="(min-width: 1024px) 360px, (min-width: 640px) 42vw, 72vw"
                />
              ))}
            </ScrollRow>
          </div>
        </Section>
      )}

      {/* 7. Where your gift goes */}
      <Section id="gift" className="bg-white text-ink">
        {/* Photo header with the title over it, bottom-left: the faces run
            across the whole photo, so the fade comes up from the bottom. */}
        <div className="relative aspect-square overflow-hidden rounded-2xl bg-ink sm:aspect-[16/9] md:aspect-[16/8] lg:aspect-[16/7]">
          <Image
            src="/images/playground/playground-group-sign.jpg"
            alt="Gary Spatz and a Playground teacher laughing with four young students under The Playground sign"
            fill
            sizes="(min-width: 1200px) 1136px, 100vw"
            style={{ objectPosition: "50% 30%" }}
            className="object-cover"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/60 via-35% to-ink/0 to-65%"
          />
          <div className="absolute inset-x-0 bottom-0 p-6 text-left sm:p-8 lg:p-12">
            <H2 className="max-w-2xl text-white">
              Launch gifts open the fund. Fund gifts pay tuition.
            </H2>
          </div>
        </div>

        <div className="mt-12 grid gap-6 min-[900px]:grid-cols-2">
          <div className="flex flex-col rounded-2xl border-2 border-gold p-7 sm:p-8">
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-zinc-600">
              GivingTuesday launch
            </p>
            <h3 className="mt-3 font-display text-2xl font-medium leading-snug">
              Your gift, plus PayPal&rsquo;s match
            </h3>
            <p className="mt-4 text-[16px] leading-relaxed text-zinc-700">
              Gifts made during the launch go to AITCF to get the fund running
              and award the first scholarships. That includes setting up
              applications, the review panel and mentoring for scholars.
            </p>
            {/* mt-auto pins the button to the bottom so it lines up with
                the bottom of the neighbouring card. */}
            <div className="mt-auto pt-6">
              <TrackedOutboundLink
                href={siteConfig.external.paypalGive}
                target="_blank"
                rel="noopener"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-red px-7 text-base font-semibold text-white no-underline transition-colors hover:bg-red-deep hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red"
              >
                Give with PayPal
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </TrackedOutboundLink>
              <p className="mt-4 text-[13px] leading-relaxed text-zinc-600">
                GivingTuesday gifts support AITCF&rsquo;s launch of its Young
                Artist Scholarship Fund, starting with The Playground Fund. That
                covers the first scholarships and the work of opening the fund.
                Always In The Club Foundation is a 501(c)(3) public charity, EIN
                85-4015614.
              </p>
            </div>
          </div>
          <div className="rounded-2xl border border-zinc-200 p-7 sm:p-8">
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-zinc-600">
              Once the fund is open
            </p>
            <h3 className="mt-3 font-display text-2xl font-medium leading-snug">
              85 cents of every dollar pays tuition
            </h3>
            <div
              role="img"
              aria-label="85% scholarships, 15% running the fund"
              className="mt-5 flex h-4 overflow-hidden rounded-full"
            >
              <span className="h-full w-[85%] bg-red" />
              <span className="h-full w-[15%] bg-gold" />
            </div>
            <div className="mt-2 flex justify-between text-[13px] font-semibold text-zinc-700">
              <span>85% scholarships</span>
              <span>15%</span>
            </div>
            <p className="mt-4 text-[16px] leading-relaxed text-zinc-700">
              Gifts made to The Playground Fund itself go to scholarships. The
              other 15 cents runs the fund: reviewing applications, mentoring
              scholars and reporting back to donors.
            </p>
          </div>
        </div>

        <ul className="mt-6 grid gap-6 sm:grid-cols-3">
          {COSTS.map((c) => (
            <li
              key={c.amount}
              className="rounded-2xl bg-zinc-100 p-6 text-[16px] leading-relaxed text-zinc-700"
            >
              <span className="block font-display text-3xl font-medium text-ink">
                {c.amount}
              </span>
              <span className="mt-2 block">{c.text}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* 8. Our Founding Partner. Row 1: partner copy (left) and the
          studio photo (right), vertically centered so the two sides
          balance. Row 2: the Young Artist Scholarship Fund note as a
          full-width band on the same two-column grid. Stacks on phones. */}
      <Section className="bg-ink text-white">
        <div className="grid items-center gap-12 min-[900px]:grid-cols-2 min-[900px]:gap-16">
          <div>
            <span className="inline-flex items-center rounded-full bg-[#EF4D28] px-3.5 py-1.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-ink">
              Founding Partner
            </span>
            <Image
              src="/images/playground/the-playground-logo.png"
              alt="Gary Spatz's The Playground, A Young Actors' Conservatory"
              width={364}
              height={160}
              className="mt-6 h-auto w-[240px] sm:w-[280px]"
            />
            <H2 className="mt-8 text-white">Our Founding Partner</H2>
            <p className="mt-6 text-[17px] leading-relaxed text-zinc-300">
              The Playground refers students to the fund, contributes 10% of
              each scholar&rsquo;s tuition and makes an annual Founding Partner
              gift to AITCF.
            </p>
            <a
              href="https://theplayground.com/"
              target="_blank"
              rel="noopener"
              className={cn(
                "mt-6 inline-flex min-h-11 items-center gap-1.5 text-base font-semibold no-underline hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E3B864]",
                LIGHT_GOLD,
              )}
            >
              Visit theplayground.com
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          </div>
          <MediaSlot
            {...slot}
            media={MEDIA.studio}
            placeholder="Photo: The Playground studio in Century City"
            dark
          />
        </div>

        <div className="mt-14 grid gap-4 border-t border-zinc-700 pt-10 min-[900px]:grid-cols-2 min-[900px]:gap-16">
          <h3 className="font-display text-2xl font-medium leading-snug text-white">
            About the Young Artist Scholarship Fund
          </h3>
          <p className="text-[16px] leading-relaxed text-zinc-300">
            AITCF raises every dollar, decides every award and pays tuition
            directly to partner schools. The Playground Fund is the first named
            fund. More partners will follow.
          </p>
        </div>
      </Section>

      {/* 9a. For families */}
      <Section id="apply" className="bg-zinc-100 text-ink">
        <div className="grid gap-12 min-[900px]:grid-cols-2 min-[900px]:gap-16">
          <div>
            <H2>Applications open soon</H2>
            <p className="mt-6 text-[17px] leading-relaxed text-zinc-700">
              Scholarships are for students admitted to The Playground. If your
              child is enrolled or has been accepted, ask The Playground about a
              referral. Once you&rsquo;re referred, we&rsquo;ll email you a
              private link to apply.
            </p>
            <p className="mt-4 text-[14px] leading-relaxed text-zinc-600">
              Full and partial awards are available, based on household income.
              Families in benefit programs and foster youth qualify for a full
              award.
            </p>
            <MediaSlot
              {...slot}
              media={MEDIA.families}
              placeholder="Photo: Playground students and families"
              className="mt-8"
            />
          </div>
          <NotifyForm />
        </div>
      </Section>

      {/* 9b. Questions */}
      <Section id="faq" className="bg-white text-ink">
        <H2>Questions</H2>
        <div className="mt-10 max-w-3xl divide-y divide-zinc-200 border-y border-zinc-200">
          {FAQS.map((f) => (
            <details key={f.q} className="group">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-semibold leading-snug focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red [&::-webkit-details-marker]:hidden">
                {f.q}
                <ChevronDown
                  className="h-5 w-5 shrink-0 text-zinc-500 transition-transform group-open:rotate-180"
                  aria-hidden
                />
              </summary>
              <p className="pb-5 text-[16px] leading-relaxed text-zinc-700">
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </Section>
    </>
  );
}
