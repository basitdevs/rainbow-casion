"use client";

import { cn } from "@/lib/cn";
import Logo from "./Logo";
import { ChatIcon, GiftIcon, SearchBoldIcon } from "./Icons";

const btn =
  "grid h-[60px] flex-none place-items-center rounded-lg bg-panel-2 text-[16px] font-medium text-white transition duration-200 ease-in-out hover:bg-panel-2-hover active:scale-97";
const iconBtn = cn(btn, "group w-[60px]");
const iconInner = "transition-transform duration-200 group-hover:scale-108";

/* Below the desktop breakpoint the menu, search and chat live in the bottom
   navigation, so the bar keeps only the logo, rewards and the auth buttons. */
export default function Topbar() {
  return (
    <header className="sticky top-0 z-40 h-[85px] border-b border-line bg-top">
      <div className="page-container flex h-full items-center justify-between">
        <a href="#" aria-label="Home" className="-ml-1.5 block flex-none transition-opacity hover:opacity-85">
          <Logo />
        </a>

        <div className="flex flex-none items-center gap-3">
          <button type="button" aria-label="Search" className={cn(iconBtn, "max-desk:hidden")}>
            <SearchBoldIcon size={26} className={iconInner} />
          </button>
          <button type="button" aria-label="Rewards" className={iconBtn}>
            <GiftIcon className={iconInner} />
          </button>
          <button type="button" className={cn(btn, "ml-px w-24 max-tab:ml-0 max-tab:w-auto max-tab:px-3")}>
            Login
          </button>
          <button
            type="button"
            className={cn(btn, "ml-2 w-[131px] bg-brand-2 hover:bg-brand-hover max-tab:-ml-[5px] max-tab:w-auto max-tab:px-3")}
          >
            Register
          </button>
          <button type="button" aria-label="Chat" className={cn(iconBtn, "max-desk:hidden")}>
            <ChatIcon className={iconInner} />
          </button>
        </div>
      </div>
    </header>
  );
}
