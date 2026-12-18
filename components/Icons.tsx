import type { ReactNode, SVGProps } from "react";

type P = SVGProps<SVGSVGElement> & { size?: number };

const base = (size = 20, props: P) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg",
  "aria-hidden": true,
  ...props,
});

export const MenuIcon = ({ size = 26, ...p }: P) => (
  <svg {...base(size, p)}>
    <path d="M2.5 5.5h19M2.5 12h17.5M2.5 18.5h14" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
  </svg>
);

export const SearchIcon = ({ size = 20, ...p }: P) => (
  <svg {...base(size, p)}>
    <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="2.4" />
    <path d="M15.5 15.5 20 20" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
  </svg>
);

const ICON_FILL = "#e8e9f8";

export const GiftIcon = ({ size = 30, ...p }: P) => (
  <svg {...base(size, p)}>
    <rect x="4.6" y="11.6" width="14.8" height="9.6" rx=".6" fill="#d9dbef" />
    <rect x="3" y="8" width="18" height="4.2" rx=".6" fill={ICON_FILL} />
    <path d="M8.2 12.2v9M15.8 12.2v9" stroke="#5f6487" strokeWidth=".9" />
    <path d="M10.2 8h3.6v8.4l-1.8-1.3-1.8 1.3V8Z" fill="#36e05a" />
    <path d="M12 8c-.9-2.3-3.4-3.2-4-1.7-.4 1 1 1.7 4 1.7Zm0 0c.9-2.3 3.4-3.2 4-1.7.4 1-1 1.7-4 1.7Z" fill="#36e05a" />
  </svg>
);

