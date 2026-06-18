"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";
import { cn } from "@/lib/utils";

type Slot = {
  top: string;
  left?: string;
  right?: string;
  depth: number; // parallax strength (px)
  delay: number; // float animation offset
};

// Positions arranged around the map perimeter, kept clear of the city nodes.
const SLOTS: Slot[] = [
  { top: "34%", left: "-2%", depth: 26, delay: 0 }, // Cybersecurity Services — mid-left (clear of caption)
  { top: "9%", right: "1%", depth: 18, delay: 1.4 }, // Agentic AI — top-right
  { top: "72%", left: "-1%", depth: 32, delay: 0.7 }, // Critical Infra — lower-left
  { top: "50%", right: "-2%", depth: 22, delay: 2.1 }, // End-to-End — mid-right (above Burgas)
  { top: "90%", left: "7%", depth: 28, delay: 1.1 }, // Security Ops — bottom-left
  { top: "92%", right: "9%", depth: 16, delay: 0.4 }, // Incident Response — bottom-right
];

export function FloatingLabels({
  labels,
  active,
  mx,
  my,
}: {
  labels: string[];
  active: boolean;
  mx: MotionValue<number>;
  my: MotionValue<number>;
}) {
  return (
    <div className="pointer-events-none absolute inset-0 z-20 hidden lg:block">
      {labels.map((label, i) => {
        const slot = SLOTS[i % SLOTS.length];
        return (
          <Chip
            key={label}
            label={label}
            slot={slot}
            index={i}
            active={active}
            mx={mx}
            my={my}
          />
        );
      })}
    </div>
  );
}

function Chip({
  label,
  slot,
  index,
  active,
  mx,
  my,
}: {
  label: string;
  slot: Slot;
  index: number;
  active: boolean;
  mx: MotionValue<number>;
  my: MotionValue<number>;
}) {
  const x = useTransform(mx, [-1, 1], [-slot.depth, slot.depth]);
  const y = useTransform(my, [-1, 1], [-slot.depth * 0.6, slot.depth * 0.6]);

  return (
    <motion.div
      className="absolute"
      style={{
        top: slot.top,
        left: slot.left,
        right: slot.right,
        x,
        y,
      }}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={active ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
      transition={{
        duration: 0.9,
        delay: 1.2 + index * 0.12,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <div
        className={cn(
          "glass flex items-center gap-2.5 rounded-full px-4 py-2.5 glow-ring animate-float"
        )}
        style={{ animationDelay: `${slot.delay}s` }}
      >
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-cyan" />
        </span>
        <span className="whitespace-nowrap text-[0.78rem] font-medium tracking-wide text-ink">
          {label}
        </span>
      </div>
    </motion.div>
  );
}
