import {
  admissions,
  campusLife,
  college,
  events,
  footer,
  hero,
  news,
  placements,
  why,
} from "@/content/home";
import { Picture } from "./Picture";

const fmtLong = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Asia/Kolkata",
});
const fmtDay = new Intl.DateTimeFormat("en-IN", { day: "2-digit", timeZone: "Asia/Kolkata" });
const fmtMonth = new Intl.DateTimeFormat("en-IN", { month: "short", timeZone: "Asia/Kolkata" });
const toDate = (iso: string) => new Date(`${iso}T00:00:00+05:30`);

export function PreviewBanner() {
  return (
    <div role="note" className="bg-marigold-soft text-ink">
      <p className="shell py-2 text-center text-sm font-bold">
        Proof of concept preview with dummy content and placeholder images. This is not the live
        college website.
      </p>
    </div>
  );
}

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" id="about" className="pt-12 md:pt-20">
      <div className="shell">
        <h1 id="hero-heading" className="display-wide max-w-[16ch] text-[clamp(2.6rem,7.2vw,6.75rem)]">
          {hero.heading}
        </h1>

        <div className="mt-10 grid gap-10 md:mt-14 lg:grid-cols-[minmax(0,26rem)_1fr] lg:gap-14">
          <div className="flex flex-col">
            <p className="max-w-[46ch] text-lg md:text-xl">{hero.body}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={hero.primaryCta.href} className="btn btn-primary">
                {hero.primaryCta.label}
              </a>
              <a href={hero.secondaryCta.href} className="btn btn-outline">
                {hero.secondaryCta.label}
              </a>
            </div>

            <dl className="mt-10 border-t-2 border-ink lg:mt-auto">
              {hero.facts.map((f) => (
                <div key={f.label} className="flex justify-between gap-4 border-b border-rule py-3 text-base">
                  <dt className="font-bold">{f.label}</dt>
                  <dd className="text-right text-muted">{f.detail}</dd>
                </div>
              ))}
            </dl>
          </div>

          <Picture
            img={hero.image}
            priority
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="aspect-[16/11] h-auto w-full rounded-t-[2rem] object-cover"
          />
        </div>
      </div>
    </section>
  );
}

