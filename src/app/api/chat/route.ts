import { NextResponse } from "next/server";

/**
 * OPENAI CHATBOT INTEGRATION GOES HERE
 *
 * POST /api/chat — stream assistant responses
 * Validate session, rate-limit, log for support handoff
 */

export async function POST() {
  return NextResponse.json(
    {
      error: "Chat API not connected",
      message: "OPENAI CHATBOT INTEGRATION GOES HERE",
    },
    { status: 501 }
  );
}
