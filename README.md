# Ekasi Panelbeaters — PWA Client Preview

Premium automotive membership website and installable Progressive Web App for Ekasi Panelbeaters.

## Business identity
- Name: Ekasi Panelbeaters
- Address: 162 Industrial Road, Midway (next to Protea Gardens Mall), Gauteng, South Africa
- Phone: 061 258 7564
- Logo: Cloudinary asset supplied by the client
- Visual direction: premium automotive editorial design, graphite/black surfaces, red accents and cinematic vehicle photography

## Connected Cloudinary artwork
- Hero: Banner_Hero
- Panelbeating: panelbeating
- Spray painting: paintspray
- Towing: towtruck
- Roadside/accident support: roadside_assist
- About section: architecture

## PWA installation
- Vite PWA builds and registers a service worker.
- Web app manifest name: Ekasi Panelbeaters.
- The public landing page has an install CTA.
- Chromium browsers use the native install prompt when available.
- iPhone/iPad Safari receives Share → Add to Home Screen instructions.
- Cloudinary images are cached for repeat use in the installed PWA.

## Performance
- Route pages are lazy-loaded behind React Suspense.
- React, router, Framer Motion and Lucide are separated into vendor chunks.
- The app uses standard React/browser wrappers rather than shipping the unused Ionic component runtime.
- Vite's default chunk-size warning remains enabled; the bundle is not hidden by raising the warning threshold.

## Preview scope
This is a client presentation build. It does not create real accounts, authenticate members, charge subscriptions, persist data to a server, dispatch tow trucks or contact staff. Member and staff screens use sample data held only in the current browser session.

No real monthly price, service coverage, 24/7 availability, response-time commitment, unlimited towing or insurance benefit is promised. Confirm membership pricing, included services, geographical areas, waiting periods, excess/customer contributions, call-out limits, exclusions and cancellation terms before production launch.

## Local development
Use Node.js 20.19+.

```bash
npm install
npm run dev
npm run build
```
