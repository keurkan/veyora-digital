# VEYORA DIGITAL — Official Studio Website

**VEYORA DIGITAL transforms business ideas into powerful digital experiences.**

Independent digital studio founded by **Mohamed Saad**, based in Morocco and working with ambitious businesses worldwide.

---

## Tech Stack & Architecture

- **Frontend**: React 19, TypeScript, Tailwind CSS v4, Vite 6
- **Typography**: `Sora` (Display & Headings) + `Inter` (Editorial & UI)
- **Localization**: Instant client-side trilingual engine (`EN` default / `FR` / `ES` complete translation) preserving scroll position and multi-step form input
- **Native Web Platform Standards**:
  - Top-layer `<dialog>` modals (`showModal()`, `closedby="any"` + coordinate backdrop fallback, `overscroll-behavior: contain`) for Case Studies, Legal documents, and Mobile Navigation Drawer
  - Non-intrusive form validation (`onBlur` after interaction, instant error clearing on input, `aria-invalid` & dynamic `aria-describedby` synchronization, iOS zoom-safe `1rem` minimum input sizing)
  - LCP priority optimization (`fetchpriority="high"` on hero architectural monolith) & reduced-motion support
- **Backend API (`/api/inquiries`)**:
  - Embedded in Vite during `npm run dev` and served standalone via `server/prod.mjs` in production (`npm start`)
  - Validates all 5 inquiry steps server-side, applies IP rate limiting & honeypot spam filtering, atomically saves verified inquiries to `data/inquiries.json` with a `VYR-YYYY-XXXX` reference code, and optionally forwards via webhook (`INQUIRY_WEBHOOK_URL`) or Resend email (`RESEND_API_KEY`)

---

## Getting Started

```bash
# Install dependencies
npm install

# Run development server (Frontend + /api/inquiries middleware)
npm run dev

# Build for production
npm run build

# Start production server (serves dist/ + /api/inquiries on port 4173)
npm start
```

## Configuration

Copy `.env.example` to `.env` to customize contact endpoints or enable webhook/email forwarding:

- `VITE_STUDIO_EMAIL` — Studio contact email (defaults to verified studio email)
- `VITE_STUDIO_WHATSAPP` — WhatsApp international number in digits for fixed floating button & direct CTAs
- `VITE_STUDIO_INSTAGRAM_URL` / `VITE_STUDIO_LINKEDIN_URL` — Leave empty until official social profiles are live (renders an honest `Launching soon` badge instead of dead `#` links)
- `INQUIRY_WEBHOOK_URL` / `RESEND_API_KEY` — Optional external notification forwarding for `/api/inquiries`
