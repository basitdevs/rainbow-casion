"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/* Bottom navigation for phones and tablets (sidebar hidden): 80px bar, five
   equal columns, 22px icon over a 14px label, active item in blue with a
   bar along the bottom edge. */

const Svg = ({ children }: { children: ReactNode }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
    {children}
  </svg>
);

const MenuGlyph = () => (
  <Svg>
    <path d="M3 5.5h18M3 12h18M3 18.5h11" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
  </Svg>
);

const CherryGlyph = () => (
  <Svg>
    <path d="M7.6 13.4c.9-4.6 3.9-8.2 9.4-10.2M16.6 13.6c-.5-3.5-.2-6.9 1.2-10.4" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    <path d="M13.2 4.6c2.6-1.6 5.6-1 7 1.2-2.6 1.5-5.6 1-7-1.2Z" fill="currentColor" />
    <circle cx="6.8" cy="17.2" r="4.6" fill="currentColor" />
    <circle cx="17" cy="17.4" r="4.6" fill="currentColor" />
  </Svg>
);

const BallGlyph = () => (
  <Svg>
    <circle cx="12" cy="12" r="10" fill="currentColor" />
    <path
      d="M2.2 12h19.6M12 2v20M5 4.9c2.7 1.9 4.2 4.4 4.2 7.1S7.7 17.2 5 19.1M19 4.9c-2.7 1.9-4.2 4.4-4.2 7.1s1.5 5.2 4.2 7.1"
      stroke="#141931"
      strokeWidth="1.5"
    />
  </Svg>
);

const ChatGlyph = () => (
  <Svg>
    <path d="M9 2.6a6.4 6.4 0 0 0-5.7 9.3l-.9 3.6 3.6-1A6.4 6.4 0 1 0 9 2.6Z" fill="currentColor" />
    <path d="M15.4 8a6.6 6.6 0 0 1 5.9 9.6l.9 3.6-3.7-1A6.6 6.6 0 1 1 15.4 8Z" fill="currentColor" stroke="#141931" strokeWidth="1.8" />
  </Svg>
);

const SearchGlyph = () => (
  <Svg>
    <circle cx="10" cy="10" r="6.3" stroke="currentColor" strokeWidth="2.6" />
    <path d="m15 15 6 6" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
  </Svg>
);

type Props = { menuOpen: boolean; onMenu: () => void };

export default function BottomNav({ menuOpen, onMenu }: Props) {
  const items: { key: string; label: string; icon: ReactNode; onClick?: () => void; active?: boolean }[] = [
    { key: "menu", label: "Menu", icon: <MenuGlyph />, onClick: onMenu, active: menuOpen },
    { key: "casino", label: "Casino", icon: <CherryGlyph />, active: !menuOpen },
    { key: "sports", label: "Sports", icon: <BallGlyph /> },
    { key: "chat", label: "Chat", icon: <ChatGlyph /> },
    {
      key: "search",
      label: "Search",
      icon: <SearchGlyph />,
      onClick: () => window.dispatchEvent(new Event("open-search")),
    },
  ];

  return (
    <nav
      aria-label="Primary"
      className="fixed inset-x-0 bottom-0 z-55 grid h-20 grid-cols-5 border-t border-[#191e38] bg-[#141931] desk:hidden"
    >
      {items.map((it) => (
        <button
          key={it.key}
          type="button"
          onClick={it.onClick}
          aria-current={it.key === "casino" && it.active ? "page" : undefined}
          aria-expanded={it.key === "menu" ? menuOpen : undefined}
          className={cn(
            "group relative flex flex-col items-center gap-2 pt-[15px] text-[14px] font-medium transition-colors duration-200",
            it.active ? "text-[#2b9eff]" : "text-[#e3e4ee] hover:text-white",
          )}
        >
          <span className="grid size-[22px] place-items-center transition-transform duration-200 group-active:scale-90">{it.icon}</span>
          <span className="leading-[17px]">{it.label}</span>
          <span
            aria-hidden
            className={cn(
              "absolute inset-x-0 bottom-0 h-[3px] bg-[#2a99f7] transition-opacity duration-200",
              it.active ? "opacity-100" : "opacity-0",
            )}
          />
        </button>
      ))}
    </nav>
  );
}
