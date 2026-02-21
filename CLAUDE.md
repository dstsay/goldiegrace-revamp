# GoldieGrace Website Revamp

## Project Overview
This is a NextJS 14 website for GoldieGrace, a luxury beauty concierge service that connects clients with professional makeup artists for live video consultations. The site was designed to match a high-end, sophisticated mood board aesthetic.

## Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS with custom luxury theme
- **Language**: TypeScript
- **Deployment**: Vercel-ready

## Design System

### Color Palette
- `cream` (#FBF5EB) - Primary background
- `gold` (#D4AF37) - Accent color, CTAs
- `champagne` (#F7E7CE) - Secondary backgrounds
- `charcoal` (#1A1A1A) - Primary text

### Typography
- **Headlines**: Playfair Display (serif) - elegant, luxury feel
- **Body**: Montserrat (sans-serif) - clean, readable

### Key Design Elements
- Subtle shadows (`shadow-luxury`)
- Minimal border radius (`rounded-luxury` = 2px)
- Gold hover effects and underlines
- Uppercase tracking for labels/captions

## Project Structure
```
src/
├── app/                    # Pages (App Router)
│   ├── page.tsx           # Home
│   ├── about/page.tsx     # About
│   ├── services/page.tsx  # Services & Pricing
│   ├── artists/page.tsx   # Artist Grid
│   └── contact/page.tsx   # Contact Form
├── components/
│   ├── ui/                # Button, Card, Container, Divider
│   └── layout/            # Navigation, Footer
├── data/                  # Mock data (artists, services, testimonials)
└── lib/                   # Utilities (cn helper)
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
