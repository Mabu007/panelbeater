# Panelbeater — Client Preview

A premium, mobile-first Ionic React Progressive Web App concept for a vehicle-support membership covering towing and recovery, accident assistance, panelbeating support and related services.

## What's in this preview

- Premium public landing page and membership explanation.
- Customer enrolment journey demonstration.
- Member dashboard with sample membership and activity data.
- Interactive service request form (session-only demo data).
- Membership overview and vehicle profile.
- Staff service inbox with sample request status updates.
- Responsive Ionic React navigation and installable PWA shell.
- Motion-led UI, accessibility-friendly reduced-motion styling and a custom app icon.

## Preview mode — important

This is a client presentation build. It does **not** create accounts, authenticate users, process payments, save data to a server, send service requests, dispatch tow trucks or contact staff. The member and staff workspaces use illustrative sample data held only in the current browser session.

No real service coverage, monthly price or membership terms are being promised by this preview. The company must approve the service benefits, pricing, waiting periods, exclusions, call-out limits, excess/customer contributions, geographical coverage and cancellation terms before launch.

## Planned production integrations (not connected yet)

After the client approves the concept and commercial terms, the next implementation stage can connect:

1. Firebase Authentication for member accounts.
2. Firestore for member profiles, registered vehicles, membership records and service requests.
3. A server-side payment integration for recurring billing and verified payment notifications.
4. Staff permissions and a production operations workflow.
5. Notifications, service-provider dispatch and request tracking.

These integrations are deliberately not present or active in this client preview.

## Local development

Use Node.js 20.19+.

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

The app is configured for Vercel as a Vite single-page application and can be installed as a PWA when served over HTTPS.
