# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
- Individuals and families in a property dispute (title, possession, partition, encroachment) who need an advocate, often worried and unfamiliar with court process.
- Buyers, sellers and lenders who need a title opinion or a document drafted before a transaction.
- Small companies and founders who need contracts and agreements drafted or reviewed.
- Immediate audience for this build: the firm's CEO, reviewing a demo before launch.

## Product Purpose
Public website for TNR Law Associates. It explains the five practice areas, how a matter runs, and lets a visitor request an appointment (the team calls back). Success: a visitor understands what the firm handles and sends an appointment request.

## Positioning
One firm from the lower courts to the High Court, so the file and the advocate stay with the client through appeals. One advocate per matter. Three reminders for every hearing date (the day it is set, the next day, 48 hours before).

## Operating Context
Indian legal practice (Advocates Act; Bar Council of India Rule 36 restricts solicitation and advertising). Content must stay informational: no claims of results, rankings, testimonials or "best" language. English, en_IN.

## Capabilities and Constraints
- Routes: home, practice areas index + 5 area pages, about, FAQ, appointment, contact, privacy, 404, sitemap, robots.
- Appointment form posts to `/api/enquiries` (validation only; persistence is a later step). Indian mobile validation.
- Rule-based website assistant (chat) answering general questions; never gives legal advice.
- Stack: Next.js 16.5 (App Router, cacheComponents), React 19.3, Tailwind 4.3, lucide-react.
- **Confirmed by the CEO (2026-12-13):** the firm is in Bangalore and its High Court is the Karnataka High Court. Hero carousel has 4 slides: 3 in English (company profile) and 1 in Kannada (Vidhana Soudha). "What We Are Expert At" and the team section follow the reference site reddylaw.in.
- **Inferred for the demo, not confirmed:** phone, email, address, office hours, advocate names and team photos (stock photos, to be swapped for real ones). Marked as sample details on the site.

## Brand Commitments
- Name: TNR Law Associates. Tagline used so far: "Advocates and legal consultants".
- User direction (2026-12-11): light theme only, no navy anywhere; premium, professional, aesthetic; audience is clients.

## Evidence on Hand
No photos, testimonials, case results, credentials or enrolment numbers. Do not invent any of these. Advocate profiles use sample names labelled as such.

## Product Principles
1. Plain language over legal jargon; explain every step.
2. Information, never solicitation: comply with Bar Council Rule 36 in tone and claims.
3. Make the next step (request an appointment) obvious from every page.
4. Calm and certain: the visitor is often anxious; the site should reduce that.

## Accessibility & Inclusion
WCAG 2.2 AA: contrast, keyboard access, focus states, reduced motion. Audience includes older and less tech-literate visitors; generous text size and tap targets.
