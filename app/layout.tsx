import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Nav from "@/components/landingPage/Nav";
import Footer from "@/components/landingPage/Footer";
import ErpPageEdits from "@/components/cms/ErpPageEdits";
import MotionFeatures from "@/components/landingPage/MotionFeatures";
import AnalyticsEvents from "@/components/analytics/AnalyticsEvents";
import ConsentBanner from "@/components/analytics/ConsentBanner";
import { CONSENT_DEFAULT_SCRIPT } from "@/lib/consent";
import { GTM_ID } from "@/lib/analytics";
import { organizationNode, websiteNode } from "@/lib/organization";
import { SITE_URL } from "@/lib/site-contact"; 

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// Mono is only used in code/pre blocks, so it is not preloaded on every page (it competed with the hero).
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  preload: false,
});

const siteUrl = SITE_URL;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  // Self-referencing canonical for routes that do not set their own.
  // With trailingSlash: false, Next resolves this to the non-slash URL.
  // Pages that set alternates.canonical must pass the value through canonicalUrl().
  alternates: {
    canonical: "./",
  },
  title: "Clickmasters AI Automation for Business | Clickmasters",
  description:
    "Growing companies use Clickmasters AI automation to take repetitive work off the team without replacing the people who decide. Book a free audit.",
  icons: {
    icon: "/images/logo.png",
    shortcut: "/images/logo.png",
    apple: "/images/logo.png",
  },
  verification: {
    google: "XPXXRYsg2bKfReQLyHZhOsB8dU1GpKj2JGnGyNwf0xM", // ✅ Updated verification code
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <link rel="icon" href="/images/logo.png" sizes="any" />
        <link rel="apple-touch-icon" href="/images/logo.png" />
        <meta name="theme-color" content="#000000" />

        {/* Google site verification is emitted once, from metadata.verification above. */}

        {/* Consent Mode defaults and any stored choice (lib/consent.ts). Inline and synchronous so they are
            set before GTM loads; Google requires the default before any measurement command. */}
        <script id="consent-default" dangerouslySetInnerHTML={{ __html: CONSENT_DEFAULT_SCRIPT }} />

        {/* Google Tag Manager, loaded on the visitor's first interaction (pointer, touch, key, scroll or mouse
            move). Owner decision 18 Dec 2026: the container and the gtag/Clarity tags it loads (~200 KB, about
            5 s of mobile time to interactive in Lighthouse) no longer load for visits with no interaction, so
            those visits are not counted in GA4 or Clarity. dataLayer pushes made before it loads (consent
            defaults, events) are queued and sent when it arrives. Same container and tags. */}
        <Script id="gtm-script" strategy="afterInteractive">
          {`
            (function(w,d,l,i){
              var done=false,ev=['pointerdown','touchstart','keydown','scroll','mousemove'];
              function load(){
                if(done)return;done=true;
                ev.forEach(function(e){w.removeEventListener(e,load)});
                w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});
                var j=d.createElement('script');j.async=true;
                j.src='https://www.googletagmanager.com/gtm.js?id='+i;
                d.head.appendChild(j);
              }
              ev.forEach(function(e){w.addEventListener(e,load,{passive:true})});
            })(window,document,'dataLayer',${JSON.stringify(GTM_ID)});
          `}
        </Script>
      </head>

      <body className="min-h-full flex flex-col bg-white text-black">
        {/* First focusable element on every page */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:text-white focus:px-4 focus:py-2 focus:text-sm"
        >
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [organizationNode(), websiteNode()],
            }),
          }}
        />
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

        {/* Applies published ERP page edits. Keep it before <main>: see the component. */}
        <AnalyticsEvents />
        <ErpPageEdits />
        <Nav />
        <main id="main-content" tabIndex={-1} className="flex-1 pt-16 focus:outline-none">
          <MotionFeatures>{children}</MotionFeatures>
        </main>
     
        <Footer />
        <ConsentBanner />
      </body>
    </html>
  );
}