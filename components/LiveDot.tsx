/** Pulsing green "live" indicator. */
export default function LiveDot() {
  return (
    <span className="relative size-3.5 flex-none rounded-full bg-[#1f7a30] shadow-[0_0_0_1px_rgb(124_226_92/0.35)]">
      <span className="absolute inset-[3px] animate-live-pulse rounded-full bg-[#6fe24a]" />
    </span>
  );
}
