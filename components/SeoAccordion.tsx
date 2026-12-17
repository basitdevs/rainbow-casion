"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import { BRAND } from "@/lib/data";
import { ChevronDown } from "./Icons";

export default function SeoAccordion() {
  const [open, setOpen] = useState(false);
  return (
    <section className="mb-[60px] rounded-lg border border-seo-border bg-seo transition-colors duration-200 hover:border-[#353a55]">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex h-[74px] w-full items-center justify-between pr-7 pl-[30px] text-left text-[17px] font-medium"
      >
        Crypto Casino
        <ChevronDown size={22} className={cn("transition-transform duration-300 ease-in-out", open && "rotate-180")} />
      </button>
      <div className={cn("grid transition-[grid-template-rows] duration-350 ease-in-out", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
        <div className={cn("min-h-0 overflow-hidden px-[30px] text-[15px] leading-[1.7] text-ink-2", open && "pb-[26px]")}>
          <h3 className="mt-1 mb-2 text-[18px] font-semibold text-white">Welcome to {BRAND.name}</h3>
          <p className="mb-4">
            Placeholder copy for the SEO block. Describe your casino, supported cryptocurrencies, game catalogue, rewards
            program and fairness model here.
          </p>
          <h3 className="mt-1 mb-2 text-[18px] font-semibold text-white">Fast deposits &amp; withdrawals</h3>
          <p>Explain payment methods, processing times and limits for your platform.</p>
        </div>
      </div>
    </section>
  );
}
