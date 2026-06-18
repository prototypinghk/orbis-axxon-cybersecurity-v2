"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MaskReveal } from "@/components/MaskReveal";
import { useI18n } from "@/i18n/I18nProvider";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;
const REVEAL_BASE_MS = 500;
const REVEAL_STAGGER_MS = 320;

function stepPosition(index: number) {
  return 8 + (index / 4) * 84;
}

export function Roadmap({ active }: { active: boolean }) {
  const { t } = useI18n();
  const r = t.roadmap;
  const [shieldStep, setShieldStep] = useState(0);
  const [revealed, setRevealed] = useState<Set<number>>(() => new Set());

  useEffect(() => {
    if (!active) {
      setShieldStep(0);
      setRevealed(new Set());
      return;
    }

    const timeouts = r.steps.map((_, i) =>
      window.setTimeout(() => {
        setRevealed((prev) => {
          if (prev.has(i)) return prev;
          const next = new Set(prev);
          next.add(i);
          return next;
        });
      }, REVEAL_BASE_MS + i * REVEAL_STAGGER_MS)
    );

    return () => timeouts.forEach(clearTimeout);
  }, [active, r.steps]);

  const handleStepSelect = (index: number) => {
    if (!active) return;
    setShieldStep(index);
  };

  return (
    <div className="relative h-full w-full overflow-hidden ambient-bg grain">
      <div className="mx-auto flex h-full max-w-[1500px] flex-col px-6 pb-10 pt-24 sm:px-10">
        <h2 className="display shrink-0 text-[clamp(1.8rem,3.4vw,3.2rem)]">
          <MaskReveal
            lines={r.headline}
            show={active}
            baseDelay={0.25}
            stagger={0.12}
            lineClassName="cyan-gradient-text"
          />
        </h2>

        <div className="relative mt-6 flex flex-1 flex-col justify-center pb-12">
          <div className="relative mx-auto w-full max-w-6xl px-2">
            <div className="relative h-[min(52vh,420px)]">
              <div className="absolute left-[8%] right-[8%] top-1/2 h-px -translate-y-1/2 bg-white/15" />

              <motion.div
                className="pointer-events-none absolute top-1/2 z-30 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center"
                animate={{ left: `${stepPosition(shieldStep)}%` }}
                transition={{ duration: 0.65, ease: EASE }}
              >
                <span className="absolute inset-0 rounded-full bg-cyan/20 blur-lg" />
                <span className="relative flex h-11 w-11 items-center justify-center rounded-full border border-cyan/45 bg-bg-900/95 text-xl shadow-[0_0_28px_rgba(3,201,227,0.5)]">
                  🛡️
                </span>
              </motion.div>

              {r.steps.map((step, i) => {
                const isAbove = i % 2 === 1;
                const isCurrent = shieldStep === i;
                const isRevealed = revealed.has(i);
                const left = `${stepPosition(i)}%`;

                return (
                  <div
                    key={step.number}
                    className="absolute top-1/2 -translate-x-1/2"
                    style={{ left }}
                  >
                    <div
                      className={cn(
                        "absolute left-1/2 w-px -translate-x-1/2 bg-white/20",
                        isAbove ? "bottom-1/2 h-16" : "top-1/2 h-16"
                      )}
                    />

                    <button
                      type="button"
                      onClick={() => handleStepSelect(i)}
                      onMouseEnter={() => handleStepSelect(i)}
                      className={cn(
                        "absolute left-1/2 top-1/2 z-20 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border font-mono text-sm font-bold transition-all duration-500",
                        isCurrent
                          ? "border-cyan bg-cyan/25 text-cyan glow-ring scale-110"
                          : "border-white/20 bg-bg-900/90 text-ink-dim hover:border-cyan/35 hover:text-cyan/80"
                      )}
                    >
                      {step.number}
                    </button>

                    <div
                      className={cn(
                        "absolute left-1/2 w-[min(11.5rem,17.5vw)] -translate-x-1/2",
                        isAbove ? "bottom-[calc(50%+2.75rem)]" : "top-[calc(50%+2.75rem)]"
                      )}
                    >
                      {isRevealed && (
                        <motion.div
                          initial={{ opacity: 0, y: isAbove ? 10 : -10, scale: 0.94 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          transition={{ duration: 0.4, ease: EASE }}
                          className={cn(
                            "glass-strong rounded-2xl border px-3.5 py-3.5 text-left shadow-[0_8px_32px_rgba(0,0,0,0.35)] sm:px-4 sm:py-4",
                            isCurrent
                              ? "border-cyan/35 shadow-[0_0_28px_rgba(3,201,227,0.12)]"
                              : "border-white/12"
                          )}
                        >
                          <span
                            className={cn(
                              "mb-1.5 block text-[clamp(0.6rem,0.72vw,0.7rem)] font-semibold uppercase tracking-[0.16em]",
                              isCurrent ? "text-cyan" : "text-cyan/70"
                            )}
                          >
                            {r.phaseLabel} {step.number}
                          </span>
                          <p className="text-[clamp(0.8rem,1vw,0.92rem)] font-semibold leading-snug text-ink">
                            {step.title}
                            {step.started && i === 0 && (
                              <span className="mt-1.5 block text-[clamp(0.56rem,0.68vw,0.64rem)] font-medium uppercase tracking-wider text-cyan/85">
                                ✓ {r.startedLabel}
                              </span>
                            )}
                          </p>
                          <ul className="mt-2.5 flex flex-col gap-1.5 border-t border-white/10 pt-2.5">
                            {step.points.map((point) => (
                              <li
                                key={point}
                                className="text-[clamp(0.7rem,0.86vw,0.8rem)] leading-snug text-ink/90"
                              >
                                {point}
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <p className="absolute bottom-1 left-0 right-0 text-center text-[0.65rem] uppercase tracking-[0.2em] text-ink-dim">
            {r.hint}
          </p>
        </div>
      </div>
    </div>
  );
}
