import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Cormorant_SC, EB_Garamond } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SmoothScroll } from "@/components/smooth-scroll";
import { links, siteUrl } from "@/lib/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const garamond = EB_Garamond({
  variable: "--font-garamond",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const cormorantSC = Cormorant_SC({
  variable: "--font-cormorant-sc",
  subsets: ["latin"],
  weight: ["500", "600"],
});

const description =
  "Four times a year, Les Affinés delivers one exceptional cheese from a single maker — never repeated, never rushed. La Sélection No. I: Brie de Meaux from Fromagerie Dongé, tasted across three ages.";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: "Les Affinés — One cheese. One maker.",
    template: "%s — Les Affinés",
  },
  description,
  openGraph: {
    type: "website",
    siteName: "Les Affinés",
    title: "Les Affinés — One cheese. One maker.",
    description,
    locale: "en",
  },
  twitter: {
    card: "summary_large_image",
    title: "Les Affinés — One cheese. One maker.",
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#ebe5dd",
};

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Les Affinés",
  url: siteUrl.href,
  logo: new URL("/images/les-affines-logo.png", siteUrl).href,
  sameAs: [links.instagram, links.discord],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${garamond.variable} ${cormorantSC.variable}`}
    >
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-2 focus:text-cream"
        >
          Skip to content
        </a>
        <SmoothScroll />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <div className="grain" aria-hidden />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
