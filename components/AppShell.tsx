"use client";

import { useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import BottomNav from "./BottomNav";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { HeadsetIcon } from "./Icons";

export default function AppShell({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggle = () => {
    if (window.matchMedia("(max-width: 1099px)").matches) setMobileOpen((v) => !v);
    else setCollapsed((v) => !v);
  };

  return (
    <div className="min-h-screen max-desk:pb-20">
      <Sidebar collapsed={collapsed} mobileOpen={mobileOpen} onToggle={toggle} />
      {mobileOpen && (
        <div
          className="fixed inset-0 z-45 animate-fade-in bg-[rgb(5_8_20/0.6)] desk:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}
      <div
        className={cn(
          "min-w-0 transition-[margin] duration-300 ease-in-out",
          collapsed ? "desk:ml-[94px]" : "desk:ml-[313px]",
        )}
      >
        <Topbar />
        {children}
      </div>
      <BottomNav menuOpen={mobileOpen} onMenu={() => setMobileOpen((v) => !v)} />
      {/* desktop: bottom right; phones/tablets: flush with the left edge, above the
          bottom bar and below the drawer overlay */}
      <button
        type="button"
        aria-label="Live support"
        className="fixed right-[34px] bottom-6 z-60 grid size-14 place-items-center rounded-full bg-support text-white shadow-[0_6px_18px_rgb(0_119_219/0.35)] transition duration-200 hover:scale-106 hover:bg-support-hover max-desk:right-auto max-desk:bottom-[104px] max-desk:left-0 max-desk:z-44"
      >
        <HeadsetIcon />
      </button>
    </div>
  );
}
