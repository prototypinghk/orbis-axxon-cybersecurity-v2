"use client";

import { motion } from "framer-motion";
import { useI18n } from "@/i18n/I18nProvider";
import { LANGS, type Lang } from "@/i18n/dictionary";
import { cn } from "@/lib/utils";

export function LanguageSwitch() {
  const { lang, setLang, t } = useI18n();

  return (
    <div
      role="group"
      aria-label={t.nav.languageAria}
      className="glass relative flex items-center gap-1 rounded-full p-1 glow-ring"
    >
      {LANGS.map((code: Lang) => {
        const active = lang === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLang(code)}
            aria-pressed={active}
            className={cn(
              "relative z-10 rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] transition-colors duration-300",
              active ? "text-bg-950" : "text-ink-soft hover:text-ink"
            )}
          >
            {active && (
              <motion.span
                layoutId="lang-pill"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
                className="absolute inset-0 -z-10 rounded-full"
                style={{
                  background:
                    "linear-gradient(135deg, #03c9e3 0%, #0192af 100%)",
                  boxShadow: "0 0 22px rgba(3,201,227,0.55)",
                }}
              />
            )}
            {code.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}
