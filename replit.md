# Branderex Website

## Overview

Branderex is a professional website for a digital agency founded in 2017 by Alex Brandon. The site showcases web solutions across three core pillars: Development, Hosting, and Marketing. Built with a dark aesthetic featuring black/dark gray backgrounds, off-white (#f8f7f5) alternating sections, and blood-red (#8b0000) accent color. Stats: founded 2017, 8+ years experience, 4,000+ projects, 16 team members.

## Recent Changes (March 2026)
- All sections now inline on single scrollable main page: Hero → About → Marketing → Solutions → Reviews → Vision → Guarantee → Contact
- Hero: "YOUR GENERAL GROWTH PARTNER" large headline, bigger EXCELLENT subtext, centered CTA, subtle "Since 2017" text
- Header: "Branderex" stacked with "WEB SOLUTIONS" in small caps below (text-3xl md:text-4xl font-black)
- About section on main page: "Branderex / What We do and Why" with founder photo, highlights marketing/developing services, Alex Brandon attribution
- Marketing section redesigned: dark blood-red bg (#1a0000), organic layout, 7-step growth plan column, free consultation clickable card with "GET" badge, platform logos (Meta, Google Ads, Sora, Google Maps, Twilio, HighLevel), "See the Reviews" button, latest reviews preview
- Reviews section inline on main page with masonry layout of 13 client screenshots
- Nav links use anchor scrolling (#about, #marketing, #solutions, #reviews, #contact) for inline sections
- Separate pages still exist for /about (full story), /marketing (detailed), /reviews (full gallery)
- Blood-red (#8b0000) set as CSS --primary variable (replaces old blue)
- Dancing Script calligraphic font for quotes
- All stats consistent: 2017 founding, 8+ years, 4,000+ projects

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight client-side routing)
- **Styling**: Tailwind CSS with CSS custom properties for theming
- **UI Components**: shadcn/ui component library (Radix UI primitives)
- **Animations**: Framer Motion for scroll reveal effects
- **State Management**: TanStack React Query for server state
- **Forms**: React Hook Form with Zod validation
- **Build Tool**: Vite with custom path aliases (@/, @shared/, @assets/)

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript (ESM modules)
- **API Pattern**: REST endpoints under /api prefix
- **Validation**: Zod schemas shared between client and server
- **Storage**: In-memory storage class (MemStorage) with interface for future database migration

### Project Structure
```
client/           # React frontend
  src/
    components/ui/  # shadcn/ui components
    pages/          # Route components (home, about, marketing, reviews, guarantee, ai-systems, news)
    hooks/          # Custom React hooks
    lib/            # Utilities and query client
server/           # Express backend
  index.ts        # Entry point with middleware
  routes.ts       # API route definitions
  storage.ts      # Data persistence layer
  static.ts       # Production static file serving
  vite.ts         # Development Vite integration
shared/           # Shared code between client/server
  schema.ts       # Zod schemas and TypeScript types
```

### Main Page Section Order (scrollable)
Hero → About Us → Marketing → Solutions → Reviews → Vision → Trust Bar → Guarantee → Contact → Footer

### Pages & Routes
- `/` — Home (all sections inline: hero, about, marketing, solutions, reviews, vision, guarantee, contact)
- `/about` — About Us full page (founder story zigzag, team info)
- `/marketing` — Marketing services detail page
- `/reviews` — Client review screenshots (full gallery)
- `/guarantee` — Guarantee & promises
- `/ai-systems` — AI Systems info
- `/news` — Articles & News

### Design System
- **Typography**: Inter (body), Space Grotesk (display headings), Dancing Script (calligraphic quotes)
- **Color Palette**: Black/dark background, off-white (#f8f7f5) alternating sections, blood-red (#8b0000) as --primary, gray text hierarchy
- **Marketing Section**: Dark blood-red bg (#1a0000), organic chaotic layout, rounded-2xl containers, 7-step growth plan, free consultation card, platform logos, latest reviews preview
- **Alternating Backgrounds**: Dark for hero, marketing, vision, contact; Off-white (#f8f7f5) for about, solutions, reviews, guarantee
- **Spacing**: Generous padding (py-24 to py-32 for sections)
- **Border Radius**: Custom values (lg: 9px, md: 6px, sm: 3px) — sharp rectangular aesthetic; marketing cards use rounded-2xl
- **Navigation Order**: About Us, Marketing, Solutions, Reviews, AI Systems, Articles & News, Contact

### Key Design Decisions
- Blood-red (#8b0000) is the CSS --primary variable (replaces blue everywhere)
- Purple accent used only for Marketing card in Solutions section
- Single blood-red CTA button on hero ("Start a Project")
- "Branderex" header stacked two-line: large text + "WEB SOLUTIONS" small caps below
- Hero headline: "YOUR GENERAL GROWTH PARTNER" (all caps, large), EXCELLENT text bigger
- Marketing section includes: growth plan (7 steps), free consultation with "GET" badge, platform logos (Meta, Google Ads, Sora, Google Maps, Twilio, HighLevel), "See the Reviews" rounded button, latest reviews inline
- About section subtitle: "What We do and Why" (capital W, d, W)
- Nav/footer links use anchor scrolling for inline sections, Link for separate pages
- WhatsApp link: https://wa.me/18482366764; email: marronic833@gmail.com
- Favicon at /favicon.svg

## External Dependencies

### Database
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Schema Location**: shared/schema.ts
- **Migrations**: ./migrations directory via drizzle-kit
- **Current State**: Uses in-memory storage; DATABASE_URL environment variable required for PostgreSQL

### Third-Party Services
- Resend (email integration, installed)

### Key NPM Packages
- **UI**: @radix-ui/* primitives, class-variance-authority, lucide-react icons, react-icons (platform logos including SiTwilio)
- **Data**: @tanstack/react-query, drizzle-orm, zod
- **Forms**: react-hook-form, @hookform/resolvers
- **Animation**: framer-motion
- **Session**: connect-pg-simple, express-session (configured but using memory store)
