# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **luxury charter bus website** project targeting corporate clients and high-end tourism. The project is designed to be built with React 18 + TypeScript + Tailwind CSS + Framer Motion, featuring premium fleet photography with luxury aesthetics and smooth animations.

**Target Users:** Corporate event planners, tourism agencies, executive travelers  
**Timeline:** 3 weeks (21 days)

## Development Commands

The project is fully built and ready for development:

```bash
# Development server (runs on http://localhost:3000)
npm start

# Build for production
npm run build

# Run tests
npm test

# Serve production build locally
npm install -g serve
serve -s build
```

## Architecture Overview

The project follows a **component-based React architecture** with clear separation of concerns:

### File Structure (Implemented)
```
src/
├── components/
│   ├── layout/           # Navigation.tsx, Footer.tsx
│   ├── sections/         # Hero.tsx, FleetShowcase.tsx, Services.tsx, TrustBuilders.tsx, CallToAction.tsx
│   └── ui/              # (Ready for additional UI components)
├── hooks/               # useInView.ts (Custom intersection observer hook)
├── types/               # index.ts (TypeScript interfaces)
├── App.tsx              # Main application component
├── index.tsx            # Application entry point
└── index.css            # Global styles with Tailwind CSS
```

### Key Components

1. **Navigation** - Responsive navigation with mobile menu and scroll effects
2. **Hero** - Full-screen hero with static background and smooth animations using real images
3. **FleetShowcase** - Interactive fleet selector with detailed vehicle information and real bus photos
4. **Services** - Service cards targeting corporate, tourism, and VIP segments with actual images
5. **TrustBuilders** - Trust badges and testimonials (animated counters removed)
6. **CallToAction** - Contact forms and quote requests with "bus in rain.jpg" background image
7. **Footer** - Comprehensive footer with links and contact information

### Design System

**Color Palette:**
- Primary Dark: `#0f172a` (Midnight blue)
- Primary Medium: `#1e293b` (Slate 800)  
- Accent Gold: `#d4af37` (Luxury gold)
- Accent Gold Light: `#f7dc6f` (Light gold)
- Text Light: `#cbd5e1` (Slate 300)
- Text Muted: `#64748b` (Slate 500)

**Typography:** 
- Headers: Montserrat font family
- Body: Inter font family
- Luxury gradient text effects for main headings

### Key Technologies

- **React 18** with TypeScript for type safety
- **Tailwind CSS** for utility-first styling with custom color palette
- **Framer Motion** for advanced animations and transitions
- **Lucide React** for consistent icon system
- **Custom hooks** for intersection observer functionality

## Implementation Notes

- **Mobile-first responsive design** approach
- **Accessibility** considerations with WCAG 2.1 AA compliance
- **Performance optimization** with image lazy loading and code splitting
- **SEO optimization** with proper meta tags and structured data
- **Cross-browser compatibility** testing required
- All animations use Framer Motion for smooth performance
- Custom CSS variables defined in Tailwind config for brand colors

## Content Requirements

✅ **Images Successfully Integrated:**
- **Hero background:** "Nice Hero Image.jpg" - Professional bus exterior shot
- **Fleet showcase images:** 
  - Executive Class: "businthemall.jpg" - Urban professional setting
  - Luxury Tourism: "capetown trip.jpg" - Scenic destination travel
  - VIP Charter: "marcopolo.jpg" - Premium vehicle showcase
- **Service section images:**
  - Corporate: "busparked in airport.jpg" - Business travel context
  - Tourism: "busincity.jpg" - City exploration setting  
  - VIP Events: "people boarding a bus.jpg" - Professional service
- **Call-to-Action background:** "bus in rain.jpg" - Atmospheric subtle background

All images are optimized and responsive across all device sizes.

## Deployment

Recommended deployment platforms:
- **Netlify** (recommended for simplicity)
- **Vercel** (optimized for React)
- **AWS S3 + CloudFront** (enterprise option)

Post-deployment requirements:
- Google Analytics integration
- Contact form functionality
- SSL certificate
- Performance monitoring