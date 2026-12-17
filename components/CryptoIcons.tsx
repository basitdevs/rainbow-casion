import type { ReactNode } from "react";

const payIcon = "block flex-none leading-none transition duration-250 ease-in-out hover:-translate-y-[3px] hover:scale-104 hover:brightness-110";

/** Simplified payment marks for the footer row (60×60 circles). */
const C = ({ bg, children, title }: { bg: string; children: ReactNode; title: string }) => (
  <span className={payIcon} title={title}>
    <svg viewBox="0 0 60 60" width="60" height="60" aria-label={title} role="img">
      <circle cx="30" cy="30" r="30" fill={bg} />
      {children}
    </svg>
  </span>
);

export function PaymentIcons() {
  return (
    <>
      <span className={payIcon} title="Interac">
        <svg viewBox="0 0 58 58" width="58" height="58" role="img" aria-label="Interac">
          <rect width="58" height="58" rx="2" fill="#fdb913" />
          <path d="M0 13h3.5v32H0z" fill="#1d1d1b" />
          <text x="6" y="34" fontSize="14.5" fontWeight="700" fontStyle="italic" letterSpacing="-0.6" fill="#1d1d1b" fontFamily="inherit">
            Interac
          </text>
          <path d="M6 38h6.5v9H6z" fill="#1d1d1b" />
        </svg>
      </span>
      <C bg="#f7931a" title="Bitcoin">
        <text x="30" y="40" textAnchor="middle" fontSize="30" fontWeight="800" fill="#fff" transform="rotate(14 30 30)" fontFamily="inherit">
          ₿
        </text>
      </C>
      <C bg="#627eea" title="Ethereum">
        <path d="M30 11 18.5 30.5 30 37.3l11.5-6.8L30 11Z" fill="#fff" opacity=".95" />
        <path d="M30 11v26.3l11.5-6.8L30 11Z" fill="#c1ccf7" />
        <path d="m18.5 32.7 11.5 16.3 11.5-16.3-11.5 6.8-11.5-6.8Z" fill="#fff" opacity=".95" />
        <path d="M30 39.5V49l11.5-16.3-11.5 6.8Z" fill="#c1ccf7" />
      </C>
      <C bg="#0b0b0b" title="Tron">
        <path d="m16 17 28 5-14 22-14-27Z" stroke="#fff" strokeWidth="2.6" strokeLinejoin="round" fill="none" />
        <path d="M16 17 31 29l13-7M31 29l-1 15" stroke="#fff" strokeWidth="2.2" strokeLinejoin="round" fill="none" />
      </C>
      <C bg="#bebebe" title="Litecoin">
        <path d="M27 14h6l-3.4 13 5-1.8-1 3.6-5.1 1.8-2.2 8.4H42l-1.2 4.5H19.4l2.8-10.5-4.2 1.5 1-3.6 4.2-1.5L27 14Z" fill="#fff" />
      </C>
      <C bg="#1c1d29" title="Solana">
        <defs>
          <linearGradient id="sol" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#9945ff" />
            <stop offset="1" stopColor="#14f195" />
          </linearGradient>
        </defs>
        <path d="M20 19h22l-4 4H16l4-4ZM16 28h22l4 4H20l-4-4ZM20 37h22l-4 4H16l4-4Z" fill="url(#sol)" />
      </C>
      <C bg="#0098ea" title="Toncoin">
        <path d="M18 19h24c1.6 0 2.5 1.7 1.7 3L31.6 43a1.9 1.9 0 0 1-3.2 0L16.3 22c-.8-1.3.1-3 1.7-3Z" stroke="#fff" strokeWidth="3" fill="none" strokeLinejoin="round" />
        <path d="M30 19v24" stroke="#fff" strokeWidth="3" />
      </C>
      <C bg="#2a5ada" title="Chainlink">
        <path d="M30 13 44.7 21.5v17L30 47l-14.7-8.5v-17L30 13Z" stroke="#fff" strokeWidth="5" fill="none" strokeLinejoin="round" />
      </C>
      <C bg="#000" title="XRP">
        <path d="M15 17h5l7 7c1.7 1.7 4.3 1.7 6 0l7-7h5L36 26a8.5 8.5 0 0 1-12 0l-9-9ZM15 43h5l7-7c1.7-1.7 4.3-1.7 6 0l7 7h5l-9-9a8.5 8.5 0 0 0-12 0l-9 9Z" fill="#fff" />
      </C>
      <C bg="#2a71d0" title="Cardano">
        {[
          [30, 30, 3.2],
          [24, 26.5, 2.6],
          [36, 26.5, 2.6],
          [24, 33.5, 2.6],
          [36, 33.5, 2.6],
          [30, 22.5, 2.6],
          [30, 37.5, 2.6],
          [18, 30, 1.9],
          [42, 30, 1.9],
          [21, 20, 1.6],
          [39, 20, 1.6],
          [21, 40, 1.6],
          [39, 40, 1.6],
          [30, 15, 1.4],
          [30, 45, 1.4],
          [14, 25, 1],
          [46, 25, 1],
          [14, 35, 1],
          [46, 35, 1],
        ].map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} fill="#fff" />
        ))}
      </C>
      <C bg="#f3ba2f" title="BNB">
        <path
          d="m30 15 5 5-5 5-5-5 5-5Zm-10 10 5 5-5 5-5-5 5-5Zm20 0 5 5-5 5-5-5 5-5Zm-10 10 5 5-5 5-5-5 5-5Zm0-7.2L32.2 30 30 32.2 27.8 30 30 27.8Z"
          fill="#fff"
        />
      </C>
    </>
  );
}
