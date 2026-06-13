import type { Service } from "@/types";

export const serviceCategories = [
  "Manicure",
  "Pedicure",
  "Manicure & Pedicure",
  "Shape & Colour",
  "Brow & Lash",
] as const;

export const services: Service[] = [
  // ── Manicure ─────────────────────────────────────────────────────────────
  {
    id: "manicure-simple",
    name: "Classic Manicure",
    category: "Manicure",
    description:
      "Shaping, cuticle care, and a pristine lacquer finish for naturally refined nails.",
    duration: "30 min",
    priceFrom: 15,
    featured: false,
  },
  {
    id: "manicure-semi",
    name: "Semi-permanent Manicure",
    category: "Manicure",
    description:
      "Long-lasting gel colour with meticulous prep, chip-resistant finish, and lasting shine.",
    duration: "45 min",
    priceFrom: 20,
    featured: true,
  },
  {
    id: "manicure-reinforced",
    name: "Manicure with Reinforced Base",
    category: "Manicure",
    description:
      "Strength-building base treatment combined with a full manicure — ideal for fragile nails.",
    duration: "55 min",
    priceFrom: 25,
    featured: false,
  },
  {
    id: "manicure-french",
    name: "French Manicure (Semi-permanent)",
    category: "Manicure",
    description:
      "The timeless French finish reimagined in long-wear gel — clean, elegant, enduring.",
    duration: "50 min",
    priceFrom: 23,
    featured: false,
  },
  {
    id: "removal-manicure",
    name: "Removal & Classic Manicure",
    category: "Manicure",
    description:
      "Gentle semi-permanent removal followed immediately by a full classic manicure.",
    duration: "35 min",
    priceFrom: 18,
    featured: false,
  },
  {
    id: "removal-only",
    name: "Semi-permanent Removal",
    category: "Manicure",
    description:
      "Safe, careful removal of semi-permanent gel without damage to the natural nail.",
    duration: "10 min",
    priceFrom: 3,
    featured: false,
  },

  // ── Pedicure ─────────────────────────────────────────────────────────────
  {
    id: "pedicure-simple",
    name: "Classic Pedicure",
    category: "Pedicure",
    description:
      "Restorative foot care with gentle exfoliation, cuticle work, and a polished finish.",
    duration: "45 min",
    priceFrom: 19,
    featured: false,
  },
  {
    id: "pedicure-semi",
    name: "Semi-permanent Pedicure",
    category: "Pedicure",
    description:
      "Long-wear gel pedicure with full nail prep and colour that stays flawless all summer.",
    duration: "45 min",
    priceFrom: 22,
    featured: true,
  },
  {
    id: "pedicure-french",
    name: "French Pedicure (Semi-permanent)",
    category: "Pedicure",
    description:
      "Elegant white-tip French finish on the feet in lasting semi-permanent gel.",
    duration: "50 min",
    priceFrom: 25,
    featured: false,
  },
  {
    id: "pedicure-therapeutic",
    name: "Therapeutic Pedicure",
    category: "Pedicure",
    description:
      "Deep restorative pedicure focused on skin health, callus care, and nail renewal.",
    duration: "55 min",
    priceFrom: 22,
    featured: false,
  },

  // ── Manicure & Pedicure Combos ───────────────────────────────────────────
  {
    id: "mani-pedi-classic",
    name: "Manicure & Pedicure Classic",
    category: "Manicure & Pedicure",
    description:
      "The full hands-and-feet ritual in one visit — classic finish, complete care.",
    duration: "1 hr 15 min",
    priceFrom: 34,
    featured: true,
  },
  {
    id: "mani-pedi-semi",
    name: "Manicure & Pedicure Semi-permanent",
    category: "Manicure & Pedicure",
    description:
      "Long-wear gel colour for both hands and feet — coordinated, chip-free, and lasting.",
    duration: "1 hr 30 min",
    priceFrom: 42,
    featured: true,
  },
  {
    id: "mani-pedi-mens",
    name: "Men's Manicure & Pedicure",
    category: "Manicure & Pedicure",
    description:
      "A clean, no-fuss grooming ritual for hands and feet — precise and understated.",
    duration: "1 hr",
    priceFrom: 30,
    featured: false,
  },

  // ── Shape & Colour ───────────────────────────────────────────────────────
  {
    id: "shape-simple-polish",
    name: "Shape & Simple Polish",
    category: "Shape & Colour",
    description:
      "Quick nail shaping and a fresh coat of classic lacquer for a neat, polished look.",
    duration: "15 min",
    priceFrom: 10,
    featured: false,
  },
  {
    id: "shape-semi-polish",
    name: "Shape & Semi-permanent Polish",
    category: "Shape & Colour",
    description:
      "Shaping and long-wear gel colour application — a fast refresh with lasting results.",
    duration: "30 min",
    priceFrom: 16,
    featured: false,
  },
  {
    id: "simple-colour",
    name: "Simple Nail Polish",
    category: "Shape & Colour",
    description:
      "A quick colour refresh with classic lacquer — perfect between appointments.",
    duration: "10 min",
    priceFrom: 7,
    featured: false,
  },

  // ── Brow & Lash ──────────────────────────────────────────────────────────
  {
    id: "brow-lamination",
    name: "Brow Lamination",
    category: "Brow & Lash",
    description:
      "Lifts and sets brow hairs into a full, defined shape that lasts up to 6 weeks.",
    duration: "45 min",
    priceFrom: 20,
    featured: false,
  },
  {
    id: "lash-lift",
    name: "Lash Lift",
    category: "Brow & Lash",
    description:
      "A semi-permanent curl that opens the eye without extensions — natural, elegant, low-maintenance.",
    duration: "45 min",
    priceFrom: 20,
    featured: false,
  },
  {
    id: "henna-brows",
    name: "Henna Brow Tint",
    category: "Brow & Lash",
    description:
      "Rich natural henna colour for defined brows with a soft, filled-in finish.",
    duration: "30 min",
    priceFrom: 10,
    featured: false,
  },
];
