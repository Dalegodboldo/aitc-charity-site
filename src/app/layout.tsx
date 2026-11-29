import type { Metadata, Viewport } from "next";
import { Newsreader, Public_Sans } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { cn } from "@/lib/utils";
import { BookModal } from "@/components/site/book-modal";
import { ChatBubble } from "@/components/chat/chat-bubble";
import { ChatProvider } from "@/components/chat/chat-context";
import { DonateModal } from "@/components/site/donate-modal";
import { CampaignBanner } from "@/components/site/campaign-banner";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import "./globals.css";

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  axes: ["opsz"],
  style: ["normal", "italic"],
  display: "swap",
});

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const SITE_URL = "https://alwaysintheclub.org";
const DESCRIPTION =
  "Education, Arts, Resources… Social Impact. Reunited Mouseketeers using our E.A.R.S. to make a difference through mentorship, youth arts education, and the MMC'89 Social Impact Initiative.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Always In The Club Foundation",
    template: "%s — Always In The Club Foundation",
  },
  description: DESCRIPTION,
  applicationName: "Always In The Club Foundation",
  authors: [{ name: "Always In The Club Foundation" }],
  keywords: [
    "Always In The Club",
    "AITC Foundation",
    "Mickey Mouse Club",
    "MMC'89",
    "youth arts education",
    "mentorship",
    "Mouseketeers",
    "nonprofit",
    "501(c)(3)",
  ],
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Always In The Club Foundation",
    title: "Always In The Club Foundation",
    description: DESCRIPTION,
    images: [
      {
        url: "/images/mmc89_mmc30.png",
        width: 1200,
        height: 630,
        alt: "Mouseketeers reunited on stage under the MMC'89 logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@AITCFoundation",
    creator: "@AITCFoundation",
    title: "Always In The Club Foundation",
    description: DESCRIPTION,
    images: ["/images/mmc89_mmc30.png"],
  },
  verification: {
    google: "6apbSKkzwndwjN4zuoTyevImTUGk93zvGSY6R0tyZjQ",
  },
  alternates: {
    canonical: SITE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#AB0707",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full antialiased",
        newsreader.variable,
        publicSans.variable,
        "font-sans"
      )}
    >
      <body className="min-h-full flex flex-col bg-cream text-ink">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-cream focus:shadow-soft"
        >
          Skip to main content
        </a>
        {/* Google tag (gtag.js) — loads via GT-KDBG8HHL, then configures
            two destinations:
              • GT-KDBG8HHL  → Google Ads (AW-11432642033) for conversion
                               tracking.
              • G-30E6TTYWYF → the alwaysintheclub.org data stream in the
                               shared GA4 property. Without this config the
                               gtag events only reach Google Ads (ccm/collect)
                               and never land in GA4. (Do NOT use
                               G-C1V9PWMFLK — that is the reunion site's
                               stream in the same property.)
            Placed in the root layout so it fires on every route.
            `afterInteractive` is Google's recommended Next.js strategy:
            the loader (async) and the inline config run after hydration
            without blocking paint, and Next.js re-fires on client-side
            navigation. */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=GT-KDBG8HHL"
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'GT-KDBG8HHL');
            gtag('config', 'G-30E6TTYWYF');
          `}
        </Script>
        {/* ChatProvider wraps everything so the floating bubble and
            the /chat page share one conversation across navigation. */}
        <ChatProvider>
          <CampaignBanner />
          <Header />
          <main id="main" className="flex flex-1 flex-col">
            {children}
          </main>
          <Footer />
          <BookModal />
          <DonateModal />
          <ChatBubble />
          <Analytics />
        </ChatProvider>
      </body>
    </html>
  );
}