export function AdmissionsBand() {
  return (
    <section id="admissions" aria-labelledby="admissions-heading" className="bg-marigold">
      <div className="shell grid gap-6 py-10 md:py-12 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-12">
        <div>
          <h2 id="admissions-heading" className="heading-wide text-3xl md:text-4xl">
            {admissions.heading}
          </h2>
          <p className="mt-2 max-w-[60ch]">{admissions.body}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          {admissions.actions.map((a) => (
            <a key={a.label} href={a.href} className={`btn ${a.primary ? "btn-ink" : "btn-outline"}`}>
              {a.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhySece() {
  return (
    <section aria-labelledby="why-heading" className="bg-mist py-20 md:py-28">
      <div className="shell">
        <h2 id="why-heading" className="heading-wide max-w-[20ch] text-4xl md:text-5xl">
          {why.heading}
        </h2>
        <ul className="mt-12 grid gap-x-10 gap-y-14 md:grid-cols-2">
          {why.items.map((item) => (
            <li key={item.title}>
              <Picture
                img={item.image}
                sizes="(min-width: 768px) 45vw, 100vw"
                className="aspect-[4/3] h-auto w-full rounded-2xl object-cover"
              />
              <h3 className="heading-wide mt-5 text-2xl">{item.title}</h3>
              <p className="mt-2 max-w-[52ch] text-muted">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Placements() {
  return (
    <section
      id="placements"
      aria-labelledby="placements-heading"
      className="bg-indigo-deep py-20 text-white md:py-28"
    >
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,26rem)_1fr] lg:gap-16">
          <div>
            <h2 id="placements-heading" className="heading-wide text-4xl md:text-5xl">
              {placements.heading}
            </h2>
            <p className="mt-4 max-w-[44ch] text-white/85">{placements.body}</p>
            <a href={placements.cta.href} className="btn btn-outline mt-8 text-white hover:!bg-white hover:!text-ink">
              {placements.cta.label}
            </a>
          </div>
          <dl className="grid gap-px self-start overflow-hidden rounded-2xl bg-white/20 sm:grid-cols-3">
            {placements.figures.map((f) => (
              <div key={f.label} className="flex flex-col-reverse gap-2 bg-indigo-deep p-6">
                <dt className="text-base text-white/80">{f.label}</dt>
                <dd className="heading-wide text-4xl text-marigold md:text-5xl">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <h3 className="mt-16 text-lg font-bold">Recruiters who hired from the last batch (placeholder logos)</h3>
        <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {placements.recruiters.map((r) => (
            <li key={r.src} className="overflow-hidden rounded-xl bg-white">
              <Picture img={r} sizes="200px" className="h-auto w-full" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function NewsAndEvents() {
  return (
    <section id="news" aria-label="News and events" className="py-20 md:py-28">
      <div className="shell grid gap-16 lg:grid-cols-[1fr_minmax(0,24rem)]">
        <div>
          <div className="flex items-end justify-between gap-4">
            <h2 className="heading-wide text-4xl md:text-5xl">{news.heading}</h2>
            <a href="#" className="link-underline font-bold">
              All news
            </a>
          </div>
          <ul className="mt-10 grid gap-10 md:grid-cols-3 md:gap-6">
            {news.items.map((n) => (
              <li key={n.title}>
                <article>
                  <Picture
                    img={n.image}
                    sizes="(min-width: 768px) 22vw, 100vw"
                    className="aspect-[3/2] h-auto w-full rounded-xl object-cover"
                  />
                  <time dateTime={n.date} className="mt-4 block text-sm text-muted">
                    {fmtLong.format(toDate(n.date))}
                  </time>
                  <h3 className="mt-1 text-lg font-bold leading-snug">
                    <a href={n.href} className="hover:text-indigo hover:underline">
                      {n.title}
                    </a>
                  </h3>
                  <p className="mt-1 text-base text-muted">{n.summary}</p>
                </article>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="heading-wide text-3xl md:text-4xl">{events.heading}</h2>
          <ul className="mt-8 border-t-2 border-ink">
            {events.items.map((e) => {
              const d = toDate(e.date);
              return (
                <li key={e.title} className="flex gap-5 border-b border-rule py-4">
                  <time
                    dateTime={e.date}
                    className="flex w-16 shrink-0 flex-col items-center justify-center rounded-xl bg-mist py-2"
                  >
                    <span className="heading-wide text-2xl leading-none">{fmtDay.format(d)}</span>
                    <span className="text-sm text-muted">{fmtMonth.format(d)}</span>
                  </time>
                  <div>
                    <p className="font-bold leading-snug">{e.title}</p>
                    <p className="text-base text-muted">{e.place}</p>
                  </div>
                </li>
              );
            })}
          </ul>
          <a href="#" className="link-underline mt-6 inline-block font-bold">
            All events
          </a>
        </div>
      </div>
    </section>
  );
}

export function CampusLife() {
  const [big, ...rest] = campusLife.images;
  return (
    <section id="campus-life" aria-labelledby="campus-heading" className="bg-mist py-20 md:py-28">
      <div className="shell">
        <h2 id="campus-heading" className="heading-wide text-4xl md:text-5xl">
          {campusLife.heading}
        </h2>
        <p className="mt-4 max-w-[60ch] text-muted">{campusLife.body}</p>

        <div className="mt-12 grid gap-4 md:grid-cols-3 md:grid-rows-2">
          <Picture
            img={big}
            sizes="(min-width: 768px) 33vw, 100vw"
            className="h-full w-full rounded-2xl object-cover md:row-span-2"
          />
          {rest.map((img) => (
            <Picture
              key={img.src}
              img={img}
              sizes="(min-width: 768px) 33vw, 100vw"
              className="aspect-[3/2] h-auto w-full rounded-2xl object-cover"
            />
          ))}
          <figure className="flex flex-col justify-between rounded-2xl bg-white p-6">
            <blockquote className="text-lg leading-relaxed">“{campusLife.quote.text}”</blockquote>
            <figcaption className="mt-6 flex items-center gap-4">
              <Picture img={campusLife.quote.image} sizes="56px" className="h-14 w-14 rounded-full object-cover" />
              <span>
                <span className="block font-bold">{campusLife.quote.name}</span>
                <span className="block text-sm text-muted">{campusLife.quote.role}</span>
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-ink text-white">
      <div className="shell grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <p className="heading-wide text-2xl">{college.name}</p>
          <address className="mt-4 not-italic text-white/80">
            {college.address}
            <br />
            <a href={`tel:${college.phone.replace(/\s/g, "")}`} className="hover:underline">
              {college.phone}
            </a>
            <br />
            <a href={`mailto:${college.email}`} className="hover:underline">
              {college.email}
            </a>
          </address>
        </div>
        {footer.groups.map((g) => (
          <nav key={g.heading} aria-label={g.heading}>
            <h2 className="text-lg font-bold text-marigold">{g.heading}</h2>
            <ul className="mt-4 space-y-2 text-white/85">
              {g.links.map((l) => (
                <li key={l}>
                  <a href="#" className="hover:text-white hover:underline">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-white/15">
        <p className="shell py-5 text-sm text-white/70">
          © {college.name}. Placeholder footer text.
        </p>
      </div>
    </footer>
  );
}
