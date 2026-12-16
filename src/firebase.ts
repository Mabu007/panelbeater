// Future integration point.
// Firebase Authentication and Firestore are intentionally not initialized in the client preview.
// Connect the approved production Firebase project only after the client signs off.
export const firebaseReady = false;
export const auth = null;
export const db = null;
export const membershipPrice = import.meta.env.VITE_MEMBERSHIP_PRICE_ZAR as string | undefined;
export const companyPhone = (import.meta.env.VITE_COMPANY_PHONE as string | undefined) || "+27612587564";
export const companyEmail = import.meta.env.VITE_COMPANY_EMAIL as string | undefined;
