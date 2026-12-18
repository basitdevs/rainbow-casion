import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { BRAND, type Game, type Original, type OriginalIcon } from "@/lib/data";

/*
 * Card typography is sized in container units (cqw = 1% of the card width), so a
 * card scales as one piece: 172px in an 8-up row, smaller at other breakpoints and
 * as the 110px thumbnails in the live wins strip.
 */
const cardShell = (interactive: boolean) =>
  cn(
    "@container group/card relative isolate block aspect-[172/226] overflow-hidden rounded-md",
    "transition-[transform,box-shadow,filter] duration-300 ease-in-out will-change-transform",
    interactive &&
      "hover:-translate-y-1 active:translate-y-0 active:scale-[0.985]",
  );

/** Hover state (matches the reference): slate wash over the whole card + a white play triangle. */
function HoverPlay() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-0 z-20 grid place-items-center bg-[rgb(72_96_123/0.74)] opacity-0 transition-opacity duration-200 ease-in-out group-hover/card:opacity-100"
    >
      <svg viewBox="0 0 31 37" className="w-[18cqw] scale-90 transition-transform duration-200 ease-out group-hover/card:scale-100">
        <path d="M3 2.3c0-1.6 1.8-2.6 3.1-1.7l23 15.6c1.2.8 1.2 2.6 0 3.4l-23 15.6C4.8 36.1 3 35.1 3 33.5V2.3Z" fill="#fff" />
      </svg>
    </span>
  );
}

const cardImg = "block size-full object-cover";

/* ---------- shared bits ---------- */

const sparkles = [
  [12, 14],
  [88, 9],
  [6, 52],
  [94, 46],
  [22, 70],
  [80, 66],
  [50, 6],
];

function Sparkles() {
  return (
    <span className="pointer-events-none absolute inset-0" aria-hidden>
      {sparkles.map(([l, t], i) => (
        <i
          key={i}
          className="absolute size-[2.4cqw] animate-twinkle rounded-full bg-white opacity-70"
          style={{ left: `${l}%`, top: `${t}%`, animationDelay: `${i * 0.45}s` }}
        />
      ))}
    </span>
  );
}

/** Snow drift along the bottom edge plus caps on the top corners (seasonal theme) */
function Snow() {
  return (
    <>
      <svg className="absolute inset-x-0 -bottom-px h-[9.5cqw] w-full drop-shadow-[0_-0.6cqw_0.8cqw_rgb(0_0_0/0.15)]" viewBox="0 0 172 18" preserveAspectRatio="none" aria-hidden>
        <path
          d="M0 7c4-1 7 1 9 4 1 2 3 3 5 1s4-6 9-6 7 3 10 3 5-4 10-4 6 5 9 7 4 1 6-2 4-5 9-5 7 4 11 4 5-3 9-3 6 4 9 6 4 0 6-3 4-4 9-4 6 3 9 3 6-4 10-4 6 4 8 5V18H0Z"
          fill="#fff"
        />
        <path d="M0 10c20-2 40 1 60 0s40-3 60-1 35 2 52 0v8H0Z" fill="#e9f1ff" />
      </svg>
      <svg className="absolute top-0 left-0 h-[7cqw] w-[18cqw] opacity-95" viewBox="0 0 40 16" aria-hidden>
        <path d="M0 0h40c-2 4-6 5-10 4s-6 3-10 4-6-2-9 1-6 6-11 7V0Z" fill="#fff" />
      </svg>
      <svg className="absolute top-0 right-0 h-[7cqw] w-[18cqw] opacity-95" viewBox="0 0 40 16" aria-hidden>
        <path d="M40 0H0c2 4 6 5 10 4s6 3 10 4 6-2 9 1 6 6 11 7V0Z" fill="#fff" />
      </svg>
    </>
  );
}

/* ---------- Originals ---------- */

