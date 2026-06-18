export type Language = "bg" | "en";

export const LANGUAGE_STORAGE_KEY = "orbis-presentation-lang";

export const copy = {
  title: {
    headline: {
      bg: "AXXON CYBERSECURITY PRESENTATION",
      en: "AXXON CYBERSECURITY PRESENTATION",
    },
    subtitle: {
      bg: "Enterprise-Level Cybersecurity\nPowered by Agentic AI",
      en: "Enterprise-Level Cybersecurity\nPowered by Agentic AI",
    },
    preparedFor: {
      bg: "Подготвено за Axxon Bulgaria.",
      en: "Prepared for Axxon Bulgaria.",
    },
  },
  whoWeAre: {
    statement: {
      bg: "Enterprise Cybersecurity.\nPowered by Agentic AI.",
      en: "Enterprise Cybersecurity.\nPowered by Agentic AI.",
    },
    metrics: [
      {
        value: "2015",
        label: { bg: "Основана", en: "Founded" },
      },
      {
        value: "60+",
        label: {
          bg: "Експерти по киберсигурност и технологии",
          en: "Cybersecurity & Technology Professionals",
        },
      },
      {
        value: "Forbes",
        label: { bg: "Представени през 2024", en: "Featured in 2024" },
      },
      {
        value: "24/7",
        label: { bg: "Security Operations", en: "Security Operations" },
      },
    ],
    infrastructure: {
      bg: "Защита на критична инфраструктура",
      en: "Protecting Critical Infrastructure",
    },
    bottom: {
      bg: "Technology. Expertise. Continuous Protection.",
      en: "Technology. Expertise. Continuous Protection.",
    },
    capabilities: [
      {
        bg: "Cybersecurity Services",
        en: "Cybersecurity Services",
      },
      {
        bg: "Agentic AI Expertise",
        en: "Agentic AI Expertise",
      },
      {
        bg: "Critical Infrastructure Protection",
        en: "Critical Infrastructure Protection",
      },
      {
        bg: "End-to-End Security Solutions",
        en: "End-to-End Security Solutions",
      },
      {
        bg: "Security Operations",
        en: "Security Operations",
      },
      {
        bg: "Incident Response",
        en: "Incident Response",
      },
    ],
    locations: {
      sofia: { bg: "София", en: "Sofia" },
      burgas: { bg: "Бurgas", en: "Burgas" },
      munich: { bg: "Мюнхен", en: "Munich" },
      houston: { bg: "Хюстън", en: "Houston" },
    },
  },
} as const;

export function t<T extends Record<Language, string>>(
  lang: Language,
  entry: T,
): string {
  return entry[lang];
}
