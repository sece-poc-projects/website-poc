import { PortableText, type PortableTextComponents } from "@portabletext/react";
import { Headshot } from "@/components/faculty/Headshot";
import type {
  CardGridSection,
  CtaSection,
  FacultyHighlightSection,
  FaqSection,
  HeroSection,
  ImageGallerySection,
  PageSection,
  RichTextSection,
  StatsSection,
} from "@/sanity/types";
import Link from "next/link";
import { SanityPicture } from "./SanityPicture";
import { SmartLink } from "./SmartLink";

type Level = "h1" | "h2";

// Renders a page's sections in order. Heading levels come from position, not from Sanity:
// on a Landing page the first Hero is the page's h1; every other section heading is h2.
export function PageSections({ sections, template }: { sections: PageSection[]; template: "standard" | "landing" }) {
  return (
    <>
      {sections.map((s, i) => {
        const level: Level = template === "landing" && i === 0 && s._type === "hero" ? "h1" : "h2";
        switch (s._type) {
          case "hero":
            return <Hero key={s._key} {...s} level={level} />;
          case "richText":
            return <RichText key={s._key} {...s} />;
          case "stats":
            return <Stats key={s._key} {...s} />;
          case "cardGrid":
            return <CardGrid key={s._key} {...s} />;
          case "imageGallery":
            return <ImageGallery key={s._key} {...s} />;
          case "faq":
            return <Faq key={s._key} {...s} />;
          case "cta":
            return <Cta key={s._key} {...s} />;
          case "facultyHighlight":
            return <FacultyHighlight key={s._key} {...s} />;
          default:
            // A section added in the Studio before the website knows it: skip it quietly.
            return null;
        }
      })}
    </>
  );
}

function SectionHeading({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <h2 className={`heading-wide text-4xl md:text-5xl ${className}`}>{children}</h2>;
}

function Buttons({ buttons, dark = false }: { buttons?: { _key?: string; label: string; href: string }[] | null; dark?: boolean }) {
  if (!buttons?.length) return null;
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      {buttons.map((b, i) => (
        <SmartLink
          key={b._key ?? b.href}
          href={b.href}
          className={`btn ${i === 0 ? (dark ? "btn-ink" : "btn-primary") : "btn-outline"}`}
        >
          {b.label}
        </SmartLink>
      ))}
    </div>
  );
}

function Hero({ heading, intro, image, buttons, level }: HeroSection & { level: Level }) {
  const H = level;
  return (
    <section className="pt-12 pb-16 md:pt-16 md:pb-20">
      <div className="shell grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        <div>
          <H
            className={`display-wide max-w-[16ch] ${
              level === "h1" ? "text-[clamp(2.6rem,6.4vw,6rem)]" : "text-[clamp(2.25rem,5vw,4.5rem)]"
            }`}
          >
            {heading}
          </H>
          {intro && <p className="mt-6 max-w-[48ch] text-lg md:text-xl">{intro}</p>}
          <Buttons buttons={buttons} />
        </div>
        {image?.asset && (
          <figure>
            <SanityPicture
              image={image}
              ratio={4 / 3}
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="rounded-t-[2rem]"
              priority={level === "h1"}
            />
            {image.caption && <figcaption className="mt-2 text-sm text-muted">{image.caption}</figcaption>}
          </figure>
        )}
      </div>
    </section>
  );
}

const richTextComponents: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p>{children}</p>,
    h3: ({ children }) => <h3 className="heading-wide pt-4 text-2xl">{children}</h3>,
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-marigold pl-5 text-xl leading-relaxed">{children}</blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => <ul className="list-disc space-y-2 pl-6">{children}</ul>,
    number: ({ children }) => <ol className="list-decimal space-y-2 pl-6">{children}</ol>,
  },
  marks: {
    link: ({ value, children }) => {
      const href = typeof value?.href === "string" ? value.href : "#";
      return (
        <SmartLink href={href} className="underline decoration-marigold decoration-2 underline-offset-4 hover:decoration-current">
          {children}
        </SmartLink>
      );
    },
  },
};

function RichText({ heading, body }: RichTextSection) {
  return (
    <section className="py-14 md:py-16">
      <div className="shell grid gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,18rem)_1fr]">
        <div>{heading && <SectionHeading className="!text-3xl md:!text-4xl">{heading}</SectionHeading>}</div>
        <div className="max-w-[68ch] space-y-4">
          <PortableText value={body} components={richTextComponents} />
        </div>
      </div>
    </section>
  );
}

// Full class names so Tailwind can find them.
const STAT_COLS: Record<number, string> = { 3: "lg:grid-cols-3", 4: "lg:grid-cols-4" };

function Stats({ heading, items, source }: StatsSection) {
  return (
    <section className="bg-indigo-deep py-16 text-white md:py-20">
      <div className="shell">
        {heading && <SectionHeading>{heading}</SectionHeading>}
        <dl
          className={`grid gap-px overflow-hidden rounded-2xl bg-white/20 sm:grid-cols-2 ${STAT_COLS[items.length] ?? ""} ${
            heading ? "mt-10" : ""
          }`}
        >
          {items.map((it) => (
            <div key={it._key} className="flex flex-col-reverse gap-2 bg-indigo-deep p-6">
              <dt className="text-base text-white/80">{it.label}</dt>
              <dd className="heading-wide text-4xl text-marigold md:text-5xl">{it.value}</dd>
            </div>
          ))}
        </dl>
        {source && <p className="mt-4 text-sm text-white/70">{source}</p>}
      </div>
    </section>
  );
}

