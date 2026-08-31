# LUMINA NOIR — Sensation Spa by JK

Brand + build spec for the Sensation Spa funnel site. The site itself is the source of truth; this document records the system behind it.

**Positioning:** Brampton's private glow studio — medical-aesthetic results with a personal, gentle hand.
**Tagline (used everywhere):** *Glow, privately. Results, visibly.*
**Primary KPI:** Book Now clicks into Setmore (`https://sensationspa.setmore.com/book`).
**Secondary KPIs:** call taps (`tel:+16478780539`), text taps (`sms:`), Instagram follows (`@sensationspa_byjk`).

---

## 1. Sitemap

| Page | File | Role in funnel |
|---|---|---|
| Home | `index.html` | Primary funnel — hero → proof → problem/outcome → signature cards → first-visit path → Jaspreet → reviews → objection-killer FAQ → location → IG → final CTA |
| Treatments | `treatments.html` | Full menu with filter chips (Facials · Waxing · Body · Corrective · Add-ons), comparison callout, corrective consult hub |
| About | `about.html` | Story, credentials, ethos, professional contraindications ("when I'll ask you to wait") |
| Reviews | `reviews.html` | 5.0 × 64 proof page + Google/Setmore write-a-review links |
| Book | `book.html` | Full-width Setmore embed, call/text, rewritten policy (`#policy`), 8-question FAQ with FAQPage schema |

Global on every page: announcement bar, sticky header, footer, sticky mobile Book·Call bar, slide-up deposit prompt (20 s or exit intent, once per session).

## 2. Color tokens

| Token | Hex | Use |
|---|---|---|
| `--ivory-mist` | `#F6F1EB` | Alternate section background |
| `--warm-porcelain` | `#FBF7F2` | Page background, text on espresso |
| `--blush-quartz` | `#E8C9C4` | Accents, step numbers, media fallback |
| `--dusty-rose` | `#C98986` | Signature, strikethroughs, map pin, "women only" tag |
| `--champagne-gold` | `#C6A36A` | Eyebrows, stars, hairlines, CTA hover fill |
| `--deep-espresso` | `#2A211C` | Ink, primary CTA fill, dark sections |
| `--soft-sage` | `#B7C4B2` | Reserved — tiny accents only |
| Card white | `#FFFFFF` | Cards |

**CTA rule:** one primary style everywhere — espresso fill + gold hairline; hover = gold fill + espresso text. Ghost buttons are the only secondary.

## 3. Type scale

- Display: **Cormorant Garamond** 500/600/700 (+italic). Body: **Outfit** 400/500/600.
- `--fs-hero` clamp(2.6rem → 4.75rem) · `--fs-h2` clamp(2rem → 3.25rem) · `--fs-h3` clamp(1.35rem → 1.75rem) · `--fs-lead` clamp(1.05 → 1.25rem) · body 1rem · small 0.875rem · micro **11px, uppercase, 0.18em tracking**.
- Shape/depth: 8px card radius, 999px pills, shadow `0 20px 50px rgba(42,33,28,0.08)`, content max 1120px, full-bleed hero.
- Motion: 400ms fade-up on scroll (IntersectionObserver), gold line draw under H1 at load, `prefers-reduced-motion` respected. No bounce anywhere.

## 4. Component list

`announce` · `header` (sticky, blur) · `hero` (+ `gold-line`, `chips`) · `proof` strip · `shift-card` (problem→outcome) · `card` (treatment: media, benefit, price, duration, Book) · `path__step` + `offer-band` (first-visit funnel) · `split` (about) · `review-rail`/`review-card` (scroll-snap carousel) · `star-cluster` · `faq` (`<details>`) · `map-ph` + `info-list` (location) · `filter-chip` · `ig-grid` · `cta-band` · `footer` · `mobile-bar` (sticky Book·Call) · `slideup` (deposit prompt) · `booking-frame` (Setmore iframe).

JS behaviours (`assets/js/main.js`): fade-up observer, slide-up timer + exit intent (sessionStorage-gated), treatment filters with empty-section collapse, `book_now_click` gtag beacon on all Setmore links.

## 5. The one offer (used consistently)

> **Your $50 deposit isn't a fee. It's a head start.** The deposit that reserves your time is applied in full to your treatment.

No stacked discounts, no invented promos. The deposit-applied framing is the sitewide first-visit hook.

## 6. Rewritten booking policy

> Some body and intimate-adjacent waxing services are reserved for women. If you are unsure whether a service is right for you, message before booking. A $50 deposit reserves your time and is applied to your treatment.

Rescheduling: *"Plans changed? Call or text as early as you can and we'll move your appointment. Rescheduling with reasonable notice keeps your deposit attached to your new time."*

## 7. SEO titles / meta

| Page | Title | Meta description (gist) |
|---|---|---|
| Home | Sensation Spa Brampton \| HydraFacial, Facials & Waxing | Private glow studio · licensed medical aesthetician · 5.0 × 64 · open 8–8 · book in 60 s |
| Treatments | Facial & Waxing Menu \| Sensation Spa Brampton | Full menu with prices: HydraFacial $200, waxing from $15, massage from $45 |
| About | About Jaspreet \| Licensed Medical Aesthetician, Brampton \| Sensation Spa | Story + credentials |
| Reviews | Reviews — 5.0 ★ from 64 Clients \| Sensation Spa Brampton | Perfect rating, real sentiment |
| Book | Book an Appointment \| Sensation Spa Brampton — Open 7 Days, 8AM–8PM | Deposit applied, 60-second booking |

Keywords targeted in copy/alt text: *HydraFacial Brampton, facial Brampton, dermaplaning Brampton, waxing Brampton, bikini line wax Brampton* (bikini line only — no Brazilian overclaim).

Schema: `DaySpa` + `AggregateRating` + `Review` + `OfferCatalog` (home), `OfferCatalog` (treatments), `Person` (about), `AggregateRating` (reviews), `FAQPage` (book). OG image `assets/img/og-image.jpg` (hero crop, 1200×630).

## 8. Launch kit — 6 emails / IG captions

1. **Announcement (IG + email):** "Sensation Spa has a new home online. Every treatment, every price, up front — and booking takes 60 seconds. Brampton, we're open 7 days, 8 to 8. Link in bio. ✦"
2. **Deposit explainer:** "That $50 deposit? It's not a fee. It reserves your time and comes straight off your treatment. You never pay extra to hold your slot."
3. **HydraFacial spotlight:** "Most booked this month: the HydraFacial. Deep-clean, hydrate, glow — 90 minutes, one visit. Evenings fill first; book yours."
4. **Meet Jaspreet:** "Licensed medical aesthetician. 64 five-star reviews. One promise: every step explained, never rushed. Come meet Jesse."
5. **First-visit path:** "Overwhelmed by the menu? Start with the Customized Facial — your skin decides the protocol. Or book a skin consult and we'll map it together."
6. **Review harvest (email, post-visit):** "Loved your glow? A one-minute Google review helps the next Brampton woman find skincare she can trust. [Review link] — thank you, Jesse."

## 9. Facts guardrails

Only these are claimed: 5.0 × 64 reviews · licensed Medical Aesthetician & Nail Technician · hours 8–8 daily · phone +1 (647) 878-0539 · prices exactly as listed on `treatments.html` · peels/needling/enzyme = consult-first, no invented prices · bikini line offered, Brazilian **not** claimed · address shown as "Private studio, Brampton (Sussexvale area) — exact suite shared after booking."
