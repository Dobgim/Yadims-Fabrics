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

/**
 * Text rises out of an invisible slot, like a line being pulled up from
 * beneath a fold. Pair with a parent that has `overflow-hidden`, or use
 * `maskUp` on its own, which clips itself.
 */
export const maskUp: Variants = {
  // Negative insets leave room for italic overhangs and descenders, which a
  // plain `inset(0)` would shave off once the animation has finished.
  hidden: { opacity: 0, y: "0.6em", clipPath: "inset(-20% -10% 100% -10%)" },
  show: {
    opacity: 1,
    y: "0em",
    clipPath: "inset(-20% -10% -20% -10%)",
    transition: { duration: 0.95, ease: luxeEase },
  },
};

/** A hairline that draws itself outward from the centre. */
export const drawRule: Variants = {
  hidden: { opacity: 0, scaleX: 0 },
  show: { opacity: 1, scaleX: 1, transition: { duration: 1.1, ease: luxeEase } },
};

/**
 * Imagery unrolls upward, like a bolt of cloth laid out on the cutting table,
 * while the picture inside settles from a slight zoom.
 */
export const curtain: Variants = {
  hidden: { clipPath: "inset(100% 0% 0% 0%)" },
  show: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 1.1, ease: luxeEase } },
};

export const curtainImage: Variants = {
  hidden: { scale: 1.18 },
  show: { scale: 1, transition: { duration: 1.4, ease: luxeEase } },
};

/** Standard viewport config: triggers smoothly as soon as the element approaches the viewport. */
export const inView = { once: true, amount: 0.08, margin: "0px 0px -30px 0px" } as const;
