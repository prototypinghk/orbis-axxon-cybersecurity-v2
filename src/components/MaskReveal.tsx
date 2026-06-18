"use client";

import { motion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";

const lineVariants: Variants = {
  hidden: { y: "115%" },
  show: (i: number) => ({
    y: "0%",
    transition: {
      duration: 1.1,
      delay: i,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

/**
 * Editorial text-mask reveal — each line slides up from behind a clip mask.
 */
export function MaskReveal({
  lines,
  className,
  lineClassName,
  show = true,
  baseDelay = 0,
  stagger = 0.12,
}: {
  lines: string[];
  className?: string;
  lineClassName?: string | ((index: number, total: number) => string);
  show?: boolean;
  baseDelay?: number;
  stagger?: number;
}) {
  return (
    <span className={className}>
      {lines.map((line, i) => (
        <span key={`${line}-${i}`} className="mask-line">
          <motion.span
            className={cn(
              "mask-line-inner",
              typeof lineClassName === "function"
                ? lineClassName(i, lines.length)
                : lineClassName
            )}
            style={{ willChange: "transform" }}
            custom={baseDelay + i * stagger}
            variants={lineVariants}
            initial="hidden"
            animate={show ? "show" : "hidden"}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
