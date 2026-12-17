"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import { ChevronDown } from "./Icons";

const link = "text-[16px] font-medium text-ink-link transition-colors duration-200 hover:text-white";

/** One footer link group: a plain column from tablet up, a collapsible box on phones. */
export default function FooterLinks({ title, links }: { title: string; links: string[] }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      {/* tablet / desktop column */}
      <div className="max-tab:hidden">
        <h4 className="mt-[15px] mb-5 text-[18px] font-semibold">{title}</h4>
        <ul className="flex flex-col gap-[24.5px]">
          {links.map((l) => (
            <li key={l} className="leading-5">
              <a href="#" className={link}>
                {l}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* phone accordion */}
      <div className="overflow-hidden rounded-md border border-[#292f48] bg-[#1e243b] tab:hidden">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="flex h-[72px] w-full items-center justify-between pr-7 pl-[29px] text-left text-[17px] font-semibold transition-colors duration-200 hover:bg-white/[0.02]"
        >
          {title}
          <ChevronDown size={22}className={cn("transition-transform duration-300 ease-in-out", open && "rotate-180")} />
        </button>
        <div className={cn("grid transition-[grid-template-rows] duration-300 ease-in-out", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
          <ul className="flex min-h-0 flex-col gap-[22px] overflow-hidden px-[29px]">
            {links.map((l, i) => (
              <li key={l} className={cn("leading-5", i === links.length - 1 && "pb-[26px]")}>
                <a href="#" tabIndex={open ? undefined : -1} className={link}>
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
