/**
 * Shared Framer Motion presets for USELESS™.
 * Uses only GPU-composited properties (transform, opacity) and luxury easing.
 */

export const LUXURY_EASE = [0.22, 1, 0.36, 1];

export const VIEWPORT_ONCE = {
  once: true,
  amount: "some",
};

export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay,
      ease: LUXURY_EASE,
    },
  }),
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: (delay = 0) => ({
    opacity: 1,
    transition: {
      duration: 0.6,
      delay,
      ease: LUXURY_EASE,
    },
  }),
};

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

export const drawerSlide = {
  hidden: { x: "100%" },
  visible: {
    x: 0,
    transition: {
      duration: 0.45,
      ease: LUXURY_EASE,
    },
  },
  exit: {
    x: "100%",
    transition: {
      duration: 0.35,
      ease: LUXURY_EASE,
    },
  },
};

export const modalPanel = {
  hidden: { opacity: 0, scale: 0.96, y: 12 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: LUXURY_EASE,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.97,
    y: 8,
    transition: {
      duration: 0.25,
      ease: LUXURY_EASE,
    },
  },
};
