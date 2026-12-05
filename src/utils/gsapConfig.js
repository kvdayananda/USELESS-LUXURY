import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Checks whether the user prefers reduced motion.
 */
export function prefersReducedMotion() {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Creates a GSAP context scoped to a root ref, skipping motion when
 * the user prefers reduced motion. Returns a cleanup function.
 */
export function createScrollContext(scopeRef, setupFn) {
  if (!scopeRef?.current || prefersReducedMotion()) {
    return () => {};
  }

  const ctx = gsap.context(() => {
    setupFn(gsap, ScrollTrigger);
  }, scopeRef);

  return () => ctx.revert();
}

export { gsap, ScrollTrigger };
