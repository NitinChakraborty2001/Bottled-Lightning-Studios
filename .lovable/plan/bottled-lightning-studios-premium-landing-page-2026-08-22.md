# Bottled Lightning Studios — Premium Landing Page

A single, cinematic landing page in the "Cinematic studio glass" direction: near-black backdrop, electric cyan accent, glass-panel cards, Space Grotesk display + Outfit body type.

## Page structure (top to bottom)

1. Sticky glass navigation — logo mark, Services / Experience / Investment links, outlined "Get Started" CTA.
2. Hero — cinematic studio-glass background image, availability pill, "Unlock Your Game's Success!", supporting line, two CTAs.
3. Stats bar — 30+ years experience, 50+ games released, 20+ companies helped, $10M+ revenue generated.
4. Services grid — the five services (Ignite Player Passion, Unlock Revenue Potential, Deliver On Time, Garner Acclaim, Secure Your Future) plus a sixth "Request specialized audit" CTA cell.
5. Trusted by — Lucasfilm Games, KRAFTON, 2K Games, AccelByte, Striking Distance, Midwest Games.
6. Why choose us / mission — the four differentiators (industry experience, customized solutions, global network, documented successes) with the mission and values statements, styled to match the services grid.
7. Engagement models — three pricing tiers: On-Demand & Workshops (from $300/hr, with workshop and audit price detail), Advisory Retainer (custom monthly, marked Recommended), Fractional CTO (from $8,000/mo).
8. Testimonials — three executive quotes (Junaili Lie, Ben Kvalo, Albert Kim) with names and titles.
9. Footer — "Operational Parameters" accordion combining the four engagement boundaries and the four FAQs, next to a contact card with <info@bl-studios.com>, +1 (415) 419-5257, PO Box 456, Little River, CA 95456, plus a link to the Google Business Profile. Bottom bar credits Mark James, Principal.

## Notes

- All headline, body, pricing and testimonial copy comes verbatim (or lightly tightened) from the brief — no invented claims.
- Contact actions are direct mailto/tel links; no backend, database, or form submission handling.
- Trusted-by names render as styled wordmarks, not third-party logo files.

## Technical

- Rewrite `src/routes/index.tsx` as the landing page, composed from section components under `src/components/landing/`.
- Port the direction's tokens into `src/styles.css` as semantic oklch tokens (background, foreground, muted, accent/primary, border, glass surface) with matching radii; load Space Grotesk and Outfit via a `<link>` in `src/routes/__root.tsx`.
- Generate one hero image (cinematic dark glass studio with cyan light streaks) into `src/assets/` and import it.
- Add route `head()` metadata: unique title, description, og/twitter tags, plus LocalBusiness JSON-LD with address, phone, and email. Single H1, semantic sections, alt text on the hero image.
- Restrained motion: scroll-reveal fades and hover states only, matching the direction.
