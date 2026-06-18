"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MaskReveal } from "@/components/MaskReveal";
import { useI18n } from "@/i18n/I18nProvider";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;

export function CaseStudies({ active }: { active: boolean }) {
  const { t } = useI18n();
  const c = t.cases;
  const [selected, setSelected] = useState(0);

  return (
    <div className="relative h-full w-full overflow-hidden ambient-bg grain">
      <div className="mx-auto grid h-full max-w-[1500px] grid-cols-1 items-center gap-8 px-6 pb-14 pt-24 sm:px-10 lg:grid-cols-[0.88fr_1.12fr] lg:gap-12">
        <div className="flex flex-col justify-center">
          <h2 className="display text-[clamp(1.8rem,3.4vw,3.2rem)] lg:whitespace-nowrap">
            <MaskReveal
              lines={c.headline}
              show={active}
              baseDelay={0.25}
              stagger={0.12}
              lineClassName="cyan-gradient-text"
            />
          </h2>

          <div className="mt-10 flex flex-col gap-2">
            {c.studies.map((study, i) => (
              <button
                key={study.client}
                type="button"
                onClick={() => setSelected(i)}
                onMouseEnter={() => setSelected(i)}
                className={cn(
                  "rounded-2xl border px-5 py-4 text-left transition-all duration-500",
                  selected === i
                    ? "border-cyan/35 bg-cyan/8 glow-ring"
                    : "border-white/8 bg-white/[0.02] hover:border-cyan/20"
                )}
              >
                <span
                  className={cn(
                    "text-[clamp(0.85rem,1.1vw,1rem)] font-semibold leading-snug transition-colors",
                    selected === i ? "text-ink" : "text-ink-soft"
                  )}
                >
                  {study.client}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="relative flex min-h-[280px] items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={c.studies[selected].client}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.55, ease: EASE }}
              className="glass-strong glow-ring relative w-full overflow-hidden rounded-3xl px-8 py-9 sm:px-10 sm:py-11"
            >
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(65% 55% at 100% 0%, rgba(3,201,227,0.12), transparent 70%)",
                }}
              />
              <span className="relative font-mono text-5xl font-bold leading-none text-cyan/15">
                {String(selected + 1).padStart(2, "0")}
              </span>
              <h3 className="relative mt-3 text-[clamp(1.2rem,1.8vw,1.55rem)] font-bold leading-tight text-ink">
                {c.studies[selected].client}
              </h3>
              <ul className="relative mt-7 flex flex-col gap-4">
                {c.studies[selected].points.map((point, pi) => (
                  <motion.li
                    key={point}
                    initial={{ opacity: 0, y: 12 }}
                    animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                    transition={{ duration: 0.45, delay: 0.1 + pi * 0.08, ease: EASE }}
                    className="flex items-start gap-3 border-l border-cyan/30 pl-4"
                  >
                    <span className="text-[clamp(0.88rem,1.05vw,1rem)] leading-snug text-ink-soft">
                      {point}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
