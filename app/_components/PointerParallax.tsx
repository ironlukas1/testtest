"use client";

import { useEffect } from "react";

/** Scale of the floating hero bubbles. An author-facing knob in the design file. */
const BUBBLE_SCALE = 1.3;

/**
 * Publishes pointer position to <html> as --mx/--my in the range -0.5..0.5, which
 * the hero and craft sections multiply by a per-element pixel budget to parallax.
 * Renders nothing, so every section around it stays a server component.
 */
export default function PointerParallax() {
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--bs", String(BUBBLE_SCALE));

    const onMove = (event: MouseEvent) => {
      root.style.setProperty(
        "--mx",
        (event.clientX / window.innerWidth - 0.5).toFixed(4),
      );
      root.style.setProperty(
        "--my",
        (event.clientY / window.innerHeight - 0.5).toFixed(4),
      );
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return null;
}