function CardGrid({ heading, intro, cards }: CardGridSection) {
  return (
    <section className="bg-mist py-16 md:py-20">
      <div className="shell">
        {heading && <SectionHeading>{heading}</SectionHeading>}
        {intro && <p className="mt-4 max-w-[60ch] text-muted">{intro}</p>}
        <ul className={`grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 ${heading || intro ? "mt-10" : ""}`}>
          {cards.map((c) => (
            <li key={c._key} className="flex flex-col">
              {c.image?.asset && (
                <SanityPicture
                  image={c.image}
                  ratio={3 / 2}
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                  className="mb-5 rounded-2xl"
                />
              )}
              <h3 className="heading-wide text-2xl">{c.title}</h3>
              {c.body && <p className="mt-2 text-muted">{c.body}</p>}
              {c.link && (
                <SmartLink
                  href={c.link.href}
                  className="link-underline mt-4 inline-flex min-h-11 items-center self-start font-bold"
                >
                  {c.link.label}
                </SmartLink>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ImageGallery({ heading, images }: ImageGallerySection) {
  const [first, ...rest] = images;
  return (
    <section className="py-16 md:py-20">
      <div className="shell">
        {heading && <SectionHeading>{heading}</SectionHeading>}
        <div className={`grid gap-4 md:grid-cols-3 ${heading ? "mt-10" : ""}`}>
          {first?.asset && (
            <figure className="md:col-span-2 md:row-span-2">
              <SanityPicture image={first} ratio={4 / 3} sizes="(min-width: 768px) 64vw, 100vw" className="h-full rounded-2xl" />
              {first.caption && <figcaption className="mt-2 text-sm text-muted">{first.caption}</figcaption>}
            </figure>
          )}
          {rest.map((img) =>
            img.asset ? (
              <figure key={img._key}>
                <SanityPicture image={img} ratio={4 / 3} sizes="(min-width: 768px) 32vw, 100vw" className="rounded-2xl" />
                {img.caption && <figcaption className="mt-2 text-sm text-muted">{img.caption}</figcaption>}
              </figure>
            ) : null,
          )}
        </div>
      </div>
    </section>
  );
}

function Faq({ heading, items }: FaqSection) {
  // schema.org FAQPage data: lets Google and AI search answer these questions from the page.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: { "@type": "Answer", text: q.answer },
    })),
  };
  return (
    <section className="py-16 md:py-20">
      <div className="shell grid gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,18rem)_1fr]">
        <div>{heading && <SectionHeading className="!text-3xl md:!text-4xl">{heading}</SectionHeading>}</div>
        <div className="max-w-3xl border-t-2 border-ink">
          {items.map((q) => (
            <details key={q._key} className="group border-b border-rule">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-bold [&::-webkit-details-marker]:hidden">
                {q.question}
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  aria-hidden="true"
                  className="shrink-0 transition-transform group-open:rotate-45"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </summary>
              <p className="pb-5 whitespace-pre-line text-muted">{q.answer}</p>
            </details>
          ))}
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </section>
  );
}

function Cta({ heading, body, buttons, tone }: CtaSection) {
  const indigo = tone === "indigo";
  return (
    <section className={indigo ? "bg-indigo text-white" : "bg-marigold text-ink"}>
      <div className="shell grid gap-6 py-12 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-12">
        <div>
          <SectionHeading className="!text-3xl md:!text-4xl">{heading}</SectionHeading>
          {body && <p className={`mt-2 max-w-[60ch] ${indigo ? "text-white/85" : ""}`}>{body}</p>}
        </div>
        <div className="flex flex-wrap gap-3 [&>div]:mt-0">
          {indigo ? (
            <div className="flex flex-wrap gap-3">
              {buttons.map((b, i) => (
                <SmartLink
                  key={b._key ?? b.href}
                  href={b.href}
                  className={`btn ${i === 0 ? "bg-white text-ink hover:bg-marigold" : "btn-outline text-white hover:!bg-white hover:!text-ink"}`}
                >
                  {b.label}
                </SmartLink>
              ))}
            </div>
          ) : (
            <Buttons buttons={buttons} dark />
          )}
        </div>
      </div>
    </section>
  );
}

function FacultyHighlight({ heading, faculty: refs }: FacultyHighlightSection) {
  const faculty = (refs ?? []).filter((p): p is NonNullable<typeof p> => Boolean(p?.slug));
  if (!faculty.length) return null;
  return (
    <section className="py-16 md:py-20">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-4">
          {heading && <SectionHeading>{heading}</SectionHeading>}
          <Link href="/faculty" className="link-underline font-bold">
            All faculty
          </Link>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
          {faculty.map((p) => (
            <li key={p._id}>
              <Link href={`/faculty/${p.slug}`} className="group block">
                <Headshot
                  image={p.headshot}
                  name={p.name}
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 30vw, 46vw"
                  className="rounded-2xl"
                />
                <p className="mt-3.5 text-lg font-bold leading-snug group-hover:text-indigo group-hover:underline group-hover:decoration-marigold group-hover:decoration-2 group-hover:underline-offset-4">
                  {p.name}
                </p>
                <p className="text-[0.95rem] text-muted">{p.designation}</p>
                {p.department && <p className="text-[0.95rem] font-bold text-indigo">{p.department.shortName}</p>}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
