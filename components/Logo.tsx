import { cn } from "@/lib/cn";
import { BRAND } from "@/lib/data";
import { SantaHat } from "./Icons";

/** Placeholder script wordmark – swap for your own logo (e.g. an <img> from /public). */
export default function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  return (
    <span className="relative inline-flex items-center font-script leading-none text-white">
      <SantaHat className="absolute -top-3.5 -left-2 h-[31px] w-9 -rotate-18" />
      <span className={cn("pt-1.5 text-shadow-[0_2px_0_rgb(0_0_0/0.25)]", size === "lg" ? "text-[36px]" : "text-[34px]")}>
        {BRAND.name}
      </span>
    </span>
  );
}
