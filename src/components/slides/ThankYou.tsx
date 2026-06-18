"use client";

import { motion } from "framer-motion";
import { MaskReveal } from "@/components/MaskReveal";
import { useI18n } from "@/i18n/I18nProvider";

const EASE = [0.16, 1, 0.3, 1] as const;

export function ThankYou({ active }: { active: boolean }) {
  const { t } = useI18n();
  const c = t.closing;

  return (
    <div className="relative h-full w-full overflow-hidden ambient-bg grain">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(3,201,227,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(3,201,227,0.5) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(55% 45% at 72% 55%, rgba(3,201,227,0.1), transparent 70%)",
        }}
      />

      <div className="relative mx-auto flex h-full max-w-[1500px] flex-col justify-center px-6 pb-14 pt-24 sm:px-10">
        <div className="max-w-2xl">
          <h2 className="display text-[clamp(2rem,4vw,3.6rem)]">
            <MaskReveal
              lines={c.headline}
              show={active}
              baseDelay={0.25}
              stagger={0.12}
              lineClassName="cyan-gradient-text"
            />
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.9, delay: 0.55, ease: EASE }}
            className="mt-8 max-w-xl text-[clamp(1rem,1.35vw,1.15rem)] leading-relaxed text-ink"
          >
            {c.message}
          </motion.p>

          <motion.a
            href={c.ctaHref}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.85, delay: 0.75, ease: EASE }}
            className="glow-ring mt-10 inline-flex items-center justify-center rounded-2xl border border-cyan/45 bg-cyan/15 px-8 py-4 text-[clamp(0.95rem,1.2vw,1.05rem)] font-bold tracking-wide text-ink shadow-[0_0_32px_rgba(3,201,227,0.2)] transition-all hover:border-cyan/70 hover:bg-cyan/25 hover:shadow-[0_0_40px_rgba(3,201,227,0.35)]"
          >
            {c.ctaLabel}
          </motion.a>
        </div>
      </div>
    </div>
  );
}
