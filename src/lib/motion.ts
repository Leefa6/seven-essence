/**
 * Framer Motion presets — Taste Skill spring physics + stagger orchestration
 */

export const springLuxury = {
  type: "spring" as const,
  stiffness: 100,
  damping: 20,
};

export const springSnappy = {
  type: "spring" as const,
  stiffness: 280,
  damping: 28,
};

const easeEntrance = [0.16, 1, 0.3, 1] as [number, number, number, number];

export const fadeUpReveal = {
  hidden: {
    opacity: 0,
    y: 24,
    filter: "blur(6px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.8,
      ease: easeEntrance,
    },
  },
};

export const fadeUpRevealLight = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: easeEntrance },
  },
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.08,
    },
  },
};

export const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: easeEntrance },
  },
};

export const imageHover = {
  rest: { scale: 1 },
  hover: {
    scale: 1.04,
    transition: springLuxury,
  },
};

export const viewportOnce = {
  once: true,
  margin: "-80px" as const,
};
