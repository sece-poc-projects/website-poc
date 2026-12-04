import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PortableText } from "@portabletext/react";
import { PreviewBanner, SiteFooter } from "@/components/HomeSections";
import { SiteHeader } from "@/components/SiteHeader";
import { AchievementTabs } from "@/components/faculty/AchievementTabs";
import { Headshot } from "@/components/faculty/Headshot";
import { getFacultyBySlug, getFacultySlugs } from "@/sanity/data";
import { urlFor } from "@/sanity/image";
import { siteUrl } from "@/lib/site";
import type { FacultyProfile } from "@/sanity/types";

// Placeholder param used only when no faculty exist yet; Cache Components needs at least one.
const PLACEHOLDER = "__placeholder__";

export async function generateStaticParams() {
  const slugs = await getFacultySlugs();
  return slugs.length ? slugs.map((slug) => ({ slug })) : [{ slug: PLACEHOLDER }];
}

export async function generateMetadata(props: PageProps<"/faculty/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const person = slug === PLACEHOLDER ? null : await getFacultyBySlug(slug);
  if (!person) return { title: "Faculty member not found" };
  const dept = person.department?.name;
  return {
    title: `${person.name}, ${person.designation} | SECE`,
    description: `${person.name}, ${person.designation}${dept ? `, Department of ${dept}` : ""}, Sri Eshwar College of Engineering.`,
    alternates: { canonical: `/faculty/${person.slug}` },
    openGraph: person.headshot?.asset
      ? { images: [{ url: urlFor(person.headshot).width(800).height(1000).url(), width: 800, height: 1000 }] }
      : undefined,
  };
}

export default function FacultyProfilePage(props: PageProps<"/faculty/[slug]">) {
  return (
    <>
      <PreviewBanner />
      <SiteHeader />
      <main id="main" className="shell pt-10 pb-24">
        <Link
          href="/faculty"
          className="inline-flex min-h-11 items-center gap-2 font-bold underline decoration-marigold decoration-2 underline-offset-4"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
          All faculty
        </Link>
        <Suspense fallback={<ProfileSkeleton />}>
          <ProfileDetails params={props.params} />
        </Suspense>
      </main>
      <SiteFooter />
    </>
  );
}

async function ProfileDetails({ params }: Pick<PageProps<"/faculty/[slug]">, "params">) {
  const { slug } = await params;
  const person = slug === PLACEHOLDER ? null : await getFacultyBySlug(slug);
  if (!person) notFound();

  const experience = [
    person.teachingExperienceYears != null ? `${person.teachingExperienceYears} years teaching` : null,
    person.industryExperienceYears ? `${person.industryExperienceYears} years industry` : null,
  ]
    .filter(Boolean)
    .join(", ");
  const profiles = [
    { label: "Google Scholar", href: person.googleScholarUrl },
    { label: "ORCID", href: person.orcidUrl },
    { label: "Scopus", href: person.scopusUrl },
  ].filter((p): p is { label: string; href: string } => Boolean(p.href));

  return (
    <article>
      <section className="mt-6 flex flex-wrap items-start gap-12">
        <div className="w-full max-w-[340px] min-w-[240px] flex-[0_1_340px]">
          <Headshot image={person.headshot} name={person.name} sizes="340px" className="rounded-3xl" priority />
        </div>

        <div className="min-w-0 flex-[999_1_520px]">
          {person.department && (
            <p className="font-bold text-indigo">Department of {person.department.name}</p>
          )}
          <h1 className="display-wide mt-2 text-[clamp(2.5rem,5vw,4.25rem)] leading-none">{person.name}</h1>
          <p className="mt-3 text-xl">{person.designation}</p>
          {person.qualifications && <p className="text-muted">{person.qualifications}</p>}

          <dl className="mt-7 max-w-2xl border-t-2 border-ink">
            {experience && <Row label="Experience">{experience}</Row>}
            {person.email && (
              <Row label="Email">
                <a href={`mailto:${person.email}`} className="text-ink underline decoration-marigold decoration-2 underline-offset-4">
                  {person.email}
                </a>
              </Row>
            )}
            {profiles.length > 0 && (
              <Row label="Research profiles">
                <span className="flex flex-wrap justify-end gap-4">
                  {profiles.map((p) => (
                    <a
                      key={p.label}
                      href={p.href}
                      rel="noopener noreferrer"
                      target="_blank"
                      className="text-ink underline decoration-marigold decoration-2 underline-offset-4"
                    >
                      {p.label}
                    </a>
                  ))}
                </span>
              </Row>
            )}
          </dl>

          {person.researchAreas && person.researchAreas.length > 0 && (
            <>
              <h2 className="mt-6 mb-2 font-sans text-[1.0625rem] font-bold">Research areas</h2>
              <ul className="flex flex-wrap gap-2">
                {person.researchAreas.map((a) => (
                  <li key={a} className="rounded-full bg-mist px-3.5 py-1.5 text-[0.95rem]">
                    {a}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </section>

      {person.bio && person.bio.length > 0 && (
        <Section id="biography" title="Biography">
          <div className="max-w-[68ch] space-y-4 [&_a]:underline [&_a]:decoration-marigold [&_a]:decoration-2 [&_ul]:list-disc [&_ul]:pl-5">
            <PortableText value={person.bio} />
          </div>
        </Section>
      )}

      {person.achievements && person.achievements.length > 0 && (
        <Section id="achievements" title="Achievements">
          <AchievementTabs items={person.achievements} />
        </Section>
      )}

      {person.coursesTaught && person.coursesTaught.length > 0 && (
        <Section id="courses" title="Courses taught">
          <ul className="grid list-disc gap-x-8 gap-y-2 pl-5 sm:grid-cols-2">
            {person.coursesTaught.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </Section>
      )}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd(person)).replace(/</g, "\\u003c") }}
      />
    </article>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex justify-between gap-4 border-b border-rule py-3">
      <dt className="font-bold">{label}</dt>
      <dd className="text-right text-muted">{children}</dd>
    </div>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="mt-16 flex flex-wrap gap-x-12 gap-y-6">
      <h2 id={id} className="heading-wide flex-[0_1_280px] text-4xl">
        {title}
      </h2>
      <div className="min-w-0 flex-[999_1_520px]">{children}</div>
    </section>
  );
}

function ProfileSkeleton() {
  return (
    <div className="mt-6 flex flex-wrap gap-12" aria-busy="true" aria-label="Loading profile">
      <div className="aspect-[4/5] w-full max-w-[340px] rounded-3xl bg-mist" />
      <div className="flex-1 space-y-4 pt-4">
        <div className="h-5 w-64 rounded bg-mist" />
        <div className="h-14 w-full max-w-xl rounded bg-mist" />
        <div className="h-5 w-48 rounded bg-mist" />
      </div>
    </div>
  );
}

// schema.org Person data helps Google and AI search connect the faculty member to the college.
function personJsonLd(p: FacultyProfile) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: p.name,
    jobTitle: p.designation,
    url: `${siteUrl}/faculty/${p.slug}`,
    ...(p.headshot?.asset ? { image: urlFor(p.headshot).width(800).height(1000).url() } : {}),
    ...(p.email ? { email: p.email } : {}),
    knowsAbout: p.researchAreas ?? undefined,
    sameAs: [p.googleScholarUrl, p.orcidUrl, p.scopusUrl].filter(Boolean),
    worksFor: {
      "@type": "CollegeOrUniversity",
      name: "Sri Eshwar College of Engineering",
      url: siteUrl,
      ...(p.department ? { department: { "@type": "Organization", name: `Department of ${p.department.name}` } } : {}),
    },
  };
}
