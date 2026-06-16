/**
 * Slide navigation with keyboard, touch, and UI controls.
 */
class NavigationManager {
  /** @type {number} */
  #current = 0;

  /** @type {number} */
  #total = 0;

  /** @type {Set<(index: number) => void>} */
  #listeners = new Set();

  #touchStartX = 0;
  #touchStartY = 0;

  constructor(totalSlides) {
    this.#total = totalSlides;
  }

  get current() {
    return this.#current;
  }

  get total() {
    return this.#total;
  }

  subscribe(fn) {
    this.#listeners.add(fn);
    return () => this.#listeners.delete(fn);
  }

  #notify() {
    this.#listeners.forEach((fn) => fn(this.#current));
  }

  goTo(index) {
    if (index < 0 || index >= this.#total || index === this.#current) return;
    this.#current = index;
    this.#notify();
  }

  next() {
    this.goTo(this.#current + 1);
  }

  prev() {
    this.goTo(this.#current - 1);
  }

  bindKeyboard() {
    document.addEventListener("keydown", (e) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      switch (e.key) {
        case "ArrowRight":
        case "ArrowDown":
        case " ":
        case "PageDown":
          e.preventDefault();
          this.next();
          break;
        case "ArrowLeft":
        case "ArrowUp":
        case "PageUp":
          e.preventDefault();
          this.prev();
          break;
        case "Home":
          e.preventDefault();
          this.goTo(0);
          break;
        case "End":
          e.preventDefault();
          this.goTo(this.#total - 1);
          break;
      }
    });
  }

  bindTouch() {
    const deck = document.getElementById("deck");
    if (!deck) return;

    deck.addEventListener(
      "touchstart",
      (e) => {
        this.#touchStartX = e.changedTouches[0].screenX;
        this.#touchStartY = e.changedTouches[0].screenY;
      },
      { passive: true }
    );

    deck.addEventListener(
      "touchend",
      (e) => {
        const dx = e.changedTouches[0].screenX - this.#touchStartX;
        const dy = e.changedTouches[0].screenY - this.#touchStartY;

        if (Math.abs(dx) < 50 || Math.abs(dy) > Math.abs(dx)) return;

        if (dx < 0) this.next();
        else this.prev();
      },
      { passive: true }
    );
  }
}
