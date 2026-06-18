"use client";

import { motion } from "framer-motion";
import { OrbisLogo } from "@/components/OrbisLogo";
import { LanguageSwitch } from "@/components/LanguageSwitch";

export function Navigation() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-5 sm:px-10 sm:py-7"
    >
      <a
        href="#title"
        className="pointer-events-auto block h-6 opacity-90 transition-opacity hover:opacity-100 sm:h-7"
        aria-label="Orbis Digital Services"
      >
        <OrbisLogo />
      </a>

      <div className="pointer-events-auto">
        <LanguageSwitch />
      </div>
    </motion.header>
  );
}
