import type { ReactNode } from "react";
import AppShell from "@/components/AppShell";
import { cn } from "@/lib/cn";
import Banners from "@/components/Banners";
import BetsTable from "@/components/BetsTable";
import Footer from "@/components/Footer";
import { GameCard, OriginalCard } from "@/components/GameCard";
import GameRow from "@/components/GameRow";
import { LiveIcon, OriginalsIcon, ProviderIcon, SevenIcon, ShowIcon, SparkleIcon } from "@/components/Icons";
import LiveWins from "@/components/LiveWins";
import SearchTabs from "@/components/SearchTabs";
import SeoAccordion from "@/components/SeoAccordion";
import {
  engineGames,
  gameShows,
  liveTables,
  newReleases,
  originals,
  providers,
  recommendedSlots,
  trendingSlots,
  type Game,
  type Provider,
} from "@/lib/data";

function FlameIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden>
      <path
        d="M12 2c1 4 5 5.5 5 11a5 5 0 0 1-10 0c0-2.4 1.2-3.6 2.2-4.6.2 1.6.8 2.6 1.8 3.1C10.6 8.2 11.4 5 12 2Z"
        fill="currentColor"
      />
    </svg>
  );
}

function EngineIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden>
      <path d="M12 3a9 9 0 1 0 9 9h-3a6 6 0 1 1-6-6V3Z" fill="currentColor" />
      <path d="M14 3.3A9 9 0 0 1 20.7 10H14V3.3Z" fill="currentColor" opacity=".6" />
    </svg>
  );
}

/** Typographic stand-ins for provider logos */
const providerStyle: Record<Provider["style"], string> = {
  script: "font-script text-[26px]",
  badge: "rounded-full border-[1.5px] border-white px-2.5 py-1.5 text-[10px] font-extrabold",
  block: "-skew-x-6 bg-white px-2 py-0.5 text-[22px] font-black text-[#1a1f3c]",
  stencil: "text-[20px] font-black tracking-[1px] italic",
  arrow: "text-[20px] font-bold before:mr-0.5 before:content-['❯']",
  small: "text-[13px] font-semibold",
  spaced: "text-[15px] font-medium tracking-[4px]",
  graffiti: "-rotate-4 text-[26px] font-black italic text-shadow-[2px_2px_0_#000]",
};

const slotRows: { title: string; icon: ReactNode; games: Game[] }[] = [
  { title: "Recommended Slots", icon: <SevenIcon />, games: recommendedSlots },
  { title: "Trending Slots", icon: <FlameIcon />, games: trendingSlots },
  { title: "Engine", icon: <EngineIcon />, games: engineGames },
  { title: "New Releases", icon: <SparkleIcon />, games: newReleases },
  { title: "Recommended Live Table Games", icon: <LiveIcon />, games: liveTables },
  { title: "Recommended Game Shows", icon: <ShowIcon />, games: gameShows },
];

export default function Home() {
  return (
    <AppShell>
      <Banners />
      <LiveWins />
      <SearchTabs />

      <main className="page-container pt-[60px] pb-[60px]">
        <GameRow icon={<OriginalsIcon />} title="Originals">
          {originals.map((g) => (
            <OriginalCard key={g.title} game={g} />
          ))}
        </GameRow>

        {slotRows.map((r) => (
          <GameRow key={r.title} icon={r.icon} title={r.title}>
            {r.games.map((g, i) => (
              <GameCard key={`${g.title}-${i}`} game={g} />
            ))}
          </GameRow>
        ))}

        <GameRow icon={<ProviderIcon />} title="Providers">
          {providers.map((p) => (
            <a
              href="#"
              key={p.name}
              className="group grid h-[84px] place-items-center overflow-hidden rounded-md bg-tile transition duration-250 ease-in-out hover:-translate-y-1 hover:bg-tile-hover"
            >
              {p.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={p.image} alt={p.name} className="size-full object-cover transition-transform duration-250 ease-in-out group-hover:scale-106" />
              ) : (
                <span className={cn("whitespace-nowrap transition-transform duration-250 ease-in-out group-hover:scale-106", providerStyle[p.style])}>
                  {p.name}
                </span>
              )}
            </a>
          ))}
        </GameRow>

        <div className="-mt-0.5 mb-[61px] h-px bg-line-2" />
        <SeoAccordion />
        <BetsTable />
      </main>

      <Footer />
    </AppShell>
  );
}
