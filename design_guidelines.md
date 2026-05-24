# Branderex Design Guidelines

## Design Approach
**Reference-Based:** Tech-Noir aesthetic inspired by Linear's precision + Vercel's minimalism + Apple's restraint

## Brand Identity
- **Established:** "Powering Digital Excellence Since 2014"
- **Reputation:** 100% Client Satisfaction track record
- **Mission:** "Functionality and Clarity. We build for algorithms; we design for people."

## Color Palette
- Background: `#09090b`
- Card Backgrounds: `#17171a`
- Primary Accent: `#3b82f6` (Electric Blue)
- Text: White/light grays for contrast

## Typography
- Primary: Cal Sans (headings, display text)
- Secondary: Inter (body text, UI elements)
- Hierarchy: H1 (hero statements), H2 (section headers), H3 (subsections) - all following semantic SEO structure

## Layout System
**Bento Grid Approach:** Modular, clean, rounded containers with generous spacing
- Spacing primitives: Use Tailwind units of 4, 8, 16, 32 for consistency
- Section padding: `py-32` (128px) for premium, breathable feel
- Container: max-w-7xl with inner grids

## Images
**Hero Section:** Feature a large, high-quality hero image showcasing digital excellence/technology (abstract tech visualization, code editor, or modern workspace). Image should be dark-toned to match Tech-Noir aesthetic.

**Placement:** Hero background with gradient overlay to maintain text readability. Buttons on hero should have backdrop blur (`backdrop-blur-md`) backgrounds.

## Section Structure

### 1. Hero
- Headline: "Structural Integrity. Algorithmic Performance."
- Subheadline: "Since 2014, Branderex has engineered high-performance digital ecosystems that satisfy both search engines and human users."
- Large hero image with dark overlay
- CTA button with blur background

### 2. The Branderex Ecosystem (3-Pillar Bento Grid)
- **Development:** Custom solutions pillar
- **Hosting:** Infrastructure pillar  
- **Promotion:** "Native promotion through semantic hierarchy and keyword-driven architecture"
- Layout: 3-column grid (lg:grid-cols-3) with rounded, elevated cards (#17171a background)

### 3. About Us (The Philosophy)
- Quote-style presentation of: "Our priorities: Functionality and Clarity. We care about algorithms! For native promotion, we believe structural integrity and keyword placement are paramount. We balance this with 'Information Comfort'—ensuring your clients understand your value and convert at high speed."
- Typography-focused section with generous line-height

### 4. Trust Bar
- Sleek horizontal display: "Established 2014" | "100% Client Success Rate"
- Subtle marquee or static grid with Electric Blue accents

### 5. Contact (Project Inquiry Form)
- High-contrast minimalist form
- Fields: Name, Email, Project Type, Message
- Blue accent CTA button
- 2-column layout on desktop (form + company info)

## Component Library

**Cards:** Rounded corners (rounded-2xl), #17171a background, subtle border or glow effect
**Buttons:** Primary (Electric Blue #3b82f6), blur backgrounds on images, no hover states for blurred buttons
**Forms:** Clean inputs with focus states using blue accent
**Navigation:** Minimal top nav with logo + key links

## Animations
Use Framer Motion sparingly:
- Subtle "reveal" effects on scroll for sections
- Fade-in for Bento Grid cards (stagger delay)
- Smooth transitions, avoid aggressive animations

## Technical Requirements
- Semantic HTML5 (nav, header, section, article)
- Mobile-first responsive (single column mobile, grid desktop)
- Large touch targets (min 44px)
- SEO-optimized heading hierarchy
- Fast load times priority

## Accessibility
- High contrast ratios on dark background
- Focus indicators on interactive elements
- Proper ARIA labels for form inputs
- Logical tab order throughout