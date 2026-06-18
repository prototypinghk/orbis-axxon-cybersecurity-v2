"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type Props = {
  count: number;
  active: number;
  labels: string[];
  onSelect: (index: number) => void;
};

export function ProgressIndicator({ count, active, labels, onSelect }: Props) {
  return (
    <div className="pointer-events-none fixed right-5 top-1/2 z-50 hidden -translate-y-1/2 flex-col items-end gap-4 sm:flex">
      {Array.from({ length: count }).map((_, i) => {
        const isActive = i === active;
        return (
          <button
            key={i}
            type="button"
            onClick={() => onSelect(i)}
            aria-label={labels[i] ?? `Slide ${i + 1}`}
            aria-current={isActive}
            className="pointer-events-auto group flex items-center gap-3"
          >
            <span
              className={cn(
                "whitespace-nowrap text-[0.62rem] font-medium uppercase tracking-[0.2em] opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100",
                isActive ? "text-ink" : "translate-x-1 text-ink-dim"
              )}
            >
              {labels[i]}
            </span>
            <span className="relative flex h-2.5 w-2.5 items-center justify-center">
              <span
                className={cn(
                  "block rounded-full transition-all duration-500",
                  isActive
                    ? "h-2.5 w-2.5 bg-cyan"
                    : "h-1.5 w-1.5 bg-ink-dim/50 group-hover:bg-ink-soft"
                )}
              />
              {isActive && (
                <motion.span
                  layoutId="progress-halo"
                  className="absolute inset-0 rounded-full"
                  style={{ boxShadow: "0 0 16px 3px rgba(3,201,227,0.7)" }}
                />
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}
