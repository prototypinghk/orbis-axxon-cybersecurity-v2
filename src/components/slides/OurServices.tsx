"use client";

import { motion } from "framer-motion";
import { MaskReveal } from "@/components/MaskReveal";
import { useI18n } from "@/i18n/I18nProvider";

const EASE = [0.16, 1, 0.3, 1] as const;

function ServiceIcon({ type }: { type: string }) {
  const paths: Record<string, React.ReactNode> = {
    shield: (
      <path
        d="M12 3L4 6.5V11.5C4 16 7.5 19.8 12 21C16.5 19.8 20 16 20 11.5V6.5L12 3Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    ),
    ai: (
      <>
        <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M12 3V5M12 19V21M3 12H5M19 12H21M5.6 5.6L7 7M17 17L18.4 18.4M18.4 5.6L17 7M7 17L5.6 18.4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </>
    ),
    siem: (
      <>
        <rect x="5" y="14" width="3" height="6" rx="0.5" fill="currentColor" opacity="0.7" />
        <rect x="10.5" y="10" width="3" height="10" rx="0.5" fill="currentColor" opacity="0.85" />
        <rect x="16" y="6" width="3" height="14" rx="0.5" fill="currentColor" />
      </>
    ),
    network: (
      <>
        <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.5" />
        <ellipse cx="12" cy="12" rx="3.5" ry="8" stroke="currentColor" strokeWidth="1.2" />
        <path d="M4 12H20" stroke="currentColor" strokeWidth="1.2" />
      </>
    ),
    identity: (
      <>
        <circle cx="9" cy="10" r="3" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M4 19C4.5 15.5 6.5 14 9 14C11.5 14 13.5 15.5 14 19"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M16 8L19 11L23 7"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </>
    ),
    training: (
      <>
        <path d="M4 9L12 5L20 9L12 13L4 9Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M7 11V16.5L12 19L17 16.5V11" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </>
    ),
  };

  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-cyan">
      {paths[type] ?? paths.shield}
    </svg>
  );
}

export function OurServices({ active }: { active: boolean }) {
  const { t } = useI18n();
  const s = t.services;

  return (
    <div className="relative h-full w-full overflow-hidden ambient-bg grain">
      <div className="mx-auto flex h-full max-w-[1500px] flex-col px-6 pb-12 pt-24 sm:px-10">
        <h2 className="display shrink-0 text-[clamp(1.8rem,3.2vw,3rem)] lg:whitespace-nowrap">
          <MaskReveal
            lines={s.headline}
            show={active}
            baseDelay={0.25}
            stagger={0.1}
            lineClassName="cyan-gradient-text"
          />
        </h2>

        <div className="mt-8 grid flex-1 auto-rows-fr grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {s.items.map((item, i) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{ duration: 0.65, delay: 0.45 + i * 0.09, ease: EASE }}
              className="glass-strong glow-ring group relative flex h-full flex-col overflow-hidden rounded-3xl px-5 py-6 sm:px-6 sm:py-7"
            >
              <div
                className="pointer-events-none absolute inset-0 rounded-3xl"
                style={{
                  background:
                    "radial-gradient(75% 55% at 0% 0%, rgba(3,201,227,0.11), transparent 65%)",
                }}
              />
              <span className="absolute right-5 top-5 font-mono text-3xl font-bold leading-none text-cyan/12 sm:text-4xl">
                {String(i + 1).padStart(2, "0")}
              </span>

              <div className="relative flex items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-cyan/25 bg-cyan/10 shadow-[0_0_20px_rgba(3,201,227,0.12)]">
                  <ServiceIcon type={item.icon} />
                </span>
                <h3 className="pr-10 text-[clamp(0.88rem,1.1vw,1.02rem)] font-bold leading-snug text-ink">
                  {item.title}
                </h3>
              </div>

              <p className="relative mt-5 flex-1 border-l border-cyan/30 pl-4 text-[clamp(0.78rem,0.95vw,0.88rem)] leading-relaxed text-ink-soft">
                {item.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}
