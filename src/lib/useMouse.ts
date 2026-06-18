"use client";

import { useEffect } from "react";
import { useMotionValue, useSpring, type MotionValue } from "framer-motion";

/**
 * Tracks the pointer position within a target element and returns smoothed,
 * normalized motion values in the range [-1, 1] for both axes. Used to drive
 * subtle parallax / mouse-reactive effects across the deck.
 */
export function useNormalizedMouse(
  ref: React.RefObject<HTMLElement | null>,
  options?: { stiffness?: number; damping?: number }
): { x: MotionValue<number>; y: MotionValue<number> } {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, {
    stiffness: options?.stiffness ?? 60,
    damping: options?.damping ?? 18,
    mass: 0.6,
  });
  const y = useSpring(rawY, {
    stiffness: options?.stiffness ?? 60,
    damping: options?.damping ?? 18,
    mass: 0.6,
  });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const handle = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      rawX.set(Math.max(-1, Math.min(1, nx)));
      rawY.set(Math.max(-1, Math.min(1, ny)));
    };
    const reset = () => {
      rawX.set(0);
      rawY.set(0);
    };

    el.addEventListener("pointermove", handle);
    el.addEventListener("pointerleave", reset);
    return () => {
      el.removeEventListener("pointermove", handle);
      el.removeEventListener("pointerleave", reset);
    };
  }, [ref, rawX, rawY]);

  return { x, y };
}
