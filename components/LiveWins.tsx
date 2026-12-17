"use client";

import { useEffect, useRef, useState } from "react";
import { liveWinGames, liveWinsSeed, type Rank } from "@/lib/data";
import { cn } from "@/lib/cn";
import { GameCard, OriginalCard } from "./GameCard";
import LiveDot from "./LiveDot";
import { RankIcon } from "./Icons";

type Win = { id: number; game: number; user: string; hidden: boolean; amount: number; rank: Rank };

const names = ["Wtimmy", "Majin_7", "Millz", "Bluefin", "kaco91", "0xa8f3", "Kolvax", "Boldie", "Orphic", "spc3r", "schwaz", "Rebel88"];
const ranks: Rank[] = ["gold", "gold", "gold", "silver", "ruby", "ruby", "none"];

const fmt = (n: number) => `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export default function LiveWins() {
  const [wins, setWins] = useState<Win[]>(() => liveWinsSeed.map((w, i) => ({ ...w, id: i })));
  const nextId = useRef(liveWinsSeed.length);
  const paused = useRef(false);
  const [hover, setHover] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      if (paused.current) return;
      const hidden = Math.random() < 0.35;
      const w: Win = {
        id: nextId.current++,
        game: Math.floor(Math.random() * liveWinGames.length),
        user: hidden ? "" : names[Math.floor(Math.random() * names.length)],
        hidden,
        amount: Math.round(Math.random() ** 3 * 9000) / 100 + 0.1,
        rank: ranks[Math.floor(Math.random() * ranks.length)],
      };
      setWins((prev) => [w, ...prev].slice(0, 24));
    }, 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="border-b border-line-2 pt-[31px] pb-[37px] max-tab:pb-[35px]">
      <div
        className="page-container relative"
        onMouseEnter={() => ((paused.current = true), setHover(true))}
        onMouseLeave={() => ((paused.current = false), setHover(false))}
      >
        {/* hovering the strip pauses it – the live dot turns into a pause glyph */}
        <div className="absolute top-0 left-0 z-3 flex h-[38px] items-center gap-[7px] rounded-lg bg-live-tag pr-3 pl-[13px] text-[15px] font-medium shadow-[0_4px_10px_rgb(0_0_0/0.25)]">
          {hover ? (
            <svg viewBox="0 0 12 12" className="size-3 text-ink-2" aria-label="Paused">
              <rect x="1.5" y="1" width="3" height="10" rx="1" fill="currentColor" />
              <rect x="7.5" y="1" width="3" height="10" rx="1" fill="currentColor" />
            </svg>
          ) : (
            <LiveDot />
          )}
          Live Wins
        </div>
        <div className="flex gap-[13px] overflow-hidden pt-[3px]">
          {wins.map((w) => {
            const g = liveWinGames[w.game];
            return (
              <a
                href="#"
                key={w.id}
                className={cn("group flex w-[110px] flex-[0_0_110px] flex-col items-center", w.id >= liveWinsSeed.length && "animate-win-in")}
              >
                <div className="h-[148px] w-[110px] overflow-hidden rounded-md transition duration-250 ease-in-out group-hover:-translate-y-1 group-hover:shadow-[0_10px_18px_-6px_rgb(0_0_0/0.55)] [&>*]:size-full [&>*]:aspect-auto!">
                  {g.kind === "original" ? <OriginalCard game={g.game} asStatic /> : <GameCard game={g.game} asStatic />}
                </div>
                <div className="mt-[11px] flex max-w-full items-center gap-2 text-[15px] font-medium">
                  {w.rank !== "none" && <RankIcon rank={w.rank} size={24} />}
                  <span className={cn("whitespace-nowrap", w.hidden && "text-ink-4")}>
                    {w.hidden ? "Hidden" : w.user.length > 4 ? `${w.user.slice(0, 4)}...` : w.user}
                  </span>
                </div>
                <div className="mt-[7px] text-[16px] font-semibold text-win">{fmt(w.amount)}</div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
