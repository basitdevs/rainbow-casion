"use client";

import { useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { originals } from "@/lib/data";
import {
  BallIcon,
  BlogIcon,
  CherryIcon,
  ChevronDown,
  CrownIcon,
  GlobeIcon,
  HistoryIcon,
  LaurelIcon,
  LiveIcon,
  MenuIcon,
  OriginalGlyph,
  OriginalsIcon,
  PromoIcon,
  RewardsIcon,
  SevenIcon,
  ShowIcon,
  SparkleIcon,
  StarIcon,
  SupportIcon,
  TargetIcon,
  TicketIcon,
  TreeIcon,
  TrophyIcon,
  WreathIcon,
} from "./Icons";

/** Time left until the next UTC midnight, as HH:MM:SS. */
function useCountdown(initial: string) {
  const [value, setValue] = useState(initial);
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const end = new Date(now);
      end.setUTCHours(24, 0, 0, 0);
      const s = Math.max(0, Math.floor((end.getTime() - now.getTime()) / 1000));
      const pad = (n: number) => String(n).padStart(2, "0");
      setValue(`${pad(Math.floor(s / 3600))}:${pad(Math.floor((s % 3600) / 60))}:${pad(s % 60)}`);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return value;
}

/** Hidden while the rail is collapsed (desktop only). */
const label = "collapsed:hidden";
/** Only shown while the rail is collapsed (desktop only). */
const railOnly = "hidden collapsed:flex";

function Accordion({ icon, title, open, onToggle, children }: { icon: ReactNode; title: string; open: boolean; onToggle: () => void; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-lg border border-panel-3-border bg-panel-4 collapsed:rounded-none collapsed:border-0 collapsed:bg-transparent">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        title={title}
        className="group relative flex h-12 w-full items-center gap-[11px] overflow-hidden bg-panel-3 pr-2.5 pl-[19px] text-left text-[16px] font-medium whitespace-nowrap transition-colors duration-200 hover:bg-panel-3-hover collapsed:h-[60px] collapsed:justify-center collapsed:bg-transparent collapsed:p-0 collapsed:hover:bg-transparent"
      >
        {/* same quick light sweep as the menu button, softer for the wider bar */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 w-28 bg-linear-to-r from-transparent via-white/[0.14] to-transparent opacity-0 group-hover:animate-shine-wide collapsed:hidden"
        />
        <span className="grid w-[22px] flex-none place-items-center transition-colors duration-200 collapsed:w-auto collapsed:text-icon collapsed:group-hover:text-white">
          {icon}
        </span>
        <span className={cn("flex-1", label)}>{title}</span>
        <span className="grid size-8 flex-none place-items-center rounded-md border border-chev-border bg-chev text-[#e4e6f2] transition-colors duration-200 group-hover:bg-chev-hover group-hover:text-white collapsed:hidden">
          <ChevronDown size={14} className={cn("transition-transform duration-300 ease-in-out", open && "rotate-180")} />
        </span>
      </button>
      <div
        className={cn(
          "grid transition-[grid-template-rows] duration-300 ease-in-out collapsed:hidden",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className={cn("min-h-0 overflow-hidden", open && "pb-1.5")}>{children}</div>
      </div>
    </div>
  );
}

/** Plain icon + label row used inside the accordions. */
function SubLink({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <a
      href="#"
      className="group flex h-[52px] items-center gap-3 px-[19px] text-[16px] font-medium whitespace-nowrap transition-colors duration-200 hover:bg-white/[0.04]"
    >
      <span className="grid w-[22px] flex-none place-items-center text-icon transition-colors duration-200 group-hover:text-white">{icon}</span>
      {children}
    </a>
  );
}

const tagBase =
  "flex-none rounded-[5px] border border-b-[2.5px] px-2 py-[2px] text-[13px] leading-[18px] font-extrabold tracking-[0.5px] italic bg-tag collapsed:hidden";
const raceTag = cn(tagBase, "border-race font-mono tabular-nums shadow-[0_0_6px_rgb(182_240_90/0.3)]");

/** Main nav row: icon + text; icon-only when the rail is collapsed. */
function NavLink({ icon, text, active = false, trailing }: { icon: ReactNode; text: string; active?: boolean; trailing?: ReactNode }) {
  return (
    <a
      href="#"
      title={text}
      className="group flex h-[53px] items-center gap-[8px] px-[32px] text-[16px] font-medium whitespace-nowrap transition-colors duration-200 hover:bg-white/[0.04] collapsed:h-14 collapsed:justify-center collapsed:px-0 collapsed:hover:bg-transparent"
    >
      <span
        className={cn(
          "grid size-[26px] flex-none place-items-center transition duration-200 group-hover:scale-108 group-hover:text-white",
          active ? "text-icon-active" : "text-icon",
        )}
      >
        {icon}
      </span>
      <span className={cn("flex-1", label)}>{text}</span>
      {trailing && <span className={cn("text-icon", label)}>{trailing}</span>}
    </a>
  );
}

type Props = { collapsed: boolean; mobileOpen: boolean; onToggle: () => void };

export default function Sidebar({ collapsed, mobileOpen, onToggle }: Props) {
  const [mode, setMode] = useState<"casino" | "sports">("casino");
  const [open, setOpen] = useState<Record<string, boolean>>({ casino: false, originals: false, promotions: true });
  const timer = useCountdown("07:51:14");
  const toggle = (k: string) => setOpen((o) => ({ ...o, [k]: !o[k] }));

  /* Event rows light up from the bottom edge on hover (green advent, gold raffle). */
  const eventRow =
    "group/ev relative flex h-[91px] items-center gap-2 overflow-hidden border-b border-line-3 pr-[13px] pl-[22px] collapsed:justify-center collapsed:p-0";
  const eventGlow = "pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 ease-in-out group-hover/ev:opacity-100";
  const eventTitle =
    "text-[18px] font-extrabold tracking-[0.2px] italic text-shadow-[0_0_10px_rgb(255_255_255/0.35),0_2px_4px_rgb(0_0_0/0.4)]";

  const pool = (k: string, v: string, extra = "") => (
    <a
      key={k}
      href="#"
      className={cn("group/pool relative flex flex-col items-center justify-center gap-0.5 overflow-hidden", extra)}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(48%_70%_at_50%_100%,rgb(255_255_255/0.16),transparent)] opacity-0 transition-opacity duration-300 group-hover/pool:opacity-100"
      />
      <WreathIcon className="pointer-events-none absolute top-[17px] left-1/2 h-[46px] w-[70px] -translate-x-1/2 text-white/[0.07]" />
      <small className="relative text-[10px] font-bold tracking-[0.3px] text-ink-pool italic">{k}</small>
      <strong className="relative text-[15px] font-extrabold italic">{v}</strong>
    </a>
  );

  return (
    <aside
      data-collapsed={collapsed}
      className={cn(
        /* below desktop the drawer stops above the bottom navigation */
        "fixed inset-y-0 left-0 z-50 flex w-[313px] flex-col overflow-hidden border-r border-edge bg-side transition-[width,translate] duration-300 ease-in-out max-desk:bottom-20",
        "collapsed:w-[94px]",
        mobileOpen ? "max-desk:translate-x-0 max-desk:shadow-[10px_0_30px_rgb(0_0_0/0.4)]" : "max-desk:-translate-x-full",
      )}
    >
      {/* header */}
      <div className="flex h-[85px] flex-none items-center gap-[27px] border-b border-line bg-top pr-[13px] pl-[28px] collapsed:justify-center collapsed:p-0">
        {/* hover: a soft pill appears behind the icon and a light sweeps across it once */}
        <button type="button" onClick={onToggle} aria-label="Toggle sidebar" className="group/menu relative grid size-7 flex-none place-items-center">
          <span
            aria-hidden
            className="pointer-events-none absolute -inset-2 overflow-hidden rounded-lg transition-colors duration-200 group-hover/menu:bg-white/[0.07] group-active/menu:bg-white/[0.1]"
          >
            <span className="absolute inset-y-0 left-0 w-[45%] bg-linear-to-r from-transparent via-white/45 to-transparent opacity-0 group-hover/menu:animate-shine" />
          </span>
          <MenuIcon className="relative transition-transform duration-200 group-hover/menu:scale-105 group-active/menu:scale-95" />
        </button>
        <div className="grid h-[60px] min-w-0 flex-1 grid-cols-[100px_1fr] rounded-lg border border-panel-2-border bg-panel-2 p-[5px] collapsed:hidden">
          {(["casino", "sports"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={cn(
                "relative overflow-hidden rounded-md text-[16px] font-medium capitalize transition-colors duration-200",
                mode === m ? "bg-brand shadow-[inset_0_1px_0_rgb(255_255_255/0.45)]" : "hover:bg-white/5",
              )}
            >
              {mode === m && <CherryIcon size={44} className="absolute -bottom-3 -left-1 -rotate-6 text-white/20" />}
              <span className="relative">{m}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="scrollbar-none flex-1 overflow-x-hidden overflow-y-auto">
        {/* collapsed rail: vertical casino / sports switch */}
        <div className={cn(railOnly, "h-[140px] items-center justify-center border-b border-line-3")}>
          <div className="flex h-[100px] w-[50px] flex-col gap-1 rounded-lg border border-panel-2-border bg-panel-2 p-1">
            {(["casino", "sports"] as const).map((m) => (
              <button
                key={m}
                type="button"
                title={m === "casino" ? "Casino" : "Sports"}
                onClick={() => setMode(m)}
                className={cn(
                  "grid flex-1 place-items-center rounded-md transition-colors duration-200",
                  mode === m ? "bg-brand-2 text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.35)]" : "text-[#3c4260] hover:text-icon",
                )}
              >
                {m === "casino" ? <CherryIcon size={22} /> : <BallIcon size={22} />}
              </button>
            ))}
          </div>
        </div>

        {/* collapsed rail: prize pool */}
        <div className={cn(railOnly, "h-[76px] flex-col border-b border-line-3")}>{pool("MONTHLY", "$1M", "h-full")}</div>

        {/* seasonal + raffle */}
        <a href="#" className={cn(eventRow, "collapsed:h-[75px] collapsed:border-b-0")}>
          <span
            aria-hidden
            className={cn(eventGlow, "bg-[radial-gradient(58%_72%_at_50%_100%,rgb(10_180_95/0.42),transparent)]")}
          />
          <TreeIcon className="relative size-11 flex-none drop-shadow-[0_0_8px_rgb(255_255_255/0.18)] collapsed:size-[40px]" />
          <span className="relative flex min-w-0 flex-1 flex-col gap-0.5 whitespace-nowrap collapsed:hidden">
            <strong className={eventTitle}>CHRISTMAS</strong>
            <em className="text-[13px] font-extrabold text-advent text-shadow-[0_0_10px_rgb(19_189_154/0.55)]">ADVENT CALENDAR</em>
          </span>
        </a>
        <a href="#" className={cn(eventRow, "collapsed:h-[76px]")}>
          <span
            aria-hidden
            className={cn(eventGlow, "bg-[radial-gradient(52%_72%_at_50%_100%,rgb(214_160_12/0.55),transparent)]")}
          />
          <TicketIcon className="relative size-11 flex-none drop-shadow-[0_0_8px_rgb(255_196_60/0.35)] collapsed:size-[46px]" />
          <span className="relative flex min-w-0 flex-1 flex-col gap-0.5 whitespace-nowrap collapsed:hidden">
            <strong className={eventTitle}>$20,000</strong>
            <em className="text-[13px] font-extrabold text-raffle text-shadow-[0_0_10px_rgb(255_210_63/0.5)]">WEEKLY RAFFLE</em>
          </span>
          <span className="relative grid h-[30px] min-w-12 flex-none place-items-center rounded-md border-[1.5px] border-b-[3px] border-raffle bg-raffle-bg text-[14px] font-extrabold italic shadow-[0_0_10px_rgb(255_210_63/0.22)] collapsed:hidden">
            3d
          </span>
        </a>

        {/* prize pools */}
        <div className="grid h-[62px] grid-cols-3 border-b border-line-3 collapsed:hidden">
          {pool("DAILY", "$25K")}
          {pool("WEEKLY", "$100K")}
          {pool("MONTHLY", "$1M")}
        </div>

        {/* main links */}
        <nav className="border-b border-line-3 py-2.5 collapsed:py-2">
          <NavLink icon={<CrownIcon size={26} />} text="Home" active />
          <NavLink icon={<StarIcon size={26} />} text="Favorites" />
          <NavLink icon={<HistoryIcon size={26} />} text="Recently Played" />
          <NavLink icon={<SparkleIcon size={26} />} text="New Releases" />
        </nav>

        {/* accordions */}
        <div className="flex flex-col gap-2.5 border-b border-line-3 p-[13px] collapsed:gap-0 collapsed:px-0 collapsed:pt-2 collapsed:pb-2">
          <Accordion icon={<CherryIcon size={24} />} title="Casino" open={open.casino} onToggle={() => toggle("casino")}>
            <SubLink icon={<SevenIcon size={20} />}>Slots</SubLink>
            <SubLink icon={<LiveIcon size={20} />}>Live Casino</SubLink>
            <SubLink icon={<ShowIcon size={20} />}>Game Shows</SubLink>
            <SubLink icon={<SparkleIcon size={20} />}>New Releases</SubLink>
          </Accordion>

          <Accordion icon={<OriginalsIcon size={22} />} title="Originals" open={open.originals} onToggle={() => toggle("originals")}>
            {originals.map((o) => (
              <SubLink key={o.title} icon={<OriginalGlyph name={o.icon} size={20} />}>
                {o.title}
              </SubLink>
            ))}
          </Accordion>

          <Accordion icon={<PromoIcon size={24} />} title="Promotions" open={open.promotions} onToggle={() => toggle("promotions")}>
            <a href="#" className="flex h-[54px] items-center gap-2.5 pr-5 pl-[17px] transition-colors duration-200 hover:bg-white/[0.04]">
              <TrophyIcon className="size-9 flex-none drop-shadow-[0_0_6px_rgb(162_107_255/0.45)]" />
              <strong className="flex-1 text-[16px] font-bold">VIP</strong>
              <span className={cn(tagBase, "border-vip shadow-[0_0_6px_rgb(162_107_255/0.45)]")}>EXCLUSIVE</span>
            </a>
            {(
              [
                ["$25K", "Daily Race", timer],
                ["$100K", "Weekly Race", "2d"],
                ["$1M", "Monthly Race", "15d"],
              ] as const
            ).map(([amount, name, left]) => (
              <a key={name} href="#" className="flex h-[65px] items-center gap-2.5 pr-5 pl-[17px] transition-colors duration-200 hover:bg-white/[0.04]">
                <LaurelIcon className="size-9 flex-none" />
                <span className="flex flex-1 flex-col whitespace-nowrap">
                  <strong className="text-[16px] leading-5 font-bold">{amount}</strong>
                  <small className="text-[15px] leading-5 font-medium text-ink-race">{name}</small>
                </span>
                <span className={raceTag}>{left}</span>
              </a>
            ))}
            <SubLink icon={<TargetIcon size={22} />}>Challenges</SubLink>
            <SubLink icon={<PromoIcon size={22} />}>Promotions</SubLink>
          </Accordion>
        </div>

        {/* secondary links */}
        <nav className="py-2.5 collapsed:py-2">
          <NavLink icon={<RewardsIcon size={22} />} text="Rewards" />
          <NavLink icon={<BlogIcon size={22} />} text="Blog" />
          <NavLink icon={<SupportIcon size={22} />} text="Live Support" />
          <NavLink icon={<GlobeIcon size={22} />} text="Language: English" trailing={<ChevronDown size={14} />} />
        </nav>
      </div>
    </aside>
  );
}
