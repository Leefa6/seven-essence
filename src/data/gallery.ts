import type { GalleryItem } from "@/types";

/**
 * Gallery layout — 3-column CSS grid
 * "wide"   = md:col-span-2  (landscape shots)
 * "tall"   = md:row-span-2  (portrait nail close-ups)
 * "square" = 1×1 (accent shots)
 */
export const galleryItems: GalleryItem[] = [
  // ── Row 1 ──────────────────────────────────────────────────────────────
  {
    id: "g-int-exterior",
    title: "Seven Essence, Pangrati",
    category: "interior",
    aspect: "wide",
    imageUrl: "/images/Exterior/Exterior outside.png",
  },
  {
    id: "g-nails-pearl",
    title: "Pearl aurora",
    category: "nails",
    aspect: "tall",
    imageUrl: "/images/nails/pearl-shimmer.webp",
  },

  // ── Row 2 ──────────────────────────────────────────────────────────────
  {
    id: "g-nails-red",
    title: "Deep crimson shimmer",
    category: "nails",
    aspect: "square",
    imageUrl: "/images/nails/red-shimmer.jpg",
  },
  {
    id: "g-nails-evileye",
    title: "Evil eye detail",
    category: "nails",
    aspect: "square",
    imageUrl: "/images/nails/evil-eye-pink.jpg",
  },

  // ── Row 3 ──────────────────────────────────────────────────────────────
  {
    id: "g-int-floor",
    title: "The salon floor",
    category: "interior",
    aspect: "wide",
    imageUrl: "/images/interior/salon-floor.jpg",
  },
  {
    id: "g-nails-purple",
    title: "Violet chrome",
    category: "nails",
    aspect: "tall",
    imageUrl: "/images/nails/purple-chrome.webp",
  },

  // ── Row 4 ──────────────────────────────────────────────────────────────
  {
    id: "g-int-private",
    title: "Private treatment room",
    category: "interior",
    aspect: "square",
    imageUrl: "/images/interior/Private room.png",
  },
  {
    id: "g-int-overhead",
    title: "Workstations & palm mural",
    category: "interior",
    aspect: "square",
    imageUrl: "/images/interior/salon-overhead.jpg",
  },
];
