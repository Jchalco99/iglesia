export const motionTokens = {
  duration: {
    instant: 0.12,
    fast: 0.2,
    normal: 0.36,
    slow: 0.65,
  },
  easing: {
    smooth: [0.22, 1, 0.36, 1] as const,
    sharp: [0.4, 0, 0.2, 1] as const,
  },
  distance: {
    sm: 8,
    md: 16,
    lg: 24,
  },
  stagger: 0.07,
} as const;

export const springs = {
  snappy: { type: 'spring' as const, stiffness: 320, damping: 30 },
  gentle: { type: 'spring' as const, stiffness: 160, damping: 22 },
  layoutNav: { type: 'spring' as const, stiffness: 260, damping: 28 },
} as const;

export const viewportOnce = { once: true, amount: 0.2 } as const;

export function getRevealProps(
  reduce: boolean | null,
  delay = 0,
  distance: number = motionTokens.distance.md,
) {
  return {
    initial: { opacity: 0, y: reduce ? 0 : distance },
    whileInView: { opacity: 1, y: 0 },
    viewport: viewportOnce,
    transition: {
      duration: reduce ? motionTokens.duration.instant : motionTokens.duration.normal,
      delay: reduce ? 0 : delay,
      ease: motionTokens.easing.smooth,
    },
  };
}
