import type { QuickReply } from "@/types";

export const chatbotGreeting =
  "Hi, welcome to Seven Essence. Would you like help choosing a service or booking an appointment?";

export const quickReplies: QuickReply[] = [
  {
    id: "qr-services",
    label: "View services",
    response:
      "We offer manicures, pedicures, gel polish, builder gel, nail art, and luxury spa rituals. Scroll to Services or tap Book Appointment to explore.",
  },
  {
    id: "qr-booking",
    label: "Booking help",
    response:
      "Select your service, preferred artist, date, and time in the booking section below. Online confirmation will be available soon — for now, call us to confirm.",
  },
  {
    id: "qr-hours",
    label: "Opening hours",
    response:
      "Tuesday – Saturday: 9:00 AM – 8:00 PM. Sunday: 10:00 AM – 5:00 PM. Closed Mondays.",
  },
  {
    id: "qr-location",
    label: "Location",
    response:
      "Seven Essence — 24 Calm Street, Mediterranean Quarter. Near the waterfront promenade. Parking available on Rue des Olives.",
  },
];
