"use client";

import { useEffect, useState } from "react";

/**
 * Time left until the next UTC midnight, as HH:MM:SS. `initial` is what the
 * server renders (and the first client paint), so hydration matches.
 */
export function useCountdown(initial: string) {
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
