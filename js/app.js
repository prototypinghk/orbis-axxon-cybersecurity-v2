/**
 * Application orchestrator — initializes deck, language, and navigation.
 */
class DeckApp {
  #lang = new LanguageManager();
  #nav = new NavigationManager(SLIDES.length);

  init() {
    this.#setupFontLoading();
    this.#renderSlides();
    this.#lang.init();
    this.#setupLangToggle();
    this.#setupNavigation();
    this.#nav.bindKeyboard();
    this.#nav.bindTouch();
    this.#updateUI(this.#nav.current);
  }

  #setupFontLoading() {
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        document.documentElement.classList.add("fonts-loaded");
      });
    } else {
      document.documentElement.classList.add("fonts-loaded");
    }
  }

  #renderSlides() {
    const deck = document.getElementById("deck");
    if (!deck) return;
    const renderer = new SlideRenderer(deck);
    renderer.render();
  }

  #setupLangToggle() {
    const btnEn = document.getElementById("lang-en");
    const btnBg = document.getElementById("lang-bg");

    const syncButtons = (lang) => {
      btnEn?.classList.toggle("active", lang === "en");
      btnBg?.classList.toggle("active", lang === "bg");
      if (btnEn) btnEn.setAttribute("aria-pressed", String(lang === "en"));
      if (btnBg) btnBg.setAttribute("aria-pressed", String(lang === "bg"));
    };

    btnEn?.addEventListener("click", () => this.#lang.set("en"));
    btnBg?.addEventListener("click", () => this.#lang.set("bg"));

    this.#lang.subscribe(syncButtons);
    syncButtons(this.#lang.get());
  }

  #setupNavigation() {
    const prevBtn = document.getElementById("nav-prev");
    const nextBtn = document.getElementById("nav-next");
    const dotsContainer = document.getElementById("nav-dots");
    const counter = document.getElementById("nav-counter");

    if (dotsContainer) {
      dotsContainer.innerHTML = "";
      SLIDES.forEach((_, i) => {
        const dot = document.createElement("button");
        dot.className = "nav-dot";
        dot.setAttribute("aria-label", `Go to slide ${i + 1}`);
        dot.addEventListener("click", () => this.#nav.goTo(i));
        dotsContainer.append(dot);
      });
    }

    prevBtn?.addEventListener("click", () => this.#nav.prev());
    nextBtn?.addEventListener("click", () => this.#nav.next());

    this.#nav.subscribe((index) => this.#updateUI(index));
  }

  #updateUI(index) {
    const slides = document.querySelectorAll(".slide");
    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === index);
      slide.classList.toggle("exit-left", i < index);
    });

    const dots = document.querySelectorAll(".nav-dot");
    dots.forEach((dot, i) => dot.classList.toggle("active", i === index));

    const prevBtn = document.getElementById("nav-prev");
    const nextBtn = document.getElementById("nav-next");
    const counter = document.getElementById("nav-counter");

    if (prevBtn) prevBtn.disabled = index === 0;
    if (nextBtn) nextBtn.disabled = index === SLIDES.length - 1;
    if (counter) counter.textContent = `${index + 1} / ${SLIDES.length}`;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const app = new DeckApp();
  app.init();
});
