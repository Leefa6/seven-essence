# Future Integrations

Architecture prepared for production backends. Search the codebase for integration markers.

## Booking

### Files

| Path | Purpose |
|------|---------|
| `src/services/booking/booking.service.ts` | Client service — replace stubs |
| `src/services/booking/types.ts` | Request/response types |
| `src/app/api/booking/route.ts` | `POST` create appointment |
| `src/app/api/booking/availability/route.ts` | `GET` time slots |
| `src/components/booking/BookingSection.tsx` | Full UI form |
| `src/components/booking/BookingConfirmationModal.tsx` | Success state |

### Search markers

- `BOOKING BACKEND INTEGRATION GOES HERE`

### Suggested flow

1. User selects service, staff, date → `GET /api/booking/availability`
2. User submits form → `POST /api/booking`
3. Provider sends confirmation email/SMS
4. Optional: deposit via Stripe in modal before confirm

### Providers to consider

Cal.com, Fresha, Square Appointments, custom PostgreSQL + cron reminders

---

## Chatbot (OpenAI / AI)

### Files

| Path | Purpose |
|------|---------|
| `src/services/chat/chat.service.ts` | Client — replace with API calls |
| `src/services/chat/types.ts` | Message/session types |
| `src/app/api/chat/route.ts` | Streaming `POST` endpoint |
| `src/components/chat/ChatbotWidget.tsx` | UI + quick replies + typing indicator |

### Search markers

- `OPENAI CHATBOT INTEGRATION GOES HERE`

### Suggested flow

1. Create session ID (cookie or localStorage)
2. `POST /api/chat` with `{ sessionId, message, history }`
3. Stream tokens to UI (SSE or `ReadableStream`)
4. Rate-limit; log for human handoff on booking intent

### Environment variables (future)

```
OPENAI_API_KEY=
CHAT_MODEL=gpt-4o-mini
```

---

## Assets to replace

| Folder | Content |
|--------|---------|
| `public/images/interior/` | Salon interior photography |
| `public/images/nails/` | Nail work portfolio |
| `public/images/branding/` | Logo, patterns |
| `public/videos/` | Ambient hero loops (optional) |
| `public/icons/` | Custom icon set |

Update `src/data/gallery.ts` and hero/about image URLs when assets are ready.

---

## Content to replace

- `src/data/contact.ts` — real address, phone, hours, socials
- `src/data/services.ts` — pricing, durations
- `src/data/staff.ts` — team roster
- `src/data/testimonials.ts` — verified reviews
- `src/data/faq.ts` — salon-specific FAQ
