# Ekasi Panel Beaters Services — Client Preview

Premium automotive membership website and installable PWA concept.

## Brand details
- Name: Ekasi Panel Beaters Services
- Address: 162 Industrial Road, Midway (next to Protea Gardens Mall), Gauteng, South Africa
- Phone: 061 258 7564
- Logo: Cloudinary asset supplied by the client
- Direction: premium automotive editorial design, graphite/black surfaces, red accents and cinematic vehicle photography

## Gemini artwork to add
Place final generated assets in `public/images/` with these exact filenames:
- `hero-performance.webp` — ultra-wide 16:9 hero photograph
- `panelbeating.webp` — 4:3 body repair photograph
- `spray-painting.webp` — 4:3 spray booth/refinishing photograph
- `towing-recovery.webp` — 4:3 vehicle recovery photograph
- `roadside-assistance.webp` — 4:3 roadside support photograph
- `workshop-exterior.webp` — 16:9 service-centre exterior photograph

Export as WebP or JPG, ideally around 1600px wide for the hero and 1000px wide for service images. Do not bake text, prices, logos, app screens or watermarks into the pictures. The live interface supplies the real text and Ekasi identity.

## Current preview scope
This is a client presentation build. It does not create accounts, authenticate members, charge subscriptions, save data to a server, send service requests, dispatch tow trucks or contact staff. Member and staff screens use illustrative data held only in the current browser session.

No real monthly price, service coverage, 24/7 availability, response-time commitment, unlimited towing or insurance benefit is promised. Confirm the membership price, covered services, geographical areas, waiting periods, excess/customer contributions, call-out limits, exclusions and cancellation terms before production launch.

## Local development
Use Node.js 20.19+.

```bash
npm install
npm run dev
npm run build
```
