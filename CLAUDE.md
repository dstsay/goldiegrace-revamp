# Goldie Grace Website Revamp

## Project Overview
This is a NextJS 14 website for Goldie Grace, a luxury beauty concierge service that connects clients with professional makeup artists for live video consultations. The site was designed to match a high-end, sophisticated mood board aesthetic.

## Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS with custom luxury theme
- **Language**: TypeScript
- **Deployment**: Vercel-ready

## Design System

### Color Palette

Colors follow an **80 / 15 / 5** rule: warm neutrals dominate, dark charcoal grounds the layout, gold is used sparingly as accent.

#### Neutral Backgrounds (80%)

| Token | Hex | Usage |
|---|---|---|
| `cream` | `#f6f3ee` | Primary page background |
| `stone` | `#faf6f2` | Light surface — cards/sections |
| `champagne` | `#efe6db` | Secondary backgrounds, CTA sections |
| `taupe` | `#d8c7b3` | Borders, dividers |
| `dark_taupe` | `#a08e82` | Muted text, secondary icons |

#### Expresso / Dark / Text (15%)

| Token | Variant | Hex | Usage |
|---|---|---|---|
| `charcoal` | DEFAULT | `#2f2622` | Primary text, headings |
| `charcoal` | `light` | `#4a3d39` | Hover states on dark elements |
| `charcoal` | `lighter` | `#5e5057` | Secondary text |

#### Accent / Gold / Burgundy (5%)

| Token | Variant | Hex | Usage |
|---|---|---|---|
| `gold` | DEFAULT | `#d9b76d` | CTAs, borders, icons, labels |
| `gold` | 50–100 | `#fdf8ef` – `#f8edda` | Tinted backgrounds |
| `gold` | 600–900 | `#b89958` – `#534426` | Hover darkening |
| `burgundy` | DEFAULT | `#6e2c2f` | Caption labels, accent text |
| `burgundy` | `light` | `#8b3a3e` | Hover state |

---

### Typography

#### Font Families

| Token | Font | Usage |
|---|---|---|
| `font-serif` | Playfair Display | Default for all `h1`–`h6` |
| `font-display` | Cormorant Garamond | Large decorative display text |
| `font-sans` | Montserrat | Body copy, UI labels, buttons |
| `font-elegant` | Elegant Season | Hero `h1` / `h2` brand moments |

> `h1` and `h2` are globally `uppercase tracking-wide`. `p`, `a`, `button`, `input`, `textarea` default to `font-sans`.

#### Type Scale

| Token | Size | Line Height | Letter Spacing | Usage |
|---|---|---|---|---|
| `text-display-2xl` | 4.5rem | 1.1 | −0.02em | Hero headlines |
| `text-display-xl` | 3.75rem | 1.1 | −0.02em | Section heroes |
| `text-display-lg` | 3rem | 1.15 | −0.01em | Page titles |
| `text-display-md` | 2.25rem | 1.2 | — | Section headings |
| `text-display-sm` | 1.875rem | 1.3 | — | Card headings |
| `text-heading-xl` | 1.5rem | 1.4 | +0.05em | Sub-headings |
| `text-heading-lg` | 1.25rem | 1.4 | +0.05em | Component titles |
| `text-body-lg` | 1.125rem | 1.7 | — | Lead paragraphs |
| `text-body` | 1rem | 1.7 | — | Default body |
| `text-body-sm` | 0.875rem | 1.6 | — | Small body, card text |
| `text-caption` | 0.75rem | 1.5 | +0.1em | Uppercase labels, overlines |

---

### Key Design Elements

#### Border Radius
- `rounded-luxury` → `2px` — near-sharp corners for an editorial, refined feel.


#### Buttons

| Variant | Description |
|---|---|
| `primary` | Solid gold fill, white text |
| `secondary` | Solid charcoal fill, white text |
| `outline` | Gold border + gold text; fills solid gold on hover |
| `ghost` | Transparent with animated gold underline on hover |




### Key Design Elements
- Minimal border radius (`rounded-luxury` = 2px)
- Gold hover effects and underlines
- Uppercase tracking for labels/captions

## Project Structure
```
src/
├── app/                                  # Next.js App Router pages
│   ├── globals.css                       # Base styles, Tailwind directives, global utilities
│   ├── layout.tsx                        # Root layout — fonts, Navigation, Footer
│   ├── page.tsx                          # Home page
│   ├── about/
│   │   └── page.tsx                      # About page
│   ├── artists/
│   │   └── page.tsx                      # Artist grid page
│   ├── contact/
│   │   └── page.tsx                      # Contact form page
│   └── services/
│       └── page.tsx                      # Services & pricing page
│
├── components/
│   ├── layout/                           # Site-wide layout components
│   │   ├── index.ts
│   │   ├── Footer.tsx
│   │   ├── Navigation.tsx
│   │   └── ScrollProgressBar.tsx
│   │
│   ├── motion/                           # Animation wrapper components
│   │   ├── index.ts
│   │   ├── FadeUp.tsx                    # Intersection-triggered fade + slide up
│   │   ├── ParallaxHero.tsx              # Scroll-driven parallax hero
│   │   └── SplitHeading.tsx             # Word/character split animation
│   │
│   ├── sections/                         # Page-specific section components
│   │   ├── shared/
│   │   │   └── PageHeader.tsx            # Reusable page hero header
│   │   ├── artists/
│   │   │   └── ArtistCard.tsx
│   │   └── services/
│   │       ├── FaqAccordion.tsx
│   │       └── HowItWorksSection.tsx
│   │
│   └── ui/                              # Base design-system components
│       ├── index.ts
│       ├── Button.tsx                    # primary | secondary | outline | ghost variants
│       ├── Card.tsx
│       ├── Container.tsx                 # Max-width wrapper (.container-luxury)
│       ├── Divider.tsx
│       ├── FadeUp.tsx                    # UI-layer fade-up (re-export)
│       ├── ParallaxHero.tsx              # UI-layer parallax (re-export)
│       └── SplitHeading.tsx             # UI-layer split heading (re-export)
│
├── data/                                 # Static mock data
│   ├── artists.ts
│   ├── navigation.ts
│   ├── services.ts                       # Service tiers, how-it-works steps, FAQs
│   └── testimonials.ts
│
├── hooks/
│   └── useIntersectionObserver.ts        # Shared hook powering FadeUp / motion components
│
└── lib/
└── utils.ts                         

```

## Running the Project
```bash
npm install
npm run dev     # Development at http://localhost:3000
npm run build   # Production build
```

## Key Files
- `tailwind.config.ts` - Custom color palette and design tokens
- `src/app/layout.tsx` - Root layout with fonts and navigation
- `src/components/ui/Button.tsx` - Primary button component with variants
- `src/data/` - Mock data for services, artists, testimonials

## Images
All images are sourced from Unsplash. Replace URLs in page components with actual client images when ready.

## MCP Configuration
Playwright MCP is configured in `.mcp.json` for browser automation and screenshots.

## Notes for Claude
- This is a **mockup/showcase** - forms are not functional
- Focus on the **luxury aesthetic** - cream, gold, elegant typography
- All pages have responsive design (mobile-first)
- Navigation is transparent on home page hero, solid on scroll/other pages
