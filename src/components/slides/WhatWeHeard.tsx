"use client";

import { motion } from "framer-motion";
import { MaskReveal } from "@/components/MaskReveal";
import { useI18n } from "@/i18n/I18nProvider";

const EASE = [0.16, 1, 0.3, 1] as const;

function Bubble({
  title,
  text,
  variant,
}: {
  title: string;
  text: string;
  variant: "problem" | "solution";
}) {
  const isProblem = variant === "problem";

  return (
    <div
      className="relative overflow-hidden rounded-2xl border px-4 py-3 sm:px-5 sm:py-3.5"
      style={{
        borderColor: isProblem ? "rgba(248, 113, 113, 0.35)" : "rgba(52, 211, 153, 0.35)",
        background: isProblem
          ? "linear-gradient(135deg, rgba(248, 113, 113, 0.1) 0%, rgba(248, 113, 113, 0.03) 100%)"
          : "linear-gradient(135deg, rgba(52, 211, 153, 0.1) 0%, rgba(52, 211, 153, 0.03) 100%)",
        boxShadow: isProblem
          ? "inset 0 0 24px rgba(248, 113, 113, 0.04)"
          : "inset 0 0 24px rgba(52, 211, 153, 0.04)",
      }}
    >
      <p
        className={`text-[clamp(0.78rem,0.95vw,0.9rem)] font-bold leading-snug ${
          isProblem ? "text-red-100" : "text-emerald-100"
        }`}
      >
        {title}
      </p>
      <p className="mt-2 text-[clamp(0.74rem,0.9vw,0.84rem)] leading-snug text-ink">
        {text}
      </p>
    </div>
  );
}

export function WhatWeHeard({ active }: { active: boolean }) {
  const { t } = useI18n();
  const h = t.heard;

  return (
    <div className="relative h-full w-full overflow-hidden ambient-bg grain">
      <div className="mx-auto flex h-full max-w-[1500px] flex-col px-6 pb-10 pt-24 sm:px-10">
        <h2 className="display shrink-0 text-[clamp(1.6rem,3vw,2.8rem)] lg:whitespace-nowrap">
          <MaskReveal
            lines={h.headline}
            show={active}
            baseDelay={0.25}
            stagger={0.12}
            lineClassName="text-ink"
          />
        </h2>

        <div className="mt-5 flex min-h-0 flex-1 flex-col justify-center overflow-y-auto lg:mt-4">
          {/* column subheadings */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.6, delay: 0.35, ease: EASE }}
            className="mb-3 hidden grid-cols-[1fr_auto_1fr] gap-3 lg:grid"
          >
            <p className="text-[clamp(0.85rem,1.1vw,1rem)] font-bold uppercase tracking-[0.12em] text-red-200/90">
              {h.problemsColumn}
            </p>
            <div className="w-7" />
            <p className="text-[clamp(0.85rem,1.1vw,1rem)] font-bold uppercase tracking-[0.12em] text-emerald-200/90">
              {h.toolsColumn}
            </p>
          </motion.div>

          {/* mobile column labels */}
          <div className="mb-2 flex gap-4 lg:hidden">
            <p className="flex-1 text-xs font-bold uppercase tracking-[0.1em] text-red-200/90">
              {h.problemsColumn}
            </p>
            <p className="flex-1 text-xs font-bold uppercase tracking-[0.1em] text-emerald-200/90">
              {h.toolsColumn}
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:gap-2.5">
            {h.pairs.map((pair, i) => (
              <motion.div
                key={pair.problemTitle}
                initial={{ opacity: 0, y: 16 }}
                animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                transition={{ duration: 0.55, delay: 0.4 + i * 0.08, ease: EASE }}
                className="grid grid-cols-1 items-stretch gap-2 lg:grid-cols-[1fr_auto_1fr] lg:gap-3"
              >
                <Bubble
                  title={pair.problemTitle}
                  text={pair.problemText}
                  variant="problem"
                />

                <div className="hidden items-center justify-center px-1 lg:flex">
                  <svg width="28" height="14" viewBox="0 0 28 14" fill="none" aria-hidden>
                    <path
                      d="M0 7H22M22 7L17 2M22 7L17 12"
                      stroke="rgba(3, 201, 227, 0.55)"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                <Bubble
                  title={pair.solutionTitle}
                  text={pair.solutionText}
                  variant="solution"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
