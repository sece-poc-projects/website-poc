import { SiteHeader } from "@/components/SiteHeader";
import { Programmes } from "@/components/Programmes";
import {
  AdmissionsBand,
  CampusLife,
  Hero,
  NewsAndEvents,
  Placements,
  PreviewBanner,
  SiteFooter,
  WhySece,
} from "@/components/HomeSections";
import { college } from "@/content/home";
import { siteUrl } from "@/lib/site";

// Structured data for Google and AI search engines (schema.org CollegeOrUniversity).
// Values are placeholders until the content owner confirms them.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollegeOrUniversity",
  name: college.name,
  alternateName: college.shortName,
  url: siteUrl,
  logo: `${siteUrl}${college.logo.src}`,
  telephone: college.phone,
  email: college.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Placeholder",
    addressLocality: college.city,
    addressRegion: "Tamil Nadu",
    addressCountry: "IN",
  },
  sameAs: [],
};

export default function HomePage() {
  return (
    <>
      <PreviewBanner />
      <SiteHeader />
      <main id="main">
        <Hero />
        <AdmissionsBand />
        <Programmes />
        <WhySece />
        <Placements />
        <NewsAndEvents />
        <CampusLife />
      </main>
      <SiteFooter />
      <script
        type="application/ld+json"
        // JSON.stringify output with "<" escaped so the data block cannot close the script tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
