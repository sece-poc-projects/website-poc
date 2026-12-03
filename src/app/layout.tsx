import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { allowIndexing, siteUrl } from "@/lib/site";
import { college } from "@/content/home";

// Self-hosted fonts (SIL Open Font License): no calls to Google Fonts,
// which keeps the CSP tight and avoids a third-party request on every visit.
const archivo = localFont({
  src: "../fonts/archivo-latin-wdth-normal.woff2",
  variable: "--font-archivo",
  weight: "100 900",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});

const atkinson = localFont({
  src: "../fonts/atkinson-hyperlegible-next-latin-wght-normal.woff2",
  variable: "--font-atkinson",
  weight: "200 800",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${college.name}, ${college.city} | Engineering college`,
  description:
    "Placeholder meta description: autonomous engineering college in Coimbatore offering B.E., B.Tech, M.E., MBA and Ph.D. programmes. Admissions 2027–28 open.",
  alternates: { canonical: "/" },
  robots: allowIndexing
    ? { index: true, follow: true }
    : { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  openGraph: {
    type: "website",
    siteName: college.name,
    title: college.name,
    description: "Placeholder Open Graph description.",
    images: [{ url: "/images/placeholder/hero-campus.svg", width: 1600, height: 1100 }],
  },
};

export const viewport: Viewport = {
  themeColor: "#14213d",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${archivo.variable} ${atkinson.variable} antialiased`}>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:font-bold"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
