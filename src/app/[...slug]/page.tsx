import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PreviewBanner, SiteFooter } from "@/components/HomeSections";
import { SiteHeader } from "@/components/SiteHeader";
import { PageSections } from "@/components/sections/Sections";
import { getPage, getPageSlugs } from "@/sanity/data";
import { urlFor } from "@/sanity/image";

// Every page built in Sanity Studio (Pages) is served here: /about, /admissions/fees, …
// Fixed routes such as /faculty take priority over this catch-all.

const PLACEHOLDER = "__placeholder__";

export async function generateStaticParams() {
  const slugs = await getPageSlugs();
  return slugs.length ? slugs.map((s) => ({ slug: s.split("/") })) : [{ slug: [PLACEHOLDER] }];
}

export async function generateMetadata(props: PageProps<"/[...slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const path = slug.join("/");
  const page = path === PLACEHOLDER ? null : await getPage(path);
  if (!page) return { title: "Page not found" };
  return {
    title: `${page.seo.title} | Sri Eshwar College of Engineering`,
    description: page.seo.description || undefined,
    alternates: { canonical: `/${page.slug}` },
    ...(page.seo.noIndex ? { robots: { index: false, follow: false } } : {}),
    openGraph: page.seo.image?.asset
      ? { images: [{ url: urlFor(page.seo.image).width(1200).height(630).url(), width: 1200, height: 630 }] }
      : undefined,
  };
}

export default function BuiltPage(props: PageProps<"/[...slug]">) {
  return (
    <>
      <PreviewBanner />
      <SiteHeader />
      <main id="main">
        <Suspense fallback={<div className="shell min-h-[60vh] py-16" aria-busy="true" />}>
          <PageBody params={props.params} />
        </Suspense>
      </main>
      <SiteFooter />
    </>
  );
}

async function PageBody({ params }: Pick<PageProps<"/[...slug]">, "params">) {
  const { slug } = await params;
  const path = slug.join("/");
  const page = path === PLACEHOLDER ? null : await getPage(path);
  if (!page) notFound();

  const sections = page.sections ?? [];
  const startsWithHero = sections[0]?._type === "hero";

  return (
    <>
      {page.template === "standard" ? (
        <header className="shell pt-12 md:pt-14">
          <nav aria-label="Breadcrumb" className="text-[0.95rem] text-muted">
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <span className="mx-2" aria-hidden="true">
              /
            </span>
            <span aria-current="page">{page.title}</span>
          </nav>
          <h1 className="display-wide mt-3 max-w-[18ch] text-[clamp(2.75rem,6vw,5.25rem)]">{page.title}</h1>
          {page.intro && <p className="mt-5 max-w-[60ch] text-lg md:text-xl">{page.intro}</p>}
        </header>
      ) : (
        // Landing pages lead with their first section; keep one h1 for screen readers and search.
        !startsWithHero && <h1 className="sr-only">{page.title}</h1>
      )}
      {sections.length > 0 ? (
        <PageSections sections={sections} template={page.template} />
      ) : (
        <div className="shell py-16 text-muted">This page has no sections yet.</div>
      )}
    </>
  );
}
