# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-08-04

### Added

- Premium landing page with animated hero, packages, additions, plans, business, and CTA sections
- Leonardo Plaza City Tower specific entry experience with 10% first-visit discount
- 3D interactive building model (37 floors) with per-floor selection via React Three Fiber
- Satellite map view with MapLibre GL JS, cinematic fly-in animation, and building highlight
- 4-step booking flow: Property → Service → Schedule → Checkout
- SB0Pay payment integration with line items, installments, and success/cancel callbacks
- Smart pricing engine with package base price, additions, and percentage discounts
- Customer account dashboard with bookings, properties, plans, and payment tabs
- One-click repeat booking for returning customers
- Business booking option with free invoice generation
- Subscription plans: Weekly, Bi-Weekly, Flex 4, Flex 8
- PWA support with service worker, manifest, and offline capability
- Full Hebrew RTL layout with Heebo font
- Advanced animation system: AnimatedSection, StaggerChildren, CountUp, ParallaxLayer, FloatingParticles, TiltCard
- Glass-morphism UI components, noise texture overlays, premium gradients
- Framer Motion scroll-triggered reveals with blur-fade transitions
- Gold-themed custom scrollbar, input focus glow, reduced-motion support
- Firebase Hosting deployment with custom domain (clean.sb0.tech)
- SB0 brand logo integration across header, footer, hero, and PWA icons

### Technical

- Next.js 16 with App Router and static export
- TypeScript strict mode
- Tailwind CSS v4 with inline theme configuration
- React Three Fiber + drei + react-spring for 3D
- MapLibre GL JS v6 for satellite maps
- Framer Motion for page animations
- Zustand for client-side state management
- Dynamic imports for code-splitting heavy 3D/map components
- Firebase Hosting with SPA rewrite rules and cache headers

[1.0.0]: https://github.com/SB0LTD/clean/releases/tag/v1.0.0
