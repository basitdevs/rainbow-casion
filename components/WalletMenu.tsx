"use client";

import { cn } from "@/lib/cn";
import { popover, useDropdown } from "@/lib/useDropdown";
import { ChevronDown, UsdCoinIcon, WalletIcon, WalletOutlineIcon } from "./Icons";

/* Snow decorations on the Wallet button: [left %, top px, size px, delay s] */
const FLAKES: [number, number, number, number][] = [
  [6, 21, 3, 0],
  [11, 31, 4, 1.1],
  [19, 15, 4, 0.4],
  [32, 21, 3, 1.8],
  [52, 21, 3, 0.7],
  [56, 37, 3, 2.1],
  [66, 21, 3, 1.4],
  [81, 15, 5, 0.2],
  [92, 25, 3, 1.6],
  [88, 37, 3, 0.9],
];

/** Balance pill + green Wallet button. The pill opens the balance popover. */
export default function WalletMenu({ balance = "$0.00" }: { balance?: string }) {
  const { open, toggle, ref, triggerRef } = useDropdown();

  return (
    <div ref={ref} className="relative flex flex-none items-center gap-[7px]">
      <button
        ref={triggerRef}
        type="button"
        onClick={toggle}
        aria-haspopup="dialog"
        aria-expanded={open}
        className={cn(
          "flex h-[60px] w-[119px] items-center justify-between rounded-lg pr-[18px] pl-[19px] text-[16px] font-medium tabular-nums transition-colors duration-200 max-tab:w-auto max-tab:gap-3 max-tab:px-4",
          open ? "bg-[#212749]" : "bg-[#262c52] hover:bg-[#2d345e]",
        )}
      >
        {balance}
        <ChevronDown
          size={22}
          className={cn("text-[#525984] transition-transform duration-300 ease-in-out", open && "rotate-180")}
        />
      </button>

      <button
        type="button"
        aria-label="Wallet"
        className="group relative flex h-[60px] w-[145px] items-center justify-center gap-[11px] overflow-hidden rounded-lg bg-[#3bbf57] text-[16px] font-medium transition duration-200 hover:bg-[#43cb60] active:scale-97 max-tab:w-[60px] desk:max-wide:w-[60px]"
      >
        {FLAKES.map(([x, y, s, d], i) => (
          <span
            key={i}
            aria-hidden
            className="pointer-events-none absolute animate-twinkle rounded-full bg-white/50"
            style={{ left: `${x}%`, top: y, width: s, height: s, animationDelay: `${d}s` }}
          />
        ))}
        <WalletIcon size={27} className="relative -mx-0.5 text-white transition-transform duration-200 group-hover:scale-108" />
        <span className="relative max-tab:hidden desk:max-wide:hidden">Wallet</span>
        {/* snow drift along the bottom edge */}
        <svg aria-hidden viewBox="0 0 145 8" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 h-[8px] w-full">
          <path
            d="M0 3.2c8-1.4 14 .9 22 .2s13-2.4 22-1.4 13 2.2 23 1.6 14-2.3 24-1.8 12 2.1 21 1.7 13-2 19-1.6 9 1.4 14 1.1V8H0Z"
            fill="#fff"
          />
        </svg>
      </button>

      {/* balance popover – anchored under the pill; full width on phones */}
      <div
        role="dialog"
        aria-label="Balance"
        className={cn(
          "absolute top-[calc(100%+10px)] left-0 z-50 w-[338px] rounded-lg border border-[#30354d] bg-top p-[10px] pb-[14px] shadow-[0_14px_30px_rgb(5_8_20/0.45)] transition-[opacity,translate,visibility] duration-200 ease-out",
          "max-tab:fixed max-tab:inset-x-5 max-tab:top-[95px] max-tab:w-auto",
          popover(open),
        )}
      >
        <div className="rounded-lg border border-win-2 bg-[#20413d] px-5 pt-5 pb-[22px]">
          <p className="text-[15px] leading-5 font-medium text-win">Primary Balance</p>
          <p className="mt-[11px] text-[18px] leading-[22px] font-medium tabular-nums">{balance}</p>
        </div>

        <div className="mx-[5px] mt-4 border-t border-[#292e47]" />

        <p className="flex h-[73px] items-center justify-center gap-2 text-[15px] font-medium">
          Displaying currency in
          <UsdCoinIcon size={21} className="ml-0.5" />
          USD
        </p>

        <button
          type="button"
          className="group mx-[5px] flex h-[60px] w-[calc(100%-10px)] items-center justify-center gap-3 rounded-lg border border-[#3d4563] border-t-[#525a74] border-b-[#283152] bg-[#3a446e] text-[16px] font-medium transition-colors duration-200 hover:bg-[#424d7a] active:scale-[0.99]"
        >
          <WalletOutlineIcon size={21} className="text-ink-4 transition-colors duration-200 group-hover:text-ink-2" />
          Wallet Settings
        </button>
      </div>
    </div>
  );
}
