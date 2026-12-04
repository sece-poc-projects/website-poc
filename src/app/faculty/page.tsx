import type { Metadata } from "next";
import Link from "next/link";
import { PreviewBanner, SiteFooter } from "@/components/HomeSections";
import { SiteHeader } from "@/components/SiteHeader";
import { FacultyDirectory } from "@/components/faculty/FacultyDirectory";
import { getFacultyList } from "@/sanity/data";

export const metadata: Metadata = {
  title: "Faculty | Sri Eshwar College of Engineering, Coimbatore",
  description:
    "Meet the faculty of Sri Eshwar College of Engineering: departments, designations and research areas.",
  alternates: { canonical: "/faculty" },
};

export default async function FacultyPage() {
  const people = await getFacultyList();

  return (
    <>
      <PreviewBanner />
      <SiteHeader />
      <main id="main" className="shell pt-12 pb-24 md:pt-14">
        <nav aria-label="Breadcrumb" className="text-[0.95rem] text-muted">
          <Link href="/" className="hover:underline">
            Home
          </Link>
          <span className="mx-2" aria-hidden="true">
            /
          </span>
          <span aria-current="page">Faculty</span>
        </nav>
        <h1 className="display-wide mt-3 max-w-[14ch] text-[clamp(2.75rem,6vw,5.25rem)]">Our faculty</h1>
        <p className="mt-5 max-w-[60ch] text-lg md:text-xl">
          Placeholder: one line on who teaches at SECE, their research areas and industry experience.
        </p>
        <FacultyDirectory people={people} />
      </main>
      <SiteFooter />
    </>
  );
}
