"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Navigation } from "@/components/Navigation";
import { ProgressIndicator } from "@/components/ProgressIndicator";

export type DeckSlide = {
  id: string;
  label: string;
  render: (active: boolean) => React.ReactNode;
};

export function Deck({ slides }: { slides: DeckSlide[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = sectionRefs.current.findIndex(
              (el) => el === entry.target
            );
            if (index !== -1) setActive(index);
          }
        });
      },
      { threshold: 0.55 }
    );

    sectionRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [slides.length]);

  const goTo = useCallback((index: number) => {
    sectionRefs.current[index]?.scrollIntoView({ behavior: "smooth" });
  }, []);

  // Keyboard navigation for keynote-style control.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowDown", "PageDown", " "].includes(e.key)) {
        e.preventDefault();
        goTo(Math.min(active + 1, slides.length - 1));
      } else if (["ArrowUp", "PageUp"].includes(e.key)) {
        e.preventDefault();
        goTo(Math.max(active - 1, 0));
      } else if (e.key === "Home") {
        goTo(0);
      } else if (e.key === "End") {
        goTo(slides.length - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, goTo, slides.length]);

  return (
    <>
      <Navigation />
      <ProgressIndicator
        count={slides.length}
        active={active}
        labels={slides.map((s) => s.label)}
        onSelect={goTo}
      />
      <div ref={containerRef} className="deck">
        {slides.map((slide, i) => (
          <section
            key={slide.id}
            id={slide.id}
            ref={(el) => {
              sectionRefs.current[i] = el;
            }}
            className="slide"
          >
            {slide.render(active === i)}
          </section>
        ))}
      </div>
    </>
  );
}
