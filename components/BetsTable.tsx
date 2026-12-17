"use client";

import { useEffect, useRef, useState } from "react";
import { betGames, betsSeed, betUsers, type Bet, type Rank } from "@/lib/data";
import { cn } from "@/lib/cn";
import LiveDot from "./LiveDot";
import { ArrowDown, ArrowUp, DiceGameIcon, HexGameIcon, PlinkoGameIcon, RankIcon, SevenGradIcon } from "./Icons";

const GameIcon = ({ b }: { b: Bet }) =>
  b.kind === "slot" ? (
    <SevenGradIcon size={22} />
  ) : b.game === "Dice" ? (
    <DiceGameIcon size={22} />
  ) : b.game === "Plinko" ? (
    <PlinkoGameIcon size={22} />
  ) : (
    <HexGameIcon size={22} />
  );

const money = (n: number) => `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const trunc = (s: string, n: number) => (s.length > n ? `${s.slice(0, n)}...` : s);
const ranks: Rank[] = ["gold", "gold", "gold", "diamond", "silver", "ruby", "bronze"];

function randomBet(id: number): Bet {
  const g = betGames[Math.floor(Math.random() * betGames.length)];
  const roll = Math.random();
  const multiplier = roll < 0.6 ? 0 : roll < 0.85 ? Math.round(Math.random() * 300) / 100 : Math.round(Math.random() * 2000) / 100;
  const big = Math.random() < 0.15;
  return {
    id,
    game: g.game,
    kind: g.kind,
    user: betUsers[Math.floor(Math.random() * betUsers.length)],
    rank: ranks[Math.floor(Math.random() * ranks.length)],
    amount: Math.round((big ? 20 + Math.random() * 400 : 0.1 + Math.random() * 6) * 100) / 100,
    multiplier,
  };
}

const ROWS = 10;

export default function BetsTable() {
  const [tab, setTab] = useState<"all" | "high">("all");
  const [live, setLive] = useState(true);
  const [bets, setBets] = useState<Bet[]>(betsSeed);
  const nextId = useRef(betsSeed.length + 1);
  const [fresh, setFresh] = useState<number | null>(null);

  useEffect(() => {
    if (!live) return;
    let t: ReturnType<typeof setTimeout>;
    const loop = () => {
      const b = randomBet(nextId.current++);
      setBets((prev) => [b, ...prev].slice(0, 60));
      setFresh(b.id);
      t = setTimeout(loop, 900 + Math.random() * 1400);
    };
    t = setTimeout(loop, 1200);
    return () => clearTimeout(t);
  }, [live]);

  const rows = (tab === "high" ? bets.filter((b) => b.amount >= 10) : bets).slice(0, ROWS);

  const tabBtn = (on: boolean) =>
    cn(
      "rounded-md text-[16px] font-medium transition-colors duration-200 max-tab:text-[15px]",
      on ? "bg-brand text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.35)]" : "text-ink-2 hover:text-white",
    );
  const row =
    "grid items-center rounded-lg border border-transparent px-[19px] text-[16px] font-medium grid-cols-[1.3fr_1fr_1fr_1fr_1fr] @min-[1300px]:grid-cols-[1fr_284px_284px_284px_1fr] @max-[640px]:grid-cols-[minmax(0,1fr)_auto] @max-[640px]:gap-3";
  const center = "flex items-center justify-center text-center";
  const right = "flex items-center justify-end gap-3 text-right";

  return (
    <section>
      {/* phones: tabs at their own width, "Live Bets" on the line below */}
      <div className="mb-[38px] flex items-center justify-between max-tab:flex-col max-tab:items-start max-tab:gap-5">
        <div className="flex h-[60px] rounded-lg border border-panel-border bg-panel p-[5px]">
          <button type="button" className={cn(tabBtn(tab === "all"), "w-[138px] max-tab:w-[134px]")} onClick={() => setTab("all")}>
            All Bets
          </button>
          <button type="button" className={cn(tabBtn(tab === "high"), "w-[160px] max-tab:w-[152px]")} onClick={() => setTab("high")}>
            High Rollers
          </button>
          <button
            type="button"
            disabled
            title="Log in to see your bets"
            className="w-[140px] cursor-not-allowed rounded-md text-[16px] font-medium text-ink-disabled max-tab:w-[137px] max-tab:text-[15px]"
          >
            My Bets
          </button>
        </div>
        <label className="flex cursor-pointer items-center gap-2 text-[18px] font-medium select-none max-tab:text-[17px]">
          <LiveDot />
          Live Bets
          <input type="checkbox" className="peer sr-only" checked={live} onChange={(e) => setLive(e.target.checked)} />
          <span className="relative ml-1.5 h-[31px] w-[55px] rounded-full bg-chev transition-colors duration-250 peer-checked:bg-brand-2 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#2e97ee] after:absolute after:top-1 after:left-1 after:size-[23px] after:rounded-full after:bg-white after:transition-transform after:duration-250 after:content-[''] peer-checked:after:translate-x-6" />
        </label>
      </div>

      <div className="@container rounded-xl bg-table px-5 pt-1 pb-5">
        <div className={cn(row, "h-[72px] text-ink-2")}>
          <div>Game</div>
          <div className={cn(center, "@max-[640px]:hidden")}>User</div>
          <div className={cn(center, "@max-[640px]:hidden")}>Bet Amount</div>
          <div className={cn(center, "@max-[640px]:hidden")}>Multiplier</div>
          <div className={right}>Payout</div>
        </div>
        <div>
          {rows.map((b, i) => {
            const payout = b.amount * b.multiplier;
            const win = b.multiplier >= 1;
            return (
              <div
                key={b.id}
                className={cn(
                  row,
                  "mb-[5.5px] h-[62px] overflow-hidden transition-opacity duration-200 last:opacity-30",
                  i % 2 === 0 ? "border-row-border bg-row hover:bg-row-hover" : "hover:bg-white/[0.025]",
                  b.id === fresh && "animate-row-in",
                )}
              >
                <div className="flex min-w-0 items-center gap-2.5 whitespace-nowrap">
                  <GameIcon b={b} />
                  <span className="font-semibold">{trunc(b.game, 15)}</span>
                </div>
                <div className={cn(center, "gap-1.5 whitespace-nowrap text-ink-2 @max-[640px]:hidden")}>
                  {b.rank !== "none" && <RankIcon rank={b.rank} size={24} />}
                  <span>{b.user === "Hidden" ? "Hidden" : trunc(b.user, 4)}</span>
                </div>
                <div className={cn(center, "font-semibold @max-[640px]:hidden")}>{money(b.amount)}</div>
                <div className={cn(center, "@max-[640px]:hidden")}>{`${b.multiplier.toFixed(4).replace(/(\.\d\d\d*?)0+$/, "$1")}x`}</div>
                <div className={cn(right, "whitespace-nowrap", win ? "text-win-2" : "text-ink-2")}>
                  <span>{money(payout)}</span>
                  <span
                    className={cn(
                      "grid size-[34px] place-items-center rounded-md border border-btn-border transition-colors duration-200",
                      win ? "text-win-2" : "text-ink-arrow",
                    )}
                  >
                    {win ? <ArrowUp size={18} /> : <ArrowDown size={18} />}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
