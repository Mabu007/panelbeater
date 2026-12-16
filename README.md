# Ekasi Panel Beaters Services — PWA Client Preview

Premium automotive membership website and installable Progressive Web App for Ekasi Panel Beaters Services.

## Business identity
- Address: 162 Industrial Road, Midway (next to Protea Gardens Mall), Gauteng, South Africa
- Phone: 061 258 7564
- Logo: Cloudinary asset supplied by the client
- Visual direction: premium automotive editorial design, graphite/black surfaces, red accents and cinematic vehicle photography

## Connected Cloudinary artwork
The website uses the client's images directly from Cloudinary with automatic format and quality optimisation:
- Hero: Banner_Hero
- Panelbeating: panelbeating
- Spray painting: paintspray
- Towing: towtruck
- Roadside/accident support: roadside_assist
- About section: architecture

Responsive rules request smaller hero variants on mobile. Cloudinary's `f_auto,q_auto` transformations serve appropriate formats and compression.

## PWA installation
- Vite PWA builds and registers a service worker.
- Web app manifest includes Ekasi name, colours, standalone display and 192/512 SVG icon declarations.
- The public landing page has an install CTA.
- Browsers supporting `beforeinstallprompt` receive the native install prompt (Chromium-based Android and desktop browsers).
- iPhone/iPad Safari receives the Share → Add to Home Screen steps because Safari does not expose the same install prompt event.
- The app is served through Vercel HTTPS.

The PWA can be installed from the browser. It is not an APK download and does not use the Apple App Store or Google Play Store.

## Current preview scope
This is still a client presentation build. It does not create real accounts, authenticate members, charge subscriptions, persist data to a server, dispatch tow trucks or contact staff. Member and staff screens use sample data held in the current browser session.

No real monthly price, service coverage, 24/7 availability, response-time commitment, unlimited towing or insurance benefit is promised. Confirm membership pricing, included services, geographical areas, waiting periods, excess/customer contributions, call-out limits, exclusions and cancellation terms before production launch.

## Local development
Use Node.js 20.19+.

```bash
npm install
npm run dev
npm run build
```
