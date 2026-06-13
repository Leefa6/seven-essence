export interface BookingClient {
  name: string;
  email: string;
  phone?: string;
  notes?: string;
}

export interface BookingRequest {
  serviceId: string;
  staffId: string;
  date: string;
  timeSlotId: string;
  client: BookingClient;
}

export interface BookingConfirmation {
  id: string;
  status: "pending" | "confirmed" | "cancelled";
  scheduledAt: string;
  serviceName: string;
  staffName: string;
}

export interface AvailabilityQuery {
  serviceId: string;
  staffId: string;
  date: string;
}

export interface AvailabilitySlot {
  id: string;
  time: string;
  available: boolean;
}
