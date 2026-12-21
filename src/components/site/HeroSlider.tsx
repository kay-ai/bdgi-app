"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

type Labels = { label: string; prev: string; next: string; pause: string; play: string; goTo: string; slide: string };

const DELAY = 5000;

/**
 * The home hero's photographs, sliding. Swipe or scroll it (native scroll snap), use the arrows or
 * the dots, or let it play: it moves on every five seconds, rests while the pointer or focus is on
 * it or the tab is hidden, and starts paused for visitors who ask for reduced motion. The pause
 * button stops it for good (WCAG 2.2.2). `aside` sits in the bar under the photographs, before the
 * dots and arrows, so the hero's supporting line and action read as part of the carousel.
 */
export function HeroSlider({
  slides,
  labels,
  aside,
  inset = false,
}: {
  slides: ReactNode[];
  labels: Labels;
  aside?: ReactNode;
  /** One photograph at a time inside its parent's box, instead of a full-width track that peeks at the next. */
  inset?: boolean;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);
  const n = slides.length;

  const go = useCallback(
    (i: number) => {
      const el = track.current;
      const slide = el?.children[(i + n) % n] as HTMLElement | undefined;
      if (!el || !slide) return;
      const pad = parseFloat(getComputedStyle(el).paddingLeft) || 0;
      el.scrollTo({ left: slide.offsetLeft - pad, behavior: "smooth" });
    },
    [n],
  );

  // Which slide is in front: the one nearest the start line, or the last at the end of the track.
  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    if (el.scrollLeft >= el.scrollWidth - el.clientWidth - 4) return setActive(n - 1);
    const pad = parseFloat(getComputedStyle(el).paddingLeft) || 0;
    let best = 0;
    let dist = Infinity;
    Array.from(el.children).forEach((c, i) => {
      const d = Math.abs((c as HTMLElement).offsetLeft - pad - el.scrollLeft);
      if (d < dist) [best, dist] = [i, d];
    });
    setActive(best);
  };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);

  useEffect(() => {
    if (!playing || held) return;
    const id = window.setInterval(() => {
      // The design panel's Motion: Off also holds the slides still.
      if (!document.hidden && document.documentElement.dataset.motion !== "off") go(active + 1);
    }, DELAY);
    return () => window.clearInterval(id);
  }, [playing, held, active, go]);

  return (
    <div
      className={inset ? "slider slider--inset" : "slider"}
      role="region"
      aria-roledescription="carousel"
      aria-label={labels.label}
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <div className="slider__track" ref={track} onScroll={onScroll} aria-live={playing && !held ? "off" : "polite"}>
        {slides.map((s, i) => (
          <div
            key={i}
            className="slider__slide"
            data-on={i === active}
            role="group"
            aria-roledescription="slide"
            aria-label={labels.slide.replace("{n}", String(i + 1)).replace("{total}", String(n))}
          >
            {s}
          </div>
        ))}
      </div>
      <div className={inset ? "slider__bar" : "wrap slider__bar"}>
        {aside ? <div className="slider__aside">{aside}</div> : null}
        <div className="slider__nav">
        <div className="slider__dots">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              className="slider__dot"
              data-on={i === active}
              aria-label={labels.goTo.replace("{n}", String(i + 1))}
              aria-current={i === active ? "true" : undefined}
              onClick={() => go(i)}
            />
          ))}
        </div>
        <div className="slider__ctrls">
          <button type="button" className="slider__btn slider__btn--plain" onClick={() => setPlaying((p) => !p)} aria-label={playing ? labels.pause : labels.play}>
            {playing ? <Pause size={18} strokeWidth={2.5} /> : <Play size={18} strokeWidth={2.5} />}
          </button>
          <button type="button" className="slider__btn slider__btn--sky" onClick={() => go(active - 1)} aria-label={labels.prev}>
            <ChevronLeft size={22} strokeWidth={2.5} />
          </button>
          <button type="button" className="slider__btn slider__btn--gold" onClick={() => go(active + 1)} aria-label={labels.next}>
            <ChevronRight size={22} strokeWidth={2.5} />
          </button>
        </div>
        </div>
      </div>
    </div>
  );
}
