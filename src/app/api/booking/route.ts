import { NextResponse } from "next/server";

/**
 * BOOKING BACKEND INTEGRATION GOES HERE
 *
 * POST /api/booking — create appointment
 * Wire to booking.service.ts + database / external provider
 */

export async function POST() {
  return NextResponse.json(
    {
      error: "Booking API not connected",
      message: "BOOKING BACKEND INTEGRATION GOES HERE",
    },
    { status: 501 }
  );
}
