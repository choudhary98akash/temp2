# Dogesh Shelter

A dense, responsive 12-page website for a community-led street-dog and animal-welfare shelter. Built with plain HTML, CSS and JavaScript — no build step, no framework, no runtime dependencies.

**Owner:** Jagriti Mishra  
**Designed & developed by:** alfadev

## Pages

| Page | What it covers |
|---|---|
| `index.html` | Full landing page: hero, impact counters, services, adoptable pets, rescue journey, stories, FAQ and donation flow |
| `about.html` | Founder story, community-led model, team roles, values and accountability |
| `work.html` | Rescue, treatment, ABC–AR, socialisation, adoption and education; five-step journey |
| `adopt.html` | Honest adoption inventory, eligibility, pet profiles, indie-dog guidance, fee breakup and first 90 days |
| `rescue.html` | First five minutes, call checklist, response stages, humane capture, special situations and report form |
| `impact.html` | Illustrative figures, response and follow-up data, national evidence and cost allocation |
| `stories.html` | Eight illustrated rescue stories with filters and longer reads |
| `learn.html` | Street-dog numbers, rabies prevention, bite response, ABC Rules 2023, myths and sources |
| `involve.html` | Volunteering, fostering, skills, community work, code of conduct and interest form |
| `donate.html` | Costs, gift impact, monthly giving, sponsorship, receipts and a demo donation widget |
| `faq.html` | Searchable answers on adoption, rescue, rabies, feeding, fostering and data |
| `contact.html` | Channels, what to have ready, visiting details, routing and a demo contact form |

## Design

- Warmer cream, sand, forest and sun palette with Fraunces and Plus Jakarta Sans
- Abstract orbital-paw signature: a slow print-offset watermark on every hero, ringed section labels, a ringed brand mark and a halftone/concentric-arc footer texture
- Sticky navigation with five grouped top-level items on wide screens and a hamburger drawer on smaller screens
- Shared editorial layout: hero art, breadcrumbs, sidebars, tables, timelines, pull quotes, checklists and related links
- Lightweight motion layer: staggered scroll reveals, directional entrances, a drawn headline underline, ink-sweep headings, ambient blobs, button sheen, a reading-progress rail and a map-pin pulse
- Reveal animations, counters, progress bars, modal dialogs, toasts and full reduced-motion handling

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
# then visit http://localhost:8000
```

## Files

```text
*.html           Twelve semantic pages with shared navigation and footer
styles.css       Design tokens, landing-page components, editorial layouts, responsive rules
script.js        Navigation, filters, modals, validation, counters and animations
favicon.svg      Brand mark
assets/images/   Locally optimised WebP photography
```

## Content notes

- All shelter statistics, pet profiles, stories, addresses, phone numbers and email addresses are **illustrative demo content** and must be replaced with real details before launch.
- The donation, report, volunteer and contact forms are front-end demos only; they do not send data or process payments. Connect them to your CRM and payment provider.
- Educational facts are sourced from WHO India, the Animal Welfare Board of India ABC Handbook, the Animal Birth Control (Dogs) Rules 2023, the 20th Livestock Census and Gavi's Goa rabies-control reporting. Links are listed in the footer and on `learn.html`. Rules and court directions continue to evolve — verify current orders before publishing.
- Success stories are illustrative composites, not accounts of real individuals.

## Credits

Photography sourced from Unsplash and optimised to WebP for fast loading. Typefaces: Fraunces and Plus Jakarta Sans via Google Fonts.
