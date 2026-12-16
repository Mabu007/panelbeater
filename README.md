# Panelbeater — Vehicle Support Membership

A premium Ionic React Progressive Web App for a monthly vehicle-support membership. Members can register, subscribe, manage their vehicles, request eligible services and track assistance requests.

## Stack

- Ionic React + Vite + TypeScript
- PWA service worker and web app manifest
- Firebase Authentication + Cloud Firestore + Firebase Admin SDK (server-only)
- PayFast recurring card subscriptions
- Vercel Node.js serverless functions for checkout and ITN verification
- Framer Motion for interface transitions

## Local development

Use Node.js 20.19+ (or a compatible newer supported Node.js release).

1. Install Node.js 20.19+.
2. Copy `.env.example` to `.env.local` and configure Firebase client settings.
3. Install and run:

```bash
npm install
npm run dev
```

The app shell and public membership pages render without Firebase configuration. Registration, member data and service requests require a configured Firebase project.

## Firebase setup

1. Create a Firebase project and register a Web app.
2. Enable Email/Password in Authentication.
3. Create a Cloud Firestore database.
4. Deploy `firestore.rules` using the Firebase CLI.
5. Configure the same project credentials as Vercel environment variables. The Admin SDK service account is server-only.

The Firestore rules let members read their own records. Membership status is server-managed and cannot be written by the browser. Service requests require an active membership. Grant staff the Firebase custom claim `admin: true` outside the client.

## PayFast setup

1. Enable recurring billing and set a merchant passphrase in the PayFast dashboard.
2. Add the PayFast merchant ID, key and passphrase to Vercel environment variables.
3. Start with `PAYFAST_ENV=sandbox`; use sandbox credentials and test a full subscription cycle.
4. Set the PayFast ITN URL to `https://YOUR_DOMAIN/api/payfast/itn`.
5. Confirm that PayFast ITN deliveries pass signature, source-IP, amount and server-validation checks before switching to live credentials.

PayFast recurring subscriptions currently support card payments. The browser never handles card details. The app grants membership only after a verified ITN notification; the return URL is not proof of payment.

## Required environment variables

See `.env.example`. Set the same public monthly price in `VITE_MEMBERSHIP_PRICE_ZAR` and the authoritative server-side `MEMBERSHIP_PRICE_ZAR`. Set `VITE_MEMBERSHIP_TERMS_VERSION` and `MEMBERSHIP_TERMS_VERSION` to the same approved agreement version only after replacing the launch placeholder in the Terms page with the company-reviewed agreement. The example price is illustrative only — replace it with the company's approved price before launch. Checkout is deliberately blocked until the approved terms version is configured.

## Important launch configuration

Before accepting real subscriptions, the company must define and publish its actual service terms: eligible vehicles, service areas, included services, call-out limits, waiting periods, exclusions, excess/customer contributions, response expectations, cancellation/refund handling and complaint channels. Do not describe the membership as insurance or imply unlimited repairs/towing unless the company has confirmed those promises and obtained any required legal/regulatory advice.

## Build

```bash
npm run build
npm run preview
```

Deploy the repository to Vercel as a Vite project. Add the environment variables in the Vercel project settings for Preview and Production separately.
