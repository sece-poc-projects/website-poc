"use client";

import { useId, useMemo, useState } from "react";
import Link from "next/link";
import type { FacultyCard } from "@/sanity/types";
import { Headshot } from "./Headshot";

const ALL = "all";

export function FacultyDirectory({ people }: { people: FacultyCard[] }) {
  const [dept, setDept] = useState(ALL);
  const [query, setQuery] = useState("");
  const searchId = useId();

  // Departments that have at least one faculty member, in the editors' sort order.
  const departments = useMemo(() => {
    const seen = new Map<string, { slug: string; label: string; order: number }>();
    for (const p of people) {
      if (p.department && !seen.has(p.department.slug)) {
        seen.set(p.department.slug, {
          slug: p.department.slug,
          label: p.department.shortName,
          order: p.department.sortOrder ?? 100,
        });
      }
    }
    return [...seen.values()].sort((a, b) => a.order - b.order);
  }, [people]);

  const q = query.trim().toLowerCase();
  const shown = people.filter(
    (p) =>
      (dept === ALL || p.department?.slug === dept) &&
      (!q ||
        p.name.toLowerCase().includes(q) ||
        (p.researchAreas ?? []).some((a) => a.toLowerCase().includes(q))),
  );

  const pill = (on: boolean) =>
    `min-h-11 rounded-full border-2 px-4 text-[0.95rem] font-bold transition-colors ${
      on ? "border-indigo bg-indigo text-white" : "border-rule bg-white text-ink hover:border-indigo"
    }`;

  return (
    <>
      <div className="mt-10 flex flex-wrap items-end justify-between gap-4 border-t-2 border-ink pt-6">
        <div className="flex w-full max-w-md flex-col gap-1.5">
          <label htmlFor={searchId} className="text-[0.95rem] font-bold">
            Search by name or research area
          </label>
          <input
            id={searchId}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="For example, machine learning"
            className="h-12 rounded-xl border-2 border-ink bg-white px-4 text-base"
          />
        </div>
        <div role="group" aria-label="Filter by department" className="flex flex-wrap gap-2">
          <button type="button" aria-pressed={dept === ALL} onClick={() => setDept(ALL)} className={pill(dept === ALL)}>
            All departments
          </button>
          {departments.map((d) => (
            <button
              key={d.slug}
              type="button"
              aria-pressed={dept === d.slug}
              onClick={() => setDept(d.slug)}
              className={pill(dept === d.slug)}
            >
              {d.label}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-5 text-[0.95rem] text-muted" role="status">
        Showing {shown.length} of {people.length} faculty members
      </p>

      {shown.length > 0 ? (
        <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
          {shown.map((p) => (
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
      ) : (
        <div className="mt-6 rounded-2xl bg-mist p-8">
          <p className="font-bold">No faculty match that search.</p>
          <p className="mt-1 text-muted">Try a shorter name or choose All departments.</p>
        </div>
      )}
    </>
  );
}
