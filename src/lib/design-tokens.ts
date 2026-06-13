/**
 * Seven Essence design tokens
 * Adapted from Taste Skill (design-taste-frontend) + Editorial Luxury salon palette
 * Dials: DESIGN_VARIANCE 8 | MOTION_INTENSITY 6 | VISUAL_DENSITY 4
 */

export const tasteDials = {
  designVariance: 8,
  motionIntensity: 6,
  visualDensity: 4,
} as const;

export const colors = {
  ivory: "#F1EDE5",
  camel: "#A96E4F",
  sage: "#7F8367",
  matteBlack: "#1C1C1C",
  oak: "#B28B67",
  greige: "#D9D3CC",
  glow: "#F4D8B2",
  canvas: "#F9FAFB",
  surface: "#FFFFFF",
  ink: "#18181B",
  steel: "#71717A",
} as const;

export const spacing = {
  sectionY: "py-24 md:py-32 lg:py-40",
  sectionYCompact: "py-20 md:py-28",
  container: "mx-auto max-w-[1400px] px-4 md:px-8 lg:px-12",
  contentMax: "max-w-[65ch]",
  displayMax: "max-w-4xl",
} as const;

export const radius = {
  bezelOuter: "rounded-[2.5rem]",
  bezelInner: "rounded-[calc(2.5rem-0.375rem)]",
  pill: "rounded-full",
  card: "rounded-[2rem]",
} as const;

export const shadow = {
  diffusion:
    "shadow-[0_20px_40px_-15px_rgba(28,28,28,0.06)]",
  diffusionHover:
    "shadow-[0_28px_56px_-18px_rgba(169,110,79,0.12)]",
  innerHighlight:
    "shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]",
  whisperBorder: "border border-matte-black/[0.06]",
} as const;

export const typography = {
  display:
    "font-serif text-[clamp(2.5rem,6vw,4.75rem)] leading-[1.05] tracking-[-0.03em]",
  h2: "font-serif text-[clamp(2rem,4vw,3.25rem)] leading-[1.1] tracking-[-0.025em]",
  h3: "font-serif text-2xl md:text-3xl leading-tight tracking-tight",
  body: "text-base leading-[1.65] text-matte-black/70",
  eyebrow:
    "text-[10px] font-medium uppercase tracking-[0.28em] text-camel",
  label:
    "text-[10px] font-medium uppercase tracking-[0.2em] text-matte-black/45",
} as const;

export const easings = {
  luxury: [0.32, 0.72, 0, 1] as const,
  entrance: [0.16, 1, 0.3, 1] as const,
} as const;
