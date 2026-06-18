"use client";

import { motion } from "framer-motion";
import { MaskReveal } from "@/components/MaskReveal";
import { useI18n } from "@/i18n/I18nProvider";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Differentiators({ active }: { active: boolean }) {
  const { t } = useI18n();
  const d = t.differentiators;

  return (
    <div className="relative h-full w-full overflow-hidden ambient-bg grain">
      <div className="mx-auto flex h-full max-w-[1500px] flex-col px-6 pb-14 pt-24 sm:px-10">
        <h2 className="display shrink-0 text-[clamp(1.35rem,2.8vw,3rem)] lg:whitespace-nowrap">
          <MaskReveal
            lines={d.headline}
            show={active}
            baseDelay={0.25}
            stagger={0.12}
            lineClassName="cyan-gradient-text"
          />
        </h2>

        <div className="mt-10 grid flex-1 grid-cols-1 gap-5 lg:grid-cols-3 lg:gap-6">
          {d.pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 30 }}
              animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.7, delay: 0.5 + i * 0.15, ease: EASE }}
              className="glass-strong glow-ring relative flex flex-col rounded-3xl px-6 py-7 sm:px-7 sm:py-8"
            >
              <div
                className="pointer-events-none absolute inset-0 rounded-3xl"
                style={{
                  background:
                    "radial-gradient(80% 60% at 50% 0%, rgba(3,201,227,0.1), transparent 70%)",
                }}
              />
              <span className="relative font-mono text-4xl font-bold leading-none text-cyan/20">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="relative mt-4 text-[clamp(1.05rem,1.5vw,1.3rem)] font-bold leading-tight text-ink">
                {pillar.title}
              </h3>

              <ul className="relative mt-5 flex flex-col gap-2.5">
                <li className="flex items-start gap-2 text-sm leading-snug text-ink-soft">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rotate-45 bg-cyan/70" />
                  {pillar.subtitle}
                </li>
                {pillar.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2 text-sm leading-snug text-ink-soft"
                  >
                    <span className="mt-1.5 h-1 w-1 shrink-0 rotate-45 bg-cyan/70" />
                    {point}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
