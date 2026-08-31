# Sensation Spa by JK — Website

High-converting funnel site for Sensation Spa, Brampton's private glow studio. Static, dependency-free HTML/CSS/JS — deploy anywhere (Netlify, Vercel, GitHub Pages, any static host).

## Pages

- `index.html` — Home (primary funnel)
- `treatments.html` — Full menu with category filters
- `about.html` — Jaspreet's story + credentials
- `reviews.html` — 5.0 ★ social proof
- `book.html` — Setmore embed, policy, FAQ

## Run locally

```bash
python3 -m http.server 8080
# open http://localhost:8080
```

## Structure

```
assets/css/lumina.css   # LUMINA NOIR brand system (tokens, components, motion)
assets/js/main.js       # fade-ups, slide-up prompt, filters, book-click beacon
assets/img/             # generated editorial photography (webp) + OG image
BRAND-SPEC.md           # sitemap, tokens, type scale, SEO, launch kit
```

Booking engine: [Setmore](https://sensationspa.setmore.com/book) — every CTA deep-links to it.

Before go-live: replace the placeholder domain `sensationspa.ca` in canonical/OG URLs with the real domain, and swap the Google review link for the studio's direct review URL.
