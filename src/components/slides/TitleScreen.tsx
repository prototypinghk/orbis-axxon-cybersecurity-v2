"use client";

import { motion } from "framer-motion";
import { ParticleNetworkSphere } from "@/components/ParticleNetworkSphere";
import { MaskReveal } from "@/components/MaskReveal";
import { useI18n } from "@/i18n/I18nProvider";

export function TitleScreen({ active }: { active: boolean }) {
  const { t } = useI18n();
  const show = active;

  return (
    <div className="relative h-full w-full overflow-hidden ambient-bg grain">
      {/* 1. Background network sphere */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0, scale: 1.08 }}
        animate={show ? { opacity: 1, scale: 1 } : { opacity: 0 }}
        transition={{ duration: 2.4, ease: [0.16, 1, 0.3, 1] }}
      >
        <ParticleNetworkSphere
          pointCount={950}
          className="h-full w-full"
        />
        {/* soft center bloom */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(48% 48% at 50% 48%, rgba(3,201,227,0.10), rgba(3,201,227,0) 70%)",
          }}
        />
        {/* legibility gradient */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(70% 60% at 50% 50%, rgba(7,19,27,0.55) 0%, rgba(7,19,27,0.2) 45%, rgba(7,19,27,0.78) 100%)",
          }}
        />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6 text-center">
        <h1 className="display text-balance text-[clamp(2.1rem,6.4vw,6.4rem)]">
          <MaskReveal
            className="mask-lines-compact"
            lines={t.title.headline}
            show={show}
            baseDelay={1.0}
            stagger={0.12}
            lineClassName={(i, total) =>
              i === total - 1 ? "cyan-gradient-text" : "text-ink"
            }
          />
        </h1>
      </div>

      {/* Bottom meta */}
      <motion.div
        className="absolute inset-x-0 bottom-8 z-10 flex flex-col items-center gap-5 sm:bottom-10"
        initial={{ opacity: 0 }}
        animate={show ? { opacity: 1 } : {}}
        transition={{ duration: 1.4, delay: 2.0 }}
      >
        <div className="flex flex-col items-center gap-2 text-ink-dim">
          <span className="text-[0.6rem] uppercase tracking-[0.3em]">
            {t.title.scroll}
          </span>
          <motion.span
            className="block h-7 w-px bg-gradient-to-b from-cyan/70 to-transparent"
            animate={{ scaleY: [0.3, 1, 0.3], opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "top" }}
          />
        </div>
      </motion.div>
    </div>
  );
}
