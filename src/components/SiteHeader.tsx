"use client";

import { useEffect, useId, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { college, mainNav, utilityLinks } from "@/content/home";
import { Picture } from "./Picture";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const pathname = usePathname();
  const isCurrent = (href: string) => href !== "/" && !href.startsWith("/#") && pathname.startsWith(href);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="relative z-30 bg-white">
      <div className="bg-ink text-white">
        <div className="shell flex min-h-10 items-center justify-between gap-4 text-sm">
          <p className="py-2">
            <a href={`tel:${college.phone.replace(/\s/g, "")}`} className="hover:underline">
              {college.phone}
            </a>
            <span className="mx-3 text-white/40" aria-hidden="true">|</span>
            <a href={`mailto:${college.email}`} className="hover:underline">
              {college.email}
            </a>
          </p>
          <nav aria-label="Quick links" className="hidden md:block">
            <ul className="flex gap-6">
              {utilityLinks.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="hover:underline">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <div className="border-b border-rule">
        <div className="shell flex min-h-20 items-center justify-between gap-6">
          <Link href="/" aria-label={`${college.name} home`} className="shrink-0">
            <Picture img={college.logo} sizes="220px" className="h-12 w-auto" priority />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-7 font-bold">
              {mainNav.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    aria-current={isCurrent(item.href) ? "page" : undefined}
                    className="py-2 text-[1rem] hover:text-indigo hover:underline hover:decoration-marigold hover:decoration-2 hover:underline-offset-8 aria-[current=page]:text-indigo aria-[current=page]:underline aria-[current=page]:decoration-marigold aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/#admissions" className="btn btn-primary hidden sm:inline-flex">
              Apply now
            </Link>
            <button
              type="button"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-ink lg:hidden"
              aria-expanded={open}
              aria-controls={menuId}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
              <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
                {open ? (
                  <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="2.2" />
                ) : (
                  <path d="M2 5h16M2 10h16M2 15h16" stroke="currentColor" strokeWidth="2.2" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div
        id={menuId}
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-rule bg-white shadow-lg lg:hidden"
      >
        <nav aria-label="Mobile" className="shell py-4">
          <ul className="divide-y divide-rule">
            {mainNav.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-lg font-bold"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            {utilityLinks.map((l) => (
              <li key={l.label}>
                <a href={l.href} className="block py-3 text-muted">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <Link href="/#admissions" onClick={() => setOpen(false)} className="btn btn-primary mt-4 w-full">
            Apply now
          </Link>
        </nav>
      </div>
    </header>
  );
}
