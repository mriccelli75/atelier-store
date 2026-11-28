"use client";

import { useEffect, useState } from "react";
import { ArrowUpIcon } from "@/components/icons";

/** Scroll distance, in viewport heights, before the button appears. */
const SHOW_AFTER_VIEWPORTS = 1.5;

/**
 * Fixed "back to top" control, shown once the page has scrolled well past the
 * first screen. Hidden (and removed from the tab order) until then.
 */
export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setVisible(window.scrollY > window.innerHeight * SHOW_AFTER_VIEWPORTS);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    // Move keyboard focus to the top of the page too, so the next Tab starts
    // from the header rather than from where the button was.
    document
      .querySelector<HTMLElement>("header a[href], header button")
      ?.focus({ preventScroll: true });
  };

  return (
    <button
      type="button"
      aria-label="Back to top"
      title="Back to top"
      onClick={scrollToTop}
      inert={!visible}
      className={`fixed right-gutter bottom-[calc(var(--spacing-gutter)+env(safe-area-inset-bottom,0px))] z-30 inline-flex size-11 items-center justify-center border border-line-strong bg-paper/90 text-ink backdrop-blur-sm transition-[opacity,translate,background-color,color] hover:bg-ink hover:text-paper ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"
      }`}
    >
      <ArrowUpIcon />
    </button>
  );
}
