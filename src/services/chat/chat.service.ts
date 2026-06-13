import { chatbotGreeting, quickReplies } from "@/data/chatbot";
import type { ChatMessage, ChatRequest, ChatResponse } from "./types";

/**
 * OPENAI CHATBOT INTEGRATION GOES HERE
 *
 * Replace with streaming API route:
 * - POST /api/chat
 * - Pass sessionId + message history
 * - Stream tokens from OpenAI / Anthropic / custom assistant
 */

export function createWelcomeMessage(): ChatMessage {
  return {
    id: "welcome",
    role: "assistant",
    content: chatbotGreeting,
    createdAt: new Date().toISOString(),
  };
}

export async function sendMessage(
  request: ChatRequest
): Promise<ChatResponse> {
  // OPENAI CHATBOT INTEGRATION GOES HERE
  const quick = quickReplies.find(
    (q) => q.label.toLowerCase() === request.message.toLowerCase()
  );

  await new Promise((r) => setTimeout(r, 600));

  return {
    message: {
      id: `msg-${Date.now()}`,
      role: "assistant",
      content:
        quick?.response ??
        "Thank you for reaching out. Our AI concierge will be connected soon — please use the booking section or call the salon for immediate assistance.",
      createdAt: new Date().toISOString(),
    },
  };
}
