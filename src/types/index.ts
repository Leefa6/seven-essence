export type ServiceCategory =
  | "Manicure"
  | "Pedicure"
  | "Manicure & Pedicure"
  | "Shape & Colour"
  | "Brow & Lash";

export interface Service {
  id: string;
  name: string;
  category: ServiceCategory;
  description: string;
  duration: string;
  priceFrom: number;
  featured?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role?: string;
  quote: string;
  rating: number;
}

export type GalleryFilter = "all" | "interior" | "nails" | "details";

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryFilter, "all">;
  aspect: "tall" | "wide" | "square";
  imageUrl: string;
}

export interface StaffMember {
  id: string;
  name: string;
  role: string;
  specialties: string[];
}

export interface TimeSlot {
  id: string;
  time: string;
  available: boolean;
}

export interface QuickReply {
  id: string;
  label: string;
  response: string;
}

export interface ExperienceHighlight {
  id: string;
  title: string;
  description: string;
  icon: string;
}
