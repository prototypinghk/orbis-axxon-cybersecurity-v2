/**
 * Language state management with data-attribute translation system.
 */
class LanguageManager {
  /** @type {'en' | 'bg'} */
  #lang = "en";

  /** @type {Set<(lang: 'en' | 'bg') => void>} */
  #listeners = new Set();

  constructor() {
    this.#lang = this.#detectInitial();
  }

  #detectInitial() {
    const stored = localStorage.getItem("deck-lang");
    if (stored === "en" || stored === "bg") return stored;
    return "en";
  }

  get() {
    return this.#lang;
  }

  set(lang) {
    if (lang !== "en" && lang !== "bg") return;
    if (lang === this.#lang) return;

    document.documentElement.classList.add("lang-switching");
    this.#lang = lang;
    localStorage.setItem("deck-lang", lang);
    document.documentElement.lang = lang === "bg" ? "bg" : "en";

    this.#applyToDOM();
    this.#listeners.forEach((fn) => fn(lang));

    requestAnimationFrame(() => {
      setTimeout(() => {
        document.documentElement.classList.remove("lang-switching");
      }, 150);
    });
  }

  toggle() {
    this.set(this.#lang === "en" ? "bg" : "en");
  }

  subscribe(fn) {
    this.#listeners.add(fn);
    return () => this.#listeners.delete(fn);
  }

  /**
   * Resolve bilingual field from data object.
   * @param {{ en: string; bg: string }} field
   */
  t(field) {
    return field[this.#lang];
  }

  /**
   * Apply data-lang-en / data-lang-bg attributes across the DOM.
   */
  #applyToDOM() {
    document.querySelectorAll("[data-lang-en]").forEach((el) => {
      const en = el.getAttribute("data-lang-en");
      const bg = el.getAttribute("data-lang-bg");
      if (!en || !bg) return;

      if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
        el.placeholder = this.#lang === "en" ? en : bg;
      } else {
        el.textContent = this.#lang === "en" ? en : bg;
      }
    });
  }

  /**
   * Create a span with bilingual data attributes.
   * @param {{ en: string; bg: string }} field
   * @param {string} [className]
   */
  createText(field, className = "") {
    const span = document.createElement("span");
    span.setAttribute("data-lang-en", field.en);
    span.setAttribute("data-lang-bg", field.bg);
    span.textContent = field[this.#lang];
    if (className) span.className = className;
    return span;
  }

  init() {
    this.#applyToDOM();
    document.documentElement.lang = this.#lang === "bg" ? "bg" : "en";
  }
}
