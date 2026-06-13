import { NextResponse } from "next/server";
import { fetchAvailability } from "@/services/booking/booking.service";

/**
 * BOOKING BACKEND INTEGRATION GOES HERE
 * GET /api/booking/availability?serviceId=&staffId=&date=
 */

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const serviceId = searchParams.get("serviceId") ?? "";
  const staffId = searchParams.get("staffId") ?? "";
  const date = searchParams.get("date") ?? "";

  if (!serviceId || !staffId || !date) {
    return NextResponse.json(
      { error: "Missing serviceId, staffId, or date" },
      { status: 400 }
    );
  }

  const slots = await fetchAvailability({ serviceId, staffId, date });
  return NextResponse.json({ slots });
}
