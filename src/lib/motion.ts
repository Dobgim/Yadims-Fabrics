import type { Transition, Variants } from "framer-motion";

/** Shared easing — matches the `ease-luxe` Tailwind timing function. */
export const luxeEase = [0.22, 1, 0.36, 1] as const;

export const luxeTransition: Transition = { duration: 0.75, ease: luxeEase };

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: luxeTransition },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.85, ease: luxeEase } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  show: { opacity: 1, scale: 1, transition: luxeTransition },
};

/**
 * Horizontal offsets are kept modest to avoid horizontal scrolling
 * before the element reaches its in-view position.
 */
export const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -18 },
  show: { opacity: 1, x: 0, transition: luxeTransition },
};

export const slideInRight: Variants = {
  hidden: { opacity: 0, x: 18 },
  show: { opacity: 1, x: 0, transition: luxeTransition },
};

/** Parent variant that cascades children gracefully. */
export function stagger(delayChildren = 0.04, staggerChildren = 0.08): Variants {
  return {
    hidden: {},
    show: { transition: { delayChildren, staggerChildren } },
  };
}

/** Reveal used for editorial imagery and featured sections. */
export const revealUp: Variants = {
  hidden: { opacity: 0, y: 28, scale: 0.98 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 1.0, ease: luxeEase },
  },
};

/** Standard viewport config: triggers smoothly as soon as the element approaches the viewport. */
export const inView = { once: true, amount: 0.08, margin: "0px 0px -30px 0px" } as const;