function OriginalArt({ icon }: { icon: OriginalIcon }) {
  const card = (x: number, y: number, rot: number, suit: string, red = true, back = false) => (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <rect x="-20" y="-28" width="40" height="56" rx="5" fill={back ? "#2a63d6" : "#fff"} stroke="#d9dce8" strokeWidth="1.2" />
      {back ? (
        <rect x="-15" y="-23" width="30" height="46" rx="3" fill="none" stroke="#9cc0ff" strokeWidth="1.2" />
      ) : (
        <>
          <text x="0" y="-4" textAnchor="middle" fontSize="18" fontWeight="800" fill={red ? "#e0213a" : "#1a1a2a"}>
            A
          </text>
          <text x="0" y="17" textAnchor="middle" fontSize="16" fill={red ? "#e0213a" : "#1a1a2a"}>
            {suit}
          </text>
        </>
      )}
    </g>
  );

  switch (icon) {
    case "cluster":
      return (
        <svg viewBox="0 0 120 100">
          <rect x="18" y="14" width="46" height="46" rx="8" fill="#ffd24a" transform="rotate(-12 41 37)" />
          <rect x="44" y="34" width="52" height="52" rx="9" fill="#ff5a6a" transform="rotate(10 70 60)" />
          <rect x="22" y="22" width="8" height="8" rx="2" fill="#1a1a2a" transform="rotate(-12 26 26)" />
          <rect x="52" y="42" width="8" height="8" rx="2" fill="#1a1a2a" transform="rotate(10 56 46)" />
        </svg>
      );
    case "cards":
      return (
        <svg viewBox="0 0 120 100">
          {card(44, 52, -10, "♥")}
          {card(76, 50, 8, "♥")}
        </svg>
      );
    case "coin":
      return (
        <svg viewBox="0 0 120 100">
          <circle cx="60" cy="50" r="40" fill="#d99a1c" />
          <circle cx="60" cy="50" r="34" fill="#f5c542" />
          <circle cx="60" cy="50" r="28" fill="none" stroke="#d99a1c" strokeWidth="2" />
          <text x="60" y="58" textAnchor="middle" fontSize="22" fontWeight="900" fill="#b87b10">
            $
          </text>
        </svg>
      );
    case "roulette":
      return (
        <svg viewBox="0 0 120 100">
          <circle cx="60" cy="56" r="48" fill="#3a2a2a" />
          <circle cx="60" cy="56" r="40" fill="#1a1a1a" />
          {Array.from({ length: 18 }).map((_, i) => (
            <path
              key={i}
              d="M60 56 L60 18 A38 38 0 0 1 73 20.3 Z"
              fill={i % 2 ? "#d61f2c" : "#141414"}
              transform={`rotate(${i * 20} 60 56)`}
            />
          ))}
          <circle cx="60" cy="56" r="22" fill="#3a2a1a" />
          <path d="M60 40v32M44 56h32" stroke="#f5c542" strokeWidth="4" strokeLinecap="round" />
          <circle cx="78" cy="68" r="6" fill="#fff" />
        </svg>
      );
    case "war":
      return (
        <svg viewBox="0 0 120 100">
          {card(42, 52, -14, "♥")}
          {card(80, 54, 12, "♠", false)}
          <path d="m60 40 5 10 11-3-7 9 8 8-11-1-4 11-4-11-11 2 8-9-7-8 11 2Z" fill="#ff3b4f" />
        </svg>
      );
    case "blackjack":
      return (
        <svg viewBox="0 0 120 100">
          {card(46, 54, -12, "", true, true)}
          {card(78, 50, 10, "♣", false)}
        </svg>
      );
    case "keno":
      return (
        <svg viewBox="0 0 120 100">
          <rect x="30" y="20" width="60" height="60" rx="12" fill="#ffffff" opacity=".25" transform="rotate(-10 60 50)" />
          <rect x="38" y="28" width="44" height="44" rx="10" fill="#3ee07a" transform="rotate(-10 60 50)" />
          <path d="M60 36v28M48 44l24 12M72 44 48 56" stroke="#c8ffd9" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case "plinko":
      return (
        <svg viewBox="0 0 120 100">
          <circle cx="60" cy="50" r="30" fill="#9ad8ff" opacity=".35" />
          <circle cx="60" cy="50" r="22" fill="#dff3ff" />
          <circle cx="60" cy="50" r="14" fill="none" stroke="#2a74e8" strokeWidth="5" />
          <path d="M30 20 40 32M92 18 82 30M28 82l12-12M94 80 82 70" stroke="#c8ecff" strokeWidth="2" strokeLinecap="round" />
          <circle cx="22" cy="50" r="7" fill="#c8ecff" />
          <circle cx="98" cy="50" r="7" fill="#c8ecff" />
        </svg>
      );
    case "dice":
      return (
        <svg viewBox="0 0 120 100">
          <rect x="22" y="30" width="44" height="44" rx="9" fill="#fff" transform="rotate(-14 44 52)" />
          <rect x="56" y="22" width="44" height="44" rx="9" fill="#f1f1f1" transform="rotate(12 78 44)" />
          {[
            [34, 44],
            [44, 54],
            [54, 64],
            [68, 32],
            [88, 36],
            [66, 52],
            [86, 56],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="3.6" fill="#1a1a2a" />
          ))}
        </svg>
      );
    case "mines":
      return (
        <svg viewBox="0 0 120 100">
          <circle cx="80" cy="62" r="22" fill="#2b2d3a" />
          <circle cx="80" cy="62" r="22" fill="none" stroke="#c4213a" strokeWidth="3" opacity=".8" />
          <path d="M88 42c4-6 10-8 14-6" stroke="#8a6a3a" strokeWidth="3" fill="none" strokeLinecap="round" />
          <ellipse cx="72" cy="54" rx="6" ry="3.5" fill="#fff" opacity=".25" transform="rotate(-30 72 54)" />
          <path d="M26 30h48l12 14-36 38-36-38 12-14Z" fill="#8fd2ff" />
          <path d="M26 30h48l12 14H14l12-14Z" fill="#cdeeff" />
          <path d="M38 30 50 44 62 30M14 44l36 38 36-38M50 44v38" stroke="#5aa8e8" strokeWidth="1.6" fill="none" />
          <path d="M84 22l2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5Z" fill="#fff" />
        </svg>
      );
    case "limbo":
      return (
        <svg viewBox="0 0 120 100">
          <g transform="rotate(-6 66 36)">
            <rect x="40" y="14" width="64" height="36" rx="4" fill="#f6e2b8" />
            <text x="72" y="40" textAnchor="middle" fontSize="20" fontWeight="800" fill="#b9873f" fontFamily="inherit">x500</text>
          </g>
          <g transform="rotate(-6 56 58)">
            <rect x="18" y="38" width="76" height="42" rx="4" fill="#fff6e4" />
            <path d="M18 42a4 4 0 0 1 4-4h68a4 4 0 0 1 4 4v4H18Z" fill="#fff" opacity=".7" />
            <text x="56" y="68" textAnchor="middle" fontSize="23" fontWeight="800" fill="#c48a3a" fontFamily="inherit">x1000</text>
          </g>
        </svg>
      );
  }
}