/** Filled lens + thin handle, as in the top bar */
export const SearchBoldIcon = ({ size = 26, ...p }: P) => (
  <svg {...base(size, p)}>
    <path d="m13.6 13.6 6.6 6.6" stroke="#121733" strokeOpacity=".5" strokeWidth="2.6" strokeLinecap="round" transform="translate(.6 .8)" />
    <path d="m13.6 13.6 6.6 6.6" stroke="#d6d8ec" strokeWidth="1.9" strokeLinecap="round" />
    <circle cx="9.6" cy="9.6" r="6.2" fill={ICON_FILL} />
    <circle cx="9.6" cy="9.6" r="4.6" fill="#c9cbe3" />
    <path d="M6.6 8.4a3.4 3.4 0 0 1 2.6-2.4" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export const ChatIcon = ({ size = 28, ...p }: P) => (
  <svg {...base(size, p)}>
    <path d="M9 2.8a6.4 6.4 0 0 0-5.7 9.3L2.4 15.6l3.6-1A6.4 6.4 0 1 0 9 2.8Z" fill={ICON_FILL} />
    <path
      d="M15.4 8.2a6.6 6.6 0 0 1 5.9 9.6l.9 3.6-3.7-1a6.6 6.6 0 1 1-3.1-12.2Z"
      fill={ICON_FILL}
      stroke="#283152"
      strokeWidth="1.6"
    />
  </svg>
);

export const CrownIcon = ({ size = 22, ...p }: P) => (
  <svg {...base(size, p)}>
    <path d="M3 8.5 7.5 12 12 5l4.5 7L21 8.5 19.5 18h-15L3 8.5Z" fill="currentColor" />
    <rect x="4.5" y="19" width="15" height="2" rx="1" fill="currentColor" />
  </svg>
);

export const StarIcon = ({ size = 22, ...p }: P) => (
  <svg {...base(size, p)}>
    <path
      d="m12 3 2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.9l-5.4 2.9 1.1-6.1-4.5-4.3 6.1-.8L12 3Z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
  </svg>
);

export const HistoryIcon = ({ size = 22, ...p }: P) => (
  <svg {...base(size, p)}>
    <path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    <path d="M4 4v4h4" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M12 8v4.5l3 1.8" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
  </svg>
);

export const SparkleIcon = ({ size = 22, ...p }: P) => (
  <svg {...base(size, p)}>
    <path d="M9.5 2.5c.7 4.8 2.7 7 7.5 7.7-4.8.7-6.8 2.9-7.5 7.7-.7-4.8-2.7-7-7.5-7.7 4.8-.7 6.8-2.9 7.5-7.7Z" fill="currentColor" />
    <path d="M18 13.5c.4 2.5 1.4 3.6 3.9 4-2.5.4-3.5 1.5-3.9 4-.4-2.5-1.4-3.6-3.9-4 2.5-.4 3.5-1.5 3.9-4Z" fill="currentColor" />
  </svg>
);

export const CherryIcon = ({ size = 22, ...p }: P) => (
  <svg {...base(size, p)}>
    <path d="M7.5 13.5c.8-4.6 3.8-8.4 9.5-10.5M16.4 13.8c-.4-3.6-.2-7 1.2-10.6" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    <path d="M13.2 4.6c2.6-1.6 5.6-1 7 1.2-2.6 1.5-5.6 1-7-1.2Z" fill="currentColor" />
    <circle cx="6.8" cy="17" r="4.6" fill="currentColor" />
    <circle cx="16.8" cy="17.2" r="4.6" fill="currentColor" />
    <circle cx="5.3" cy="15.6" r="1.1" fill="#29304e" />
    <circle cx="15.3" cy="15.8" r="1.1" fill="#29304e" />
  </svg>
);

/** Infinity-loop style "Originals" mark */
export const OriginalsIcon = ({ size = 22, ...p }: P) => (
  <svg {...base(size, p)}>
    <path
      d="M6 20V8.5a4.5 4.5 0 0 1 9 0c0 2.5-2 4.5-4.5 4.5h-1l7 7.2c1 1 2.5 1 3.5 0s1-2.6 0-3.6l-2-2"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const PromoIcon = ({ size = 22, ...p }: P) => (
  <svg {...base(size, p)}>
    <path
      d="M12 2.5 14.3 4l2.7-.2.9 2.6 2.3 1.5-.6 2.7L20.8 13l-1.9 2 .1 2.7-2.6.7-1.4 2.3-2.6-.8-2.5 1-1.6-2.2-2.7-.4-.3-2.7-2-1.8 1.2-2.5-.4-2.7 2.4-1.2 1-2.5 2.7.3L12 2.5Z"
      fill="currentColor"
    />
    <path d="m9 15 6-6" stroke="#1b213c" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="9.3" cy="9.3" r="1.3" fill="#1b213c" />
    <circle cx="14.7" cy="14.7" r="1.3" fill="#1b213c" />
  </svg>
);

export const ChevronDown = ({ size = 16, ...p }: P) => (
  <svg {...base(size, p)}>
    <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ChevronLeft = ({ size = 16, ...p }: P) => (
  <svg {...base(size, p)}>
    <path d="m15 6-6 6 6 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ChevronRight = ({ size = 16, ...p }: P) => (
  <svg {...base(size, p)}>
    <path d="m9 6 6 6-6 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const GridIcon = ({ size = 20, ...p }: P) => (
  <svg {...base(size, p)}>
    {[4, 12, 20].flatMap((y) =>
      [4, 12, 20].map((x) => <rect key={`${x}-${y}`} x={x - 2.6} y={y - 2.6} width="5.2" height="5.2" rx="1.3" fill="currentColor" />),
    )}
  </svg>
);

export const SevenIcon = ({ size = 22, ...p }: P) => (
  <svg {...base(size, p)}>
    <path d="M3.5 2.5h17.5l-.6 4.6L13 21.5H6.4l7.6-13.8H8.6l-.9 2.6H3.2l.3-7.8Z" fill="currentColor" />
  </svg>
);

/** Gradient "7" used for slot rows and the bets table */
export const SevenGradIcon = ({ size = 22, ...p }: P) => (
  <svg {...base(size, p)}>
    <defs>
      <linearGradient id="seven-grad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#7cc6ff" />
        <stop offset="1" stopColor="#1677e0" />
      </linearGradient>
    </defs>
    <path d="M3.5 2.5h17.5l-.6 4.6L13 21.5H6.4l7.6-13.8H8.6l-.9 2.6H3.2l.3-7.8Z" fill="url(#seven-grad)" />
  </svg>
);

/** Die used for Dice in the bets table */
export const DiceGameIcon = ({ size = 22, ...p }: P) => (
  <svg {...base(size, p)}>
    <path d="M12 1.8 21 6.7v10.6L12 22.2l-9-4.9V6.7l9-4.9Z" fill="#1d7fe6" />
    <path d="M12 1.8 21 6.7 12 11.6 3 6.7l9-4.9Z" fill="#6cbaff" />
    <path d="M12 11.6 21 6.7v10.6L12 22.2V11.6Z" fill="#1564c4" />
    <circle cx="12" cy="6.7" r="1.4" fill="#fff" />
    <circle cx="6.4" cy="11.3" r="1.2" fill="#fff" />
    <circle cx="8.6" cy="15.6" r="1.2" fill="#fff" />
    <circle cx="15.4" cy="11.6" r="1.2" fill="#fff" />
    <circle cx="17.6" cy="15.2" r="1.2" fill="#fff" />
  </svg>
);

/** Three balls used for Plinko in the bets table */
export const PlinkoGameIcon = ({ size = 22, ...p }: P) => (
  <svg {...base(size, p)}>
    <circle cx="12" cy="6.5" r="4" fill="#2b8ef0" />
    <circle cx="6" cy="16.5" r="4" fill="#2b8ef0" />
    <circle cx="18" cy="16.5" r="4" fill="#2b8ef0" />
  </svg>
);

/** Hex badge used for in-house originals in the bets table */
export const HexGameIcon = ({ size = 22, ...p }: P) => (
  <svg {...base(size, p)}>
    <path d="M12 1.8 20.8 6.9v10.2L12 22.2l-8.8-5.1V6.9L12 1.8Z" fill="#1d7fe6" />
    <path d="M12 5.2 17.9 8.6v6.8L12 18.8l-5.9-3.4V8.6L12 5.2Z" fill="#7cc6ff" />
    <circle cx="12" cy="12" r="3" fill="#1d7fe6" />
  </svg>
);

export const LiveIcon = ({ size = 20, ...p }: P) => (
  <svg {...base(size, p)}>
    <circle cx="12" cy="12" r="2.2" fill="currentColor" />
    <path d="M8 8.5a5 5 0 0 0 0 7M16 8.5a5 5 0 0 1 0 7" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    <path d="M5 5.5a9.5 9.5 0 0 0 0 13M19 5.5a9.5 9.5 0 0 1 0 13" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" opacity=".6" />
  </svg>
);

export const ShowIcon = ({ size = 22, ...p }: P) => (
  <svg {...base(size, p)}>
    <rect x="5" y="3" width="14" height="4" rx="1" fill="currentColor" />
    <rect x="5" y="9" width="14" height="4" rx="1" fill="currentColor" opacity=".85" />
    <rect x="7" y="15" width="10" height="2.5" rx="1" fill="currentColor" />
    <rect x="11" y="17.5" width="2" height="4" fill="currentColor" />
  </svg>
);

export const ProviderIcon = ({ size = 22, ...p }: P) => (
  <svg {...base(size, p)}>
    <path
      d="M4 4h5.5v1.8a2 2 0 1 0 4 0V4H19v5.5h-1.8a2 2 0 1 0 0 4H19V20h-5.5v-1.8a2 2 0 1 0-4 0V20H4v-6.5h1.8a2 2 0 1 0 0-4H4V4Z"
      fill="currentColor"
    />
  </svg>
);

export const ArrowDown = ({ size = 16, ...p }: P) => (
  <svg {...base(size, p)}>
    <path d="M12 4v16m0 0-6-6m6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ArrowUp = ({ size = 16, ...p }: P) => (
  <svg {...base(size, p)}>
    <path d="M12 20V4m0 0-6 6m6-6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const MailIcon = ({ size = 20, ...p }: P) => (
  <svg {...base(size, p)}>
    <rect x="2" y="5" width="20" height="14" rx="1.5" fill="#2f8ff0" />
    <path d="m2.5 6 9.5 7 9.5-7M2.5 18.5 9 12m12.5 6.5L15 12" stroke="#fff" strokeWidth="1.4" />
  </svg>
);

export const HandshakeIcon = ({ size = 20, ...p }: P) => (
  <svg {...base(size, p)}>
    <path d="M2 8.5 6 6l4 1.5L13.5 6 22 9v3l-3 1.5-6 5.5-3-1.5-4.5-4L2 11.5v-3Z" fill="#5daaea" />
    <path d="m9 11 3-2 5 4.5M7.5 14l2 1.8M9.5 12.5l2.5 2.2" stroke="#1d3f7a" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

export const TelegramIcon = ({ size = 20, ...p }: P) => (
  <svg {...base(size, p)}>
    <path d="m3 11.4 17-6.6c.8-.3 1.5.2 1.2 1.4l-2.9 13.6c-.2 1-.8 1.2-1.6.8l-4.4-3.3-2.1 2c-.2.2-.4.4-.9.4l.3-4.5 8.2-7.4c.4-.3-.1-.5-.6-.2L7.1 13.9 2.8 12.6c-.9-.3-.9-.9.2-1.2Z" fill="currentColor" />
  </svg>
);

export const XIcon = ({ size = 20, ...p }: P) => (
  <svg {...base(size, p)}>
    <path d="M4 3.5h4.5l11.5 17H15.5L4 3.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M19.5 3.5 13.3 10.6M4.5 20.5l6.4-7.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

export const InstagramIcon = ({ size = 20, ...p }: P) => (
  <svg {...base(size, p)}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" stroke="currentColor" strokeWidth="1.8" />
    <circle cx="12" cy="12" r="3.8" stroke="currentColor" strokeWidth="1.8" />
    <circle cx="17" cy="7" r="1.1" fill="currentColor" />
  </svg>
);

export const ShieldCheck = ({ size = 34, ...p }: P) => (
  <svg {...base(size, p)}>
    <path d="M12 2 20 5v6.5c0 5-3.4 9-8 10.5-4.6-1.5-8-5.5-8-10.5V5l8-3Z" fill="#fff" />
    <path d="m8.3 12 2.6 2.6 4.8-5" stroke="#1d233e" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const AgeIcon = ({ size = 40, ...p }: P) => (
  <svg {...base(size, p)} viewBox="0 0 40 40">
    <path d="M33 20a13 13 0 1 1-6-11" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
    <text x="19" y="25.5" textAnchor="middle" fontSize="14" fontWeight="600" fill="#fff" fontFamily="inherit">
      18
    </text>
    <path d="M32 5v8M28 9h8" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
  </svg>
);

export const HeadsetIcon = ({ size = 26, ...p }: P) => (
  <svg {...base(size, p)}>
    <path d="M4 14v-2a8 8 0 0 1 16 0v2" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    <rect x="3" y="13" width="4.5" height="6.5" rx="2" fill="currentColor" />
    <rect x="16.5" y="13" width="4.5" height="6.5" rx="2" fill="currentColor" />
    <path d="M19 19.5c0 1.4-1.6 2-4 2h-1.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

export const TrophyIcon = ({ size = 30, ...p }: P) => (
  <svg {...base(size, p)}>
    <defs>
      <linearGradient id="vipg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#d6b8ff" />
        <stop offset="1" stopColor="#7c4dff" />
      </linearGradient>
    </defs>
    <path d="M6 3h12v5.5a6 6 0 0 1-12 0V3Z" fill="url(#vipg)" />
    <path d="M6 5H3.5c0 3 1 4.5 3 5M18 5h2.5c0 3-1 4.5-3 5" stroke="#b28cff" strokeWidth="1.6" />
    <path d="M10.5 14h3l.8 4h-4.6l.8-4Z" fill="#9b6bff" />
    <rect x="7" y="18" width="10" height="3" rx="1" fill="#7c4dff" />
    <path d="m12 5.2 1 2 2.1.3-1.5 1.5.4 2.1-2-1-1.9 1 .4-2.1L9 7.5l2-.3 1-2Z" fill="#fff" />
  </svg>
);

export const LaurelIcon = ({ size = 30, ...p }: P) => (
  <svg {...base(size, p)}>
    <path d="M7 6l2 3.5L12 4l3 5.5L17 6l-.8 7H7.8L7 6Z" fill="#f5c542" />
    <rect x="8" y="14" width="8" height="1.8" rx=".9" fill="#f5c542" />
    {[0, 1, 2, 3].map((i) => (
      <ellipse key={`l${i}`} cx={4 + i * 0.6} cy={9 + i * 3} rx="1.6" ry="0.9" transform={`rotate(-50 ${4 + i * 0.6} ${9 + i * 3})`} fill="#d9a520" />
    ))}
    {[0, 1, 2, 3].map((i) => (
      <ellipse key={`r${i}`} cx={20 - i * 0.6} cy={9 + i * 3} rx="1.6" ry="0.9" transform={`rotate(50 ${20 - i * 0.6} ${9 + i * 3})`} fill="#d9a520" />
    ))}
  </svg>
);

const rankColors: Record<string, [string, string]> = {
  gold: ["#f3d58a", "#a8792a"],
  silver: ["#c4c6d2", "#5d6173"],
  ruby: ["#e8868c", "#8d2a36"],
  bronze: ["#deab82", "#7c4a24"],
  diamond: ["#bdf1ff", "#2f9ad8"],
};

export const RankIcon = ({ rank = "gold", size = 22, ...p }: P & { rank?: string }) => {
  const [a, b] = rankColors[rank] ?? rankColors.gold;
  const id = `rk-${rank}`;
  return (
    <svg {...base(size, p)}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={a} />
          <stop offset="1" stopColor={b} />
        </linearGradient>
      </defs>
      {rank === "diamond" && (
        <path d="M15.6 5.2 20.3 3.7 18.8 8.4ZM8.4 5.2 3.7 3.7 5.2 8.4ZM15.6 18.8l4.7 1.5-1.5-4.7ZM8.4 18.8l-4.7 1.5 1.5-4.7Z" fill={b} />
      )}
      <path d="M12 1 23 12 12 23 1 12 12 1Z" fill={b} />
      <path d="M12 3.2 20.8 12 12 20.8 3.2 12 12 3.2Z" fill={`url(#${id})`} />
      <path d="M12 3.2 20.8 12H3.2L12 3.2Z" fill="#fff" opacity=".18" />
      <path d="M12 8 16 12 12 16 8 12 12 8Z" fill={b} />
      <path d="M12 9.6 14.4 12 12 14.4 9.6 12 12 9.6Z" fill={a} />
    </svg>
  );
};

export const TicketIcon = ({ size = 36, ...p }: P) => (
  <svg {...base(size, p)} viewBox="0 0 36 36">
    <defs>
      <linearGradient id="tk" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#ffe08a" />
        <stop offset="1" stopColor="#d99a1c" />
      </linearGradient>
    </defs>
    <path d="M9 2h18v9a3 3 0 0 0 0 6v17H9V17a3 3 0 0 0 0-6V2Z" fill="url(#tk)" />
    <path d="M12 8h12M12 22h12M12 26h8" stroke="#a86b0c" strokeWidth="1.4" strokeLinecap="round" />
    <path d="m18 12.5 1.3 2.4 2.7.4-2 1.8.5 2.6-2.5-1.3-2.4 1.3.5-2.6-2-1.8 2.6-.4 1.3-2.4Z" fill="#a86b0c" />
  </svg>
);

export const TreeIcon = ({ size = 36, ...p }: P) => (
  <svg {...base(size, p)} viewBox="0 0 36 36">
    <path d="m18 3 5 7h-2.5l5 7H23l6 8H7l6-8h-2.5l5-7H13l5-7Z" fill="#2fb34a" />
    <rect x="15.5" y="25" width="5" height="6" fill="#8a5a2b" />
    <path d="m18 .5 1 2 2.2.3-1.6 1.5.4 2.2-2-1-2 1 .4-2.2-1.6-1.5 2.2-.3 1-2Z" fill="#ffd34d" />
    {[
      [15, 12, "#ff5a5a"],
      [21, 15, "#ffd34d"],
      [13, 19, "#5ab0ff"],
      [22, 21, "#ff5a5a"],
      [18, 17, "#fff"],
    ].map(([x, y, c], i) => (
      <circle key={i} cx={x as number} cy={y as number} r="1.3" fill={c as string} />
    ))}
  </svg>
);

export const SantaHat = ({ size = 34, ...p }: P) => (
  <svg {...base(size, p)} viewBox="0 0 40 34">
    <path d="M6 24C8 10 18 2 28 6c4 1.6 6 6 7 11-3-3-6-4-8-3-4 2-8 6-11 10H6Z" fill="#e5232f" />
    <path d="M10 10c5-5 12-6 16-3" stroke="#ff6b6b" strokeWidth="2" strokeLinecap="round" opacity=".6" />
    <rect x="2" y="22" width="20" height="8" rx="4" fill="#fff" />
    <circle cx="35" cy="20" r="4.5" fill="#fff" />
  </svg>
);

/** Faint laurel wreath used behind the daily / weekly / monthly pools */
export const WreathIcon = (p: P) => (
  <svg viewBox="0 0 64 40" fill="none" aria-hidden {...p}>
    {[0, 1, 2, 3, 4].map((i) => {
      const t = i / 4;
      const lx = 16 - t * 6;
      const ly = 4 + t * 26;
      return (
        <g key={i}>
          <ellipse cx={lx} cy={ly} rx="5" ry="2.4" transform={`rotate(${-60 + t * 50} ${lx} ${ly})`} fill="currentColor" />
          <ellipse cx={64 - lx} cy={ly} rx="5" ry="2.4" transform={`rotate(${60 - t * 50} ${64 - lx} ${ly})`} fill="currentColor" />
        </g>
      );
    })}
    <path d="M20 36c4 2 8 3 12 3s8-1 12-3" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
  </svg>
);

/* ---- sidebar extras ---------------------------------------------------- */

export const BallIcon = ({ size = 22, ...p }: P) => (
  <svg {...base(size, p)}>
    <circle cx="12" cy="12" r="9.5" fill="currentColor" />
    <path
      d="M2.6 12h18.8M12 2.5v19M5.3 5.3c2.6 1.8 4 4.2 4 6.7s-1.4 4.9-4 6.7M18.7 5.3c-2.6 1.8-4 4.2-4 6.7s1.4 4.9 4 6.7"
      stroke="#1b213c"
      strokeOpacity=".55"
      strokeWidth="1.3"
      fill="none"
    />
  </svg>
);

export const TargetIcon = ({ size = 22, ...p }: P) => (
  <svg {...base(size, p)}>
    <path d="M12 3a9 9 0 1 0 9 9" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" fill="none" />
    <path d="M12 7.5a4.5 4.5 0 1 0 4.5 4.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" fill="none" />
    <path d="M12 12 19.5 4.5M17 3.5l.4 3.1 3.1.4M19.5 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </svg>
);

export const RewardsIcon = ({ size = 22, ...p }: P) => (
  <svg {...base(size, p)}>
    <rect x="3" y="8" width="18" height="4.5" rx="1" fill="currentColor" />
    <path d="M4.5 13.5h15V20a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1v-6.5Z" fill="currentColor" />
    <path d="M12 8v13" stroke="#1b213c" strokeWidth="1.6" />
    <path d="M12 8C10.5 4.5 6.5 4 6.5 6.4 6.5 8 9.5 8 12 8Zm0 0c1.5-3.5 5.5-4 5.5-1.6C17.5 8 14.5 8 12 8Z" stroke="currentColor" strokeWidth="1.7" fill="none" />
  </svg>
);

export const BlogIcon = ({ size = 22, ...p }: P) => (
  <svg {...base(size, p)}>
    <rect x="4" y="3" width="16" height="18" rx="2.2" stroke="currentColor" strokeWidth="1.9" fill="none" />
    <path d="M8 8h8M8 12h8M8 16h5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
  </svg>
);

export const SupportIcon = ({ size = 22, ...p }: P) => (
  <svg {...base(size, p)}>
    <path d="M4.5 14v-2a7.5 7.5 0 0 1 15 0v2" stroke="currentColor" strokeWidth="1.9" fill="none" />
    <rect x="3" y="13" width="4.5" height="6.5" rx="1.6" fill="currentColor" />
    <rect x="16.5" y="13" width="4.5" height="6.5" rx="1.6" fill="currentColor" />
    <path d="M19 19.5c-.5 1.4-2.3 2-5 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" fill="none" />
  </svg>
);

export const GlobeIcon = ({ size = 22, ...p }: P) => (
  <svg {...base(size, p)}>
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.9" fill="none" />
    <path d="M3 12h18M12 3c2.6 2.6 3.6 5.6 3.6 9s-1 6.4-3.6 9c-2.6-2.6-3.6-5.6-3.6-9s1-6.4 3.6-9Z" stroke="currentColor" strokeWidth="1.7" fill="none" />
  </svg>
);

/** Small mono glyphs for the Originals sub-list */
export const OriginalGlyph = ({ name, size = 20, ...p }: P & { name: string }) => {
  const c = "currentColor";
  const g: Record<string, ReactNode> = {
    cluster: (
      <>
        <rect x="3" y="3" width="11" height="11" rx="2.5" fill={c} opacity=".6" />
        <rect x="9" y="9" width="12" height="12" rx="2.5" fill={c} />
      </>
    ),
    cards: (
      <>
        <rect x="2.5" y="5" width="10" height="14" rx="1.8" fill={c} opacity=".6" transform="rotate(-10 7.5 12)" />
        <rect x="11" y="5" width="10" height="14" rx="1.8" fill={c} transform="rotate(10 16 12)" />
      </>
    ),
    coin: (
      <>
        <circle cx="12" cy="12" r="9.5" fill={c} />
        <circle cx="12" cy="12" r="6.5" stroke="#1b213c" strokeOpacity=".5" strokeWidth="1.4" fill="none" />
      </>
    ),
    roulette: (
      <>
        <circle cx="12" cy="12" r="9.5" fill={c} />
        <circle cx="12" cy="12" r="5" fill="#1b213c" fillOpacity=".45" />
        <circle cx="12" cy="12" r="2" fill={c} />
      </>
    ),
    war: (
      <>
        <rect x="3" y="4" width="11" height="15" rx="1.8" fill={c} opacity=".6" />
        <path d="M15 6l1.6 3.4 3.7.5-2.7 2.6.7 3.7L15 14.5l-3.3 1.7.7-3.7-2.7-2.6 3.7-.5L15 6Z" fill={c} />
      </>
    ),
    blackjack: (
      <>
        <rect x="4" y="3" width="12" height="16" rx="2" fill={c} opacity=".6" />
        <rect x="8" y="5" width="12" height="16" rx="2" fill={c} />
      </>
    ),
    keno: <path d="M12 2.5 20.5 7.3v9.4L12 21.5l-8.5-4.8V7.3L12 2.5Z" fill={c} />,
    plinko: (
      <>
        <circle cx="12" cy="6.5" r="3.6" fill={c} />
        <circle cx="6.5" cy="16.5" r="3.6" fill={c} />
        <circle cx="17.5" cy="16.5" r="3.6" fill={c} />
      </>
    ),
    dice: (
      <>
        <path d="M12 2 21 7v10l-9 5-9-5V7l9-5Z" fill={c} />
        <circle cx="12" cy="7" r="1.3" fill="#1b213c" />
        <circle cx="7.5" cy="12.5" r="1.2" fill="#1b213c" />
        <circle cx="16.5" cy="12.5" r="1.2" fill="#1b213c" />
      </>
    ),
    mines: (
      <>
        <circle cx="11" cy="13.5" r="7.5" fill={c} />
        <path d="M15.5 7.5 18 5" stroke={c} strokeWidth="2" strokeLinecap="round" />
        <circle cx="19.2" cy="3.9" r="1.5" fill={c} />
      </>
    ),
    limbo: (
      <>
        <rect x="2.5" y="7" width="19" height="11" rx="2" fill={c} />
        <path d="M7 10.5l3 4M10 10.5l-3 4M13 12.5h6" stroke="#1b213c" strokeOpacity=".6" strokeWidth="1.6" strokeLinecap="round" />
      </>
    ),
  };
  return <svg {...base(size, p)}>{g[name] ?? g.dice}</svg>;
};

/* ==========================================================================
   Logged-in top bar
   ========================================================================== */

export const BellIcon = ({ size = 26, ...p }: P) => (
  <svg {...base(size, p)}>
    <path
      d="M12 2.4c-3.9 0-6.6 3-6.6 6.9v3.8c0 .9-.4 1.7-1 2.3l-.6.6c-.8.8-.2 2.1.9 2.1h14.6c1.1 0 1.7-1.3.9-2.1l-.6-.6c-.6-.6-1-1.4-1-2.3V9.3c0-3.9-2.7-6.9-6.6-6.9Z"
      fill="#e8e5ff"
    />
    <path d="M9.2 19.3a2.9 2.9 0 0 0 5.6 0" stroke="#e8e5ff" strokeWidth="1.7" strokeLinecap="round" />
  </svg>
);

export const UserIcon = ({ size = 18, ...p }: P) => (
  <svg {...base(size, p)}>
    <circle cx="12" cy="7" r="4.6" fill="currentColor" />
    <path d="M3.4 21.4c0-4.3 3.4-7.6 7.6-7.6h2c4.2 0 7.6 3.3 7.6 7.6 0 .4-.3.6-.6.6H4c-.3 0-.6-.2-.6-.6Z" fill="currentColor" />
  </svg>
);

/** Solid wallet with a clasp, used on the green Wallet button */
export const WalletIcon = ({ size = 22, ...p }: P) => (
  <svg {...base(size, p)}>
    <path d="M5.2 3.6h12.6c1 0 1.7.6 1.9 1.5H5.4c-.7 0-1.2.4-1.4 1V5c0-.8.5-1.4 1.2-1.4Z" fill="currentColor" />
    <path
      d="M4 7.6c0-.6.5-1 1-1h14.4c.9 0 1.6.7 1.6 1.6v10.4c0 .9-.7 1.6-1.6 1.6H5.6c-.9 0-1.6-.7-1.6-1.6V7.6Z"
      fill="currentColor"
    />
    <circle cx="16.8" cy="13.4" r="1.35" fill="#3bbf57" />
  </svg>
);

/** Outline wallet for the "Wallet Settings" button */
export const WalletOutlineIcon = ({ size = 22, ...p }: P) => (
  <svg {...base(size, p)}>
    <path
      d="M17.5 7V5.6c0-.9-.7-1.6-1.6-1.6H5.6C4.2 4 3 5.2 3 6.6v10.8C3 18.8 4.2 20 5.6 20h12.8c.9 0 1.6-.7 1.6-1.6V8.6c0-.9-.7-1.6-1.6-1.6H5.4C4.1 7 3 6.4 3 6.4"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
    <path d="M20 11h-3.2a2 2 0 1 0 0 4H20" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
  </svg>
);

/** Gold ring with a rising arrow (deposit boost) */
export const BoostIcon = ({ size = 34, ...p }: P) => (
  <svg {...base(size, p)} viewBox="0 0 34 34">
    <defs>
      <linearGradient id="boost-arrow" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffd56a" />
        <stop offset="1" stopColor="#f2a100" />
      </linearGradient>
    </defs>
    <circle cx="17" cy="17" r="15.4" stroke="#ffb300" strokeWidth="2" />
    <path d="M17 7.8 23.4 15h-3.7v10.6h-5.4V15h-3.7L17 7.8Z" fill="url(#boost-arrow)" />
    <path d="M18.6 16.2v8.4M20.8 16.2v7.4" stroke="#fff4cf" strokeOpacity=".75" strokeWidth="1" />
  </svg>
);

/** Green coin with a dollar sign (display currency) */
export const UsdCoinIcon = ({ size = 21, ...p }: P) => (
  <svg {...base(size, p)}>
    <defs>
      <linearGradient id="usd-coin" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#8ef03a" />
        <stop offset="1" stopColor="#62c533" />
      </linearGradient>
    </defs>
    <circle cx="12" cy="12" r="12" fill="url(#usd-coin)" />
    <path
      d="M12 4.6v14.8M15.2 8.6c-.4-1.1-1.6-1.8-3.2-1.8-1.9 0-3.2 1-3.2 2.4 0 3.4 6.6 1.7 6.6 5.3 0 1.5-1.4 2.6-3.4 2.6-1.8 0-3.1-.8-3.6-2.1"
      stroke="#0e4d3a"
      strokeWidth="1.9"
      strokeLinecap="round"
    />
  </svg>
);

/* ---- profile menu glyphs (18px, white) ---- */

export const SpadeIcon = ({ size = 18, ...p }: P) => (
  <svg {...base(size, p)}>
    <path
      d="M12 2.5c-.4 0-.8.2-1.1.5C8.3 5.6 3.8 9 3.8 13a4.3 4.3 0 0 0 7 3.4c-.3 1.9-1 3.4-2.3 4.4-.3.3-.1.7.3.7h6.4c.4 0 .6-.4.3-.7-1.3-1-2-2.5-2.3-4.4a4.3 4.3 0 0 0 7-3.4c0-4-4.5-7.4-7.1-10a1.6 1.6 0 0 0-1.1-.5Z"
      fill="currentColor"
    />
  </svg>
);

export const ReceiptIcon = ({ size = 18, ...p }: P) => (
  <svg {...base(size, p)}>
    <path
      d="M4 4.6C4 3.7 4.7 3 5.6 3h12.8c.9 0 1.6.7 1.6 1.6v12.8c0 .9-.7 1.6-1.6 1.6H14l-2 2.4-2-2.4H5.6c-.9 0-1.6-.7-1.6-1.6V4.6Z"
      fill="currentColor"
    />
    <path d="M7.6 8.4h8.8M7.6 12.6h6" stroke="#262c52" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const LinkIcon = ({ size = 18, ...p }: P) => (
  <svg {...base(size, p)}>
    <path
      d="M10.4 13.6a4 4 0 0 0 5.7 0l3.2-3.2a4 4 0 0 0-5.7-5.7l-1.1 1.1M13.6 10.4a4 4 0 0 0-5.7 0l-3.2 3.2a4 4 0 0 0 5.7 5.7l1.1-1.1"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  </svg>
);

export const ShieldTickIcon = ({ size = 18, ...p }: P) => (
  <svg {...base(size, p)}>
    <path
      d="M11.4 2.2 5 4.6c-.6.2-1 .8-1 1.5v4.9c0 4.9 3.3 8.9 7.6 10.8.3.1.6.1.8 0 4.3-1.9 7.6-5.9 7.6-10.8V6.1c0-.7-.4-1.3-1-1.5l-6.4-2.4a1.6 1.6 0 0 0-1.2 0Z"
      fill="currentColor"
    />
    <path d="m8.6 12 2.4 2.4 4.6-4.8" stroke="#262c52" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const LockIcon = ({ size = 18, ...p }: P) => (
  <svg {...base(size, p)}>
    <path d="M8 10V7.4a4 4 0 0 1 8 0V10" stroke="currentColor" strokeWidth="2.2" />
    <rect x="4.5" y="9.6" width="15" height="12" rx="1.8" fill="currentColor" />
    <path d="M12 14.2v3" stroke="#262c52" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

export const GiftSmallIcon = ({ size = 18, ...p }: P) => (
  <svg {...base(size, p)}>
    <rect x="3" y="7.4" width="18" height="4.6" rx="1" fill="currentColor" />
    <path d="M4.6 13.4h6.4V21H6.2c-.9 0-1.6-.7-1.6-1.6v-6ZM13 13.4h6.4v6c0 .9-.7 1.6-1.6 1.6H13v-7.6Z" fill="currentColor" />
    <path
      d="M12 7.2c-1-2.6-3.8-3.8-4.8-2.2-.8 1.3.6 2.3 4.8 2.2Zm0 0c1-2.6 3.8-3.8 4.8-2.2.8 1.3-.6 2.3-4.8 2.2Z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
  </svg>
);

/* gear outline from Material Icons (Apache 2.0) */
export const GearIcon = ({ size = 20, ...p }: P) => (
  <svg {...base(size, p)}>
    <path
      fillRule="evenodd"
      d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.48.48 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.48.48 0 0 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58ZM12 15.4a3.4 3.4 0 1 1 0-6.8 3.4 3.4 0 0 1 0 6.8Z"
      fill="currentColor"
    />
  </svg>
);

export const LogoutIcon = ({ size = 18, ...p }: P) => (
  <svg {...base(size, p)}>
    <path d="M10 3.5H6.2c-1 0-1.7.8-1.7 1.7v13.6c0 1 .8 1.7 1.7 1.7H10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M10.5 12H20m0 0-3.6-3.6M20 12l-3.6 3.6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
