"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import { useCountdown } from "@/lib/useCountdown";
import Logo from "./Logo";
import UserMenu from "./UserMenu";
import WalletMenu from "./WalletMenu";
import { BoostIcon, ChatIcon, GiftIcon, SearchBoldIcon } from "./Icons";

const btn =
  "grid h-[60px] flex-none place-items-center rounded-lg bg-panel-2 text-[16px] font-medium text-white transition duration-200 ease-in-out hover:bg-panel-2-hover active:scale-97";
const iconBtn = cn(btn, "group w-[60px]");
const iconInner = "transition-transform duration-200 group-hover:scale-108";

/** Scrolls to and focuses the game search (same event as the bottom nav). */
const SearchButton = () => (
  <button
    type="button"
    aria-label="Search"
    onClick={() => window.dispatchEvent(new Event("open-search"))}
    className={cn(iconBtn, "max-desk:hidden")}
  >
    <SearchBoldIcon size={26} className={iconInner} />
  </button>
);

/** Deposit boost with a countdown to the daily reset. */
function Boost() {
  const left = useCountdown("23:58:58");
  return (
    <a
      href="#"
      className="group flex h-[60px] w-[153px] flex-none items-center gap-[9px] rounded-lg border border-[#534e53] bg-linear-to-b from-[#2b304d] to-[#313142] pl-3 transition-colors duration-200 hover:border-[#7a6a4a] max-xwide:hidden"
    >
      <BoostIcon size={33} className="flex-none transition-transform duration-200 group-hover:scale-106" />
      <span className="flex flex-col whitespace-nowrap">
        <strong className="bg-linear-to-b from-[#ffe08f] to-[#f6b425] bg-clip-text text-[16px] leading-[19px] font-bold text-transparent">
          15% Boost
        </strong>
        <span className="text-[16px] leading-[19px] font-semibold text-[#e2dff8] tabular-nums">{left}</span>
      </span>
    </a>
  );
}

/*
 * Logo · wallet · actions, spread with justify-between (the wallet group sits
 * in the free space between the logo and the actions, as in the reference).
 * Below the desktop breakpoint search and chat live in the bottom navigation.
 * Logged in by default; Logout swaps to the guest buttons and Login/Register
 * swap back.
 */
export default function Topbar() {
  const [loggedIn, setLoggedIn] = useState(true);
  const login = () => setLoggedIn(true);

  return (
    <header className="sticky top-0 z-40 h-[85px] border-b border-line bg-top">
      <div className="page-container flex h-full items-center justify-between gap-3">
        <a href="#" aria-label="Home" className="-ml-1.5 block flex-none transition-opacity hover:opacity-85">
          <Logo />
        </a>

        {loggedIn ? (
          <>
            <WalletMenu />
            <div className="flex flex-none items-center gap-3">
              <Boost />
              <SearchButton />
              <UserMenu onLogout={() => setLoggedIn(false)} />
              <button type="button" aria-label="Chat" className={cn(iconBtn, "max-desk:hidden")}>
                <ChatIcon className={iconInner} />
              </button>
            </div>
          </>
        ) : (
          <div className="flex flex-none items-center gap-3">
            <SearchButton />
            <button type="button" aria-label="Rewards" className={iconBtn}>
              <GiftIcon className={iconInner} />
            </button>
            <button type="button" onClick={login} className={cn(btn, "ml-px w-24 max-tab:ml-0 max-tab:w-auto max-tab:px-3")}>
              Login
            </button>
            <button
              type="button"
              onClick={login}
              className={cn(btn, "ml-2 w-[131px] bg-brand-2 hover:bg-brand-hover max-tab:-ml-[5px] max-tab:w-auto max-tab:px-3")}
            >
              Register
            </button>
            <button type="button" aria-label="Chat" className={cn(iconBtn, "max-desk:hidden")}>
              <ChatIcon className={iconInner} />
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
