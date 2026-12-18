"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Open/close state for a popover anchored inside `ref`. A press outside the
 * element or Escape closes it (Escape also returns focus to the trigger).
 * Because any press outside closes it, opening a second dropdown closes the first.
 */
export function useDropdown<T extends HTMLElement = HTMLDivElement>() {
  const [open, setOpen] = useState(false);
  const ref = useRef<T>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setOpen(false), []);
  const toggle = useCallback(() => setOpen((v) => !v), []);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      triggerRef.current?.focus();
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return { open, toggle, close, ref, triggerRef };
}

/** Shared enter/leave animation for the top bar popovers. */
export const popover = (open: boolean) =>
  open
    ? "visible translate-y-0 opacity-100"
    : "pointer-events-none invisible -translate-y-1.5 opacity-0";