export function OriginalCard({ game, asStatic = false }: { game: Original; asStatic?: boolean }) {
  const style = { "--c1": game.colors[0], "--c2": game.colors[1] } as CSSProperties;
  const Tag = asStatic ? "div" : "a";
  return (
    <Tag {...(asStatic ? {} : { href: "#" })} className={cn(cardShell(!asStatic), "bg-card-original")} style={style} aria-label={game.title}>
      {game.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={game.image} alt={game.title} className={cardImg} />
      ) : (
        <>
          <Sparkles />
          <div
            className={cn(
              "absolute inset-x-[2%] top-[1%] grid h-[62%] place-items-center drop-shadow-[0_3cqw_4cqw_rgb(0_0_0/0.32)] transition-transform duration-[450ms] ease-in-out [&>svg]:size-full [&>svg]:overflow-visible",
            )}
          >
            {game.icon && <OriginalArt icon={game.icon} />}
          </div>
          <div className="absolute inset-x-0 top-[74%] -translate-y-1/2 text-center text-[12.9cqw] leading-none font-extrabold tracking-[0.02em] uppercase text-shadow-[0_0.8cqw_2cqw_rgb(0_0_0/0.25)]">
            {game.title}
          </div>
          <div className="absolute inset-x-0 top-[87.6%] -translate-y-1/2 text-center text-[7.6cqw] leading-none font-semibold tracking-[0.04em] uppercase opacity-88">
            {BRAND.name}
          </div>
          <Snow />
        </>
      )}
      {!asStatic && <HoverPlay />}
    </Tag>
  );
}

