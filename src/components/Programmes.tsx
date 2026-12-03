"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { programmes } from "@/content/home";

// Accessible tabs (WAI-ARIA pattern): arrow keys, Home and End move between tabs.
export function Programmes() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const focusTab = (i: number) => {
    const n = (i + programmes.length) % programmes.length;
    setActive(n);
    tabs.current[n]?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    if (e.key === "ArrowRight") focusTab(i + 1);
    else if (e.key === "ArrowLeft") focusTab(i - 1);
    else if (e.key === "Home") focusTab(0);
    else if (e.key === "End") focusTab(programmes.length - 1);
    else return;
    e.preventDefault();
  };

  return (
    <section id="programmes" aria-labelledby="programmes-heading" className="py-20 md:py-28">
      <div className="shell grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-16">
        <div>
          <h2 id="programmes-heading" className="heading-wide text-4xl md:text-5xl">
            Programmes
          </h2>
          <p className="mt-4 max-w-[34ch] text-muted">
            Placeholder: a short line on how many programmes the college offers and how to choose.
          </p>
          <div
            role="tablist"
            aria-label="Programme level"
            className="mt-8 flex w-full rounded-full bg-mist p-1 sm:inline-flex sm:w-auto lg:flex lg:w-full lg:flex-col lg:rounded-2xl"
          >
            {programmes.map((p, i) => (
              <button
                key={p.id}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                role="tab"
                id={`tab-${p.id}`}
                aria-selected={active === i}
                aria-controls={`panel-${p.id}`}
                tabIndex={active === i ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className={`flex-1 rounded-full px-3 py-2.5 text-center text-base font-bold sm:flex-none sm:px-5 lg:text-left lg:text-lg transition-colors lg:rounded-xl lg:px-5 lg:py-3.5 ${
                  active === i ? "bg-indigo text-white" : "text-ink hover:bg-white"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {programmes.map((p, i) => (
          <div
            key={p.id}
            role="tabpanel"
            id={`panel-${p.id}`}
            aria-labelledby={`tab-${p.id}`}
            hidden={active !== i}
            tabIndex={0}
          >
            <p className="mb-6 max-w-[60ch] text-muted">{p.intro}</p>
            <ul className="border-t-2 border-ink">
              {p.items.map((item) => (
                <li key={item.name} className="border-b border-rule">
                  <a
                    href="#"
                    className="group flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                  >
                    <span className="text-lg font-bold group-hover:text-indigo group-hover:underline group-hover:decoration-marigold group-hover:decoration-2 group-hover:underline-offset-4">
                      {item.name}
                    </span>
                    <span className="shrink-0 text-base text-muted">{item.duration}</span>
                  </a>
                </li>
              ))}
            </ul>
            <a href="#" className="link-underline mt-6 inline-block font-bold">
              View all {p.label.toLowerCase()} programmes
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
