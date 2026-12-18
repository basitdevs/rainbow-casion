"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { popover, useDropdown } from "@/lib/useDropdown";
import {
  BellIcon,
  ChevronDown,
  GearIcon,
  GiftIcon,
  GiftSmallIcon,
  LinkIcon,
  LockIcon,
  LogoutIcon,
  ReceiptIcon,
  ShieldTickIcon,
  SpadeIcon,
  UserIcon,
} from "./Icons";

const ITEMS: { label: string; icon: ReactNode }[] = [
  { label: "Profile", icon: <UserIcon size={19} /> },
  { label: "Bets", icon: <SpadeIcon size={18} /> },
  { label: "Transactions", icon: <ReceiptIcon size={19} /> },
  { label: "Affiliates", icon: <LinkIcon size={18} /> },
  { label: "Verification", icon: <ShieldTickIcon size={18} /> },
  { label: "Vault", icon: <LockIcon size={18} /> },
  { label: "Rewards", icon: <GiftSmallIcon size={19} /> },
  { label: "Settings", icon: <GearIcon size={21} /> },
];

const slot = "group grid h-full w-[60px] place-items-center max-tab:hidden";
const slotInner = "transition-transform duration-200 group-hover:scale-108";

const row =
  "flex h-[45px] w-full items-center gap-[13px] px-6 text-left text-[16px] font-medium whitespace-nowrap transition-colors duration-150 hover:bg-white/[0.05] focus-visible:bg-white/[0.05] focus-visible:outline-none";
const rowIcon = "grid w-[19px] flex-none place-items-center";

/** Rewards, notifications and the account menu, in one rounded group. */
export default function UserMenu({ onLogout }: { onLogout: () => void }) {
  const { open, toggle, close, ref, triggerRef } = useDropdown();

  return (
    <div
      ref={ref}
      className="relative flex h-[62px] flex-none items-center rounded-lg border border-[#33395c] bg-panel-2"
    >
      <button type="button" aria-label="Rewards" className={slot}>
        <GiftIcon size={30} className={slotInner} />
      </button>
      <button type="button" aria-label="Notifications" className={slot}>
        <BellIcon size={29} className={slotInner} />
      </button>

      <button
        ref={triggerRef}
        type="button"
        onClick={toggle}
        aria-label="Account menu"
        aria-haspopup="menu"
        aria-expanded={open}
        className="group flex h-full items-center gap-[7px] pr-[10px] pl-2.5"
      >
        <span
          className={cn(
            "grid size-10 place-items-center rounded-full border transition-colors duration-200",
            open ? "border-[#3d4468] bg-[#2a2f52]" : "border-[#33395c] bg-[#2a2f52] group-hover:bg-[#2f3560]",
          )}
        >
          <UserIcon size={17} className="text-white" />
        </span>
        <ChevronDown
          size={16}
          className={cn(
            "text-[#888ba8] transition-[rotate,color] duration-300 ease-in-out group-hover:text-white",
            open && "rotate-180",
          )}
        />
      </button>

      <div
        role="menu"
        aria-label="Account"
        className={cn(
          "absolute top-[calc(100%+10px)] right-[6px] z-50 w-[213px] rounded-lg border border-[#3c4264] bg-[#262c52] py-2 shadow-[0_14px_30px_rgb(5_8_20/0.45)] transition-[opacity,translate,visibility] duration-200 ease-out",
          popover(open),
        )}
      >
        {ITEMS.map((it) => (
          <a key={it.label} href="#" role="menuitem" onClick={close} className={row}>
            <span className={rowIcon}>{it.icon}</span>
            {it.label}
          </a>
        ))}
        <button
          type="button"
          role="menuitem"
          onClick={() => {
            close();
            onLogout();
          }}
          className={row}
        >
          <span className={rowIcon}>
            <LogoutIcon size={18} />
          </span>
          Logout
        </button>
      </div>
    </div>
  );
}