/* ---------- Slots / live / shows ---------- */

export function GameCard({ game, children, asStatic = false }: { game: Game; children?: ReactNode; asStatic?: boolean }) {
  const style = { "--c1": game.colors[0], "--c2": game.colors[1] } as CSSProperties;
  const Tag = asStatic ? "div" : "a";
  return (
    <Tag
      {...(asStatic ? {} : { href: "#" })}
      className={cn(cardShell(!asStatic && !game.unavailable), "bg-card-slot", game.unavailable && !game.image && "brightness-80 grayscale-50")}
      style={style}
      aria-label={`${game.title} ${game.sub ?? ""}`}
    >
      {game.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={game.image} alt={game.title} className={cardImg} />
      ) : (
        <>
          {game.photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={game.photo} alt="" aria-hidden className={cn(cardImg, "absolute inset-0 -z-10")} />
          ) : (
            <div className="absolute inset-0 -z-10 bg-card-rays" aria-hidden />
          )}
          {!game.photo && (
          <div
            aria-hidden
            className={cn(
              "absolute inset-x-0 top-[3%] text-center text-[54cqw] leading-[1.1] drop-shadow-[0_4cqw_5cqw_rgb(0_0_0/0.45)] transition-transform duration-[450ms] ease-in-out",
            )}
          >
            {game.art}
          </div>
          )}
          {!game.photo && (
            <div className="absolute inset-x-0 top-[40%] bottom-0 bg-[linear-gradient(180deg,transparent,rgb(8_10_30/0.62)_70%)]" aria-hidden />
          )}
          <div className="absolute inset-x-[3%] bottom-[23cqw] flex flex-col items-center text-center leading-[0.92] font-black tracking-[-0.01em] uppercase text-shadow-[0_0.9cqw_0_rgb(0_0_0/0.35),0_1cqw_5cqw_rgb(0_0_0/0.5)]">
            <span className="text-[17.6cqw]">{game.title}</span>
            {game.sub && <span className="mt-[0.6cqw] text-[10.8cqw]">{game.sub}</span>}
          </div>
          <div className="absolute inset-x-0 bottom-[5.2cqw] text-center text-[7.2cqw] font-bold tracking-[0.02em] text-white/90 uppercase text-shadow-[0_0.6cqw_1.4cqw_rgb(0_0_0/0.45)]">
            {game.provider}
          </div>
        </>
      )}
      {/* image thumbnails carry their own tags */}
      {game.exclusive && !game.image && (
        <span className="absolute top-[3cqw] right-[4.2cqw] rounded-[1.6cqw] bg-white px-[4cqw] pt-[1.6cqw] pb-[1.4cqw] text-[6.2cqw] leading-none font-bold tracking-[0.02em] text-[#121521] shadow-[0_0_0_1.2cqw_rgb(255_255_255/0.45)]">
          EXCLUSIVE
        </span>
      )}
      {game.unavailable && !game.image && (
        <div className="absolute inset-0 grid place-items-center bg-[rgb(20_24_45/0.55)] px-[6cqw] text-center text-[7.6cqw] leading-[1.35] font-semibold">
          Not available in
          <br />
          your region
        </div>
      )}
      {children}
      {!asStatic && !game.unavailable && <HoverPlay />}
    </Tag>
  );
}
