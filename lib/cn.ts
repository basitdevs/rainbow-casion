import { twMerge } from "tailwind-merge";

/** Join class names (skipping falsy values) and resolve Tailwind conflicts so later classes win. */
export function cn(...classes: (string | false | null | undefined)[]) {
  return twMerge(classes.filter(Boolean).join(" "));
}
