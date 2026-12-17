"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { GridIcon, LiveIcon, OriginalsIcon, SearchIcon, SevenIcon } from "./Icons";

const tabs = [
  { key: "all", label: "All", icon: <GridIcon size={20} /> },
  { key: "slots", label: "Slots", icon: <SevenIcon size={20} /> },
  { key: "originals", label: "Originals", icon: <OriginalsIcon size={20} /> },
  { key: "live", label: "Live", icon: <LiveIcon size={18} /> },
];

/*
 * Tablet/desktop: search field + four equal tabs.
 * Phones: a square search button and a sideways-scrolling strip of 152px tabs
 * on one line; the button (or "Search" in the bottom bar) swaps the strip for
 * the search field until it is left empty.
 */
export default function SearchTabs() {
  const [active, setActive] = useState("all");
  const [searching, setSearching] = useState(false);
  const section = useRef<HTMLElement>(null);
  const input = useRef<HTMLInputElement>(null);

  const openSearch = () => {
    setSearching(true);
    requestAnimationFrame(() => input.current?.focus());
  };

  useEffect(() => {
    const onOpen = () => {
      section.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      setSearching(true);
      requestAnimationFrame(() => input.current?.focus({ preventScroll: true }));
    };
    window.addEventListener("open-search", onOpen);
    return () => window.removeEventListener("open-search", onOpen);
  }, []);

  return (
    <section ref={section} className="border-b border-line-2 py-[30px] max-tab:py-[29px]">
      <div className="page-container flex gap-3 tab:grid tab:gap-3.5 desk:grid-cols-[1fr_560px] xwide:grid-cols-[1fr_652px]">
        <button
          type="button"
          aria-label="Search"
          onClick={openSearch}
          className={cn(
            "grid size-[60px] flex-none place-items-center rounded-lg bg-panel-2 text-ink-5 transition-colors duration-200 hover:bg-panel-2-hover hover:text-[#a4a9c7] tab:hidden",
            searching && "hidden",
          )}
        >
          <SearchIcon size={22} />
        </button>
        <label
          className={cn(
            "flex h-[60px] min-w-0 flex-1 cursor-text items-center gap-[13px] rounded-lg border border-panel-border bg-panel px-[18px] text-ink-5 transition duration-200 focus-within:border-brand focus-within:shadow-[0_0_0_3px_rgb(12_131_228/0.15)]",
            !searching && "max-tab:hidden",
          )}
        >
          <SearchIcon size={22} />
          <input
            ref={input}
            type="text"
            placeholder="Search"
            onBlur={(e) => !e.target.value && setSearching(false)}
            className="min-w-0 flex-1 bg-transparent text-[16px] font-medium text-white outline-none placeholder:text-[#82839d]"
          />
        </label>
        <div
          role="tablist"
          className={cn(
            "flex h-[60px] min-w-0 flex-1 overflow-x-auto rounded-lg border border-[#1d223e] bg-panel p-[5px] scrollbar-none tab:grid tab:grid-cols-4 tab:overflow-visible",
            searching && "max-tab:hidden",
          )}
        >
          {tabs.map((t) => {
            const on = active === t.key;
            return (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setActive(t.key)}
                className={cn(
                  "group flex w-[152px] flex-none items-center justify-center gap-3 rounded-md text-[16px] font-medium transition-colors duration-200 tab:w-auto",
                  on ? "bg-brand shadow-[inset_0_1px_0_rgb(255_255_255/0.35)]" : "hover:bg-white/[0.04]",
                )}
              >
                <span className={cn("grid place-items-center transition-colors duration-200", on ? "text-white" : "text-ink-5 group-hover:text-[#a4a9c7]")}>
                  {t.icon}
                </span>
                {t.label}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
