import { timeSlots } from "@/data/timeSlots";
import type {
  AvailabilityQuery,
  AvailabilitySlot,
  BookingConfirmation,
  BookingRequest,
} from "./types";

/**
 * BOOKING BACKEND INTEGRATION GOES HERE
 *
 * Replace this placeholder service with real API calls:
 * - GET  /api/booking/availability
 * - POST /api/booking
 * - GET  /api/booking/:id
 *
 * Suggested providers: Cal.com, Fresha, Square Appointments, custom REST
 */

export async function fetchAvailability(
  _query: AvailabilityQuery
): Promise<AvailabilitySlot[]> {
  // BOOKING BACKEND INTEGRATION GOES HERE
  // return fetch(`/api/booking/availability?...`).then(r => r.json())
  await simulateLatency();
  return timeSlots;
}

export async function createBooking(
  _request: BookingRequest
): Promise<BookingConfirmation> {
  // BOOKING BACKEND INTEGRATION GOES HERE
  // return fetch('/api/booking', { method: 'POST', body: JSON.stringify(request) })
  await simulateLatency();
  return {
    id: `SE-${Date.now().toString(36).toUpperCase()}`,
    status: "pending",
    scheduledAt: new Date().toISOString(),
    serviceName: "Placeholder service",
    staffName: "Placeholder artist",
  };
}

function simulateLatency(ms = 400) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
