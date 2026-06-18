"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { MaskReveal } from "@/components/MaskReveal";
import { WorldMap } from "@/components/WorldMap";
import { FloatingLabels } from "@/components/FloatingLabels";
import { useI18n } from "@/i18n/I18nProvider";
import { useNormalizedMouse } from "@/lib/useMouse";

export function WhoWeAre({ active }: { active: boolean }) {
  const { t } = useI18n();
  const panelRef = useRef<HTMLDivElement>(null);
  const { x: mx, y: my } = useNormalizedMouse(panelRef);
  const w = t.who;

  return (
    <div className="relative h-full w-full overflow-hidden ambient-bg grain">
      <div className="mx-auto grid h-full max-w-[1500px] grid-cols-1 items-center gap-6 px-6 pb-20 pt-28 sm:px-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-10 lg:pb-16 lg:pt-32">
        {/* ---------------- LEFT ---------------- */}
        <div className="flex flex-col justify-center">
          <h2 className="display text-[clamp(1.55rem,3.3vw,3.1rem)]">
            <MaskReveal
              lines={[w.statement[0]]}
              show={active}
              baseDelay={0.35}
              stagger={0.11}
              lineClassName="cyan-gradient-text block"
            />
            <MaskReveal
              lines={w.statement.slice(1)}
              show={active}
              baseDelay={0.5}
              stagger={0.11}
              lineClassName="text-ink"
            />
          </h2>

          {/* metrics */}
          <div className="mt-10 grid max-w-xl grid-cols-2 gap-x-10 gap-y-7">
            {w.metrics.map((m, i) => (
              <motion.div
                key={m.value}
                className="border-l border-cyan/25 pl-4"
                initial={{ opacity: 0, y: 22 }}
                animate={active ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.8,
                  delay: 0.9 + i * 0.18,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <div className="text-[clamp(1.7rem,2.6vw,2.5rem)] font-bold leading-none tracking-tight text-glow">
                  <span className="cyan-gradient-text">{m.value}</span>
                </div>
                <div className="mt-2 text-xs leading-snug text-ink-soft sm:text-[0.8rem]">
                  {m.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ---------------- RIGHT ---------------- */}
        <div ref={panelRef} className="relative h-full min-h-[320px] w-full">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-full max-h-[72vh] w-full">
              <WorldMap active={active} locations={w.map.locations} />
            </div>
          </div>

          <FloatingLabels
            labels={w.capabilities}
            active={active}
            mx={mx}
            my={my}
          />
        </div>
      </div>
    </div>
  );
}
