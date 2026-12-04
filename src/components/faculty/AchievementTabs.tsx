"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import type { Achievement, AchievementKind } from "@/sanity/types";

const LABELS: Record<AchievementKind, string> = {
  award: "Awards",
  patent: "Patents",
  publication: "Publications",
  grant: "Funded projects",
};
const ORDER: AchievementKind[] = ["award", "patent", "publication", "grant"];

export function AchievementTabs({ items }: { items: Achievement[] }) {
  const kinds = ORDER.filter((k) => items.some((i) => i.kind === k));
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  if (kinds.length === 0) return null;
  const current = kinds[Math.min(active, kinds.length - 1)];

  const focusTab = (i: number) => {
    const n = (i + kinds.length) % kinds.length;
    setActive(n);
    tabs.current[n]?.focus();
  };
  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    if (e.key === "ArrowRight") focusTab(i + 1);
    else if (e.key === "ArrowLeft") focusTab(i - 1);
    else if (e.key === "Home") focusTab(0);
    else if (e.key === "End") focusTab(kinds.length - 1);
    else return;
    e.preventDefault();
  };

  return (
    <div>
      <div role="tablist" aria-label="Achievement type" className="flex flex-wrap gap-2">
        {kinds.map((k, i) => {
          const on = k === current;
          return (
            <button
              key={k}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`ach-tab-${k}`}
              aria-selected={on}
              aria-controls={`ach-panel-${k}`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={`min-h-11 rounded-full border-2 px-4 text-[0.95rem] font-bold ${
                on ? "border-indigo bg-indigo text-white" : "border-rule bg-white text-ink hover:border-indigo"
              }`}
            >
              {LABELS[k]} ({items.filter((x) => x.kind === k).length})
            </button>
          );
        })}
      </div>
      <ul
        role="tabpanel"
        id={`ach-panel-${current}`}
        aria-labelledby={`ach-tab-${current}`}
        tabIndex={0}
        className="mt-5 border-t-2 border-ink"
      >
        {items
          .filter((x) => x.kind === current)
          .map((x) => (
            <li key={x._key} className="flex gap-6 border-b border-rule py-4">
              <span className="heading-wide w-14 shrink-0 text-indigo">{x.year}</span>
              <span className="min-w-0">
                <span className="block font-bold">
                  {x.link ? (
                    <a href={x.link} className="hover:underline" rel="noopener noreferrer" target="_blank">
                      {x.title}
                    </a>
                  ) : (
                    x.title
                  )}
                </span>
                {x.detail && <span className="block text-[0.95rem] text-muted">{x.detail}</span>}
              </span>
            </li>
          ))}
      </ul>
    </div>
  );
}
