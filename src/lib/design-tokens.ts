export const colors = {
  primary: "#03C9E3",
  secondary: "#0192AF",
  background: {
    deep: "#07131B",
    mid: "#081018",
    light: "#0B1620",
  },
  surface: "#0F1C27",
  glow: "rgba(3, 201, 227, 0.15)",
  accent: "rgba(3, 201, 227, 0.30)",
} as const;

export const typography = {
  display: "var(--font-display)",
  body: "var(--font-body)",
} as const;

export const motion = {
  slow: 1.2,
  medium: 0.8,
  fast: 0.4,
  stagger: 0.15,
} as const;

export const slides = [
  { id: "title", label: { bg: "Начало", en: "Opening" } },
  { id: "who-we-are", label: { bg: "Кои сме ние", en: "Who We Are" } },
] as const;

export type SlideId = (typeof slides)[number]["id"];
