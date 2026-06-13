# Seven Essence

Premium nail salon frontend prototype — **Taste Skill aesthetic × luxury organic wellness**.

Built with Next.js App Router, TypeScript, Tailwind CSS v4, Framer Motion, shadcn/ui primitives, and Lucide icons.

## Design foundation

Visual language adapted from [leonxlnx/taste-skill](https://github.com/leonxlnx/taste-skill):

- Editorial Luxury vibe (warm ivory, camel, sage)
- Dials: variance **8**, motion **6**, density **4**
- Double-bezel cards, floating glass nav, spring motion, stagger reveals

See **[DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md)** for tokens, typography, and component map.  
See **[FUTURE_INTEGRATIONS.md](./FUTURE_INTEGRATIONS.md)** for booking + chatbot wiring.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production check
npm start
```

## Site sections

1. Hero — asymmetric split, editorial imagery  
2. About — brand story + pillars  
3. Services — filtered cards (mock data)  
4. Gallery — masonry + category filters  
5. Experience — dark ambient highlights  
6. Testimonials — bezel review cards  
7. Booking — full UI + placeholder API + confirmation modal  
8. Chatbot — floating panel, quick replies, typing animation  
9. Contact — hours, map placeholder  
10. Footer — minimal luxury  

## Project structure

```
src/
├── app/                    # Layout, page, API routes
├── components/
│   ├── design/             # Taste-adapted design system
│   ├── sections/           # Page sections
│   ├── booking/            # Booking UI
│   ├── chat/               # Chatbot UI
│   ├── layout/             # Header, Footer
│   └── ui/                 # shadcn-style primitives
├── data/                   # Mock content
├── lib/                    # Tokens, motion presets
└── services/
    ├── booking/            # Placeholder booking service
    └── chat/               # Placeholder chat service

public/images/              # Drop real assets here
```

## What to replace before launch

- [ ] Logo → `public/images/branding/`
- [ ] Salon photos → `public/images/interior/`, `nails/`
- [ ] Services & pricing → `src/data/services.ts`
- [ ] Staff → `src/data/staff.ts`
- [ ] Contact & socials → `src/data/contact.ts`
- [ ] Map embed → `ContactSection.tsx`
- [ ] Booking backend → `src/services/booking/`, `src/app/api/booking/`
- [ ] AI chat → `src/services/chat/`, `src/app/api/chat/`
- [ ] Legal pages, SEO, analytics

## License

Private client prototype.
