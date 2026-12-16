import type { VercelRequest, VercelResponse } from "@vercel/node";
import { randomUUID } from "node:crypto";
import { FieldValue } from "firebase-admin/firestore";
import { adminDb, verifyBearerToken } from "../../server/admin";
import { createPayFastSignature, type PayFastFields } from "../../server/payfast";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed." });

  try {
    const identity = await verifyBearerToken(req);
    const planId = req.body?.planId;
    if (planId !== "monthly") return res.status(400).json({ error: "Unknown membership plan." });
    const termsVersion = process.env.MEMBERSHIP_TERMS_VERSION;
    if (!termsVersion || req.body?.termsVersion !== termsVersion) {
      return res.status(409).json({ error: "The approved membership agreement has not been configured. Please contact the company." });
    }

    const merchantId = process.env.PAYFAST_MERCHANT_ID;
    const merchantKey = process.env.PAYFAST_MERCHANT_KEY;
    const passphrase = process.env.PAYFAST_PASSPHRASE;
    const appUrl = process.env.APP_URL?.replace(/\/$/, "");
    const amount = Number(process.env.MEMBERSHIP_PRICE_ZAR);

    if (!merchantId || !merchantKey || !passphrase || !appUrl || !Number.isFinite(amount) || amount < 5) {
      return res.status(503).json({ error: "Secure subscription checkout is not configured. Please contact the company." });
    }

    const profileSnapshot = await adminDb.collection("users").doc(identity.uid).get();
    const profile = profileSnapshot.data() || {};
    const vehicle = profile.vehicle || {};
    const firstName = String(profile.firstName || identity.name?.split(" ")[0] || "Member").slice(0, 100);
    const lastName = String(profile.lastName || identity.name?.split(" ").slice(1).join(" ") || "").slice(0, 100);
    const email = String(identity.email || profile.email || "").slice(0, 100);
    const phone = String(profile.phone || "").replace(/[^0-9+]/g, "").slice(0, 16);

    if (!email) return res.status(400).json({ error: "A verified email address is required for subscription checkout." });

    const membershipRef = adminDb.collection("memberships").doc(identity.uid);
    const currentMembership = await membershipRef.get();
    if (currentMembership.exists && currentMembership.data()?.status === "active") {
      return res.status(409).json({ error: "You already have an active membership. Open your membership dashboard to manage it." });
    }

    const paymentId = `PB-${identity.uid.slice(0, 8)}-${randomUUID()}`;
    const formattedAmount = amount.toFixed(2);
    await membershipRef.set({
      uid: identity.uid,
      status: "pending",
      planId: "monthly",
      monthlyAmount: formattedAmount,
      termsVersion,
      pendingPaymentId: paymentId,
      updatedAt: FieldValue.serverTimestamp()
    }, { merge: true });
    await adminDb.collection("paymentIntents").doc(paymentId).set({
      uid: identity.uid,
      planId: "monthly",
      amount: formattedAmount,
      termsVersion,
      status: "pending",
      createdAt: FieldValue.serverTimestamp()
    });

    const fields: PayFastFields = {
      merchant_id: merchantId,
      merchant_key: merchantKey,
      return_url: `${appUrl}/membership?payment=returned`,
      cancel_url: `${appUrl}/join?payment=cancelled`,
      notify_url: `${appUrl}/api/payfast/itn`,
      name_first: firstName,
      name_last: lastName,
      email_address: email,
      ...(phone ? { cell_number: phone } : {}),
      m_payment_id: paymentId,
      amount: formattedAmount,
      item_name: "Panelbeater monthly membership",
      item_description: `Vehicle support membership — ${vehicle.make || ""} ${vehicle.model || ""}`.trim(),
      subscription_type: "1",
      recurring_amount: formattedAmount,
      frequency: "3",
      cycles: "0",
      subscription_notify_email: "true",
      subscription_notify_webhook: "true",
      subscription_notify_buyer: "true"
    };
    const signature = createPayFastSignature(fields, passphrase);
    const checkoutUrl = process.env.PAYFAST_ENV === "sandbox"
      ? "https://sandbox.payfast.co.za/eng/process"
      : "https://www.payfast.co.za/eng/process";

    return res.status(200).json({
      checkoutUrl,
      fields: { ...fields, signature }
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to create checkout.";
    const status = message.includes("Authentication") || message.includes("Firebase ID token") ? 401 : 500;
    return res.status(status).json({ error: status === 401 ? "Please sign in again." : "We couldn't start checkout. Please try again." });
  }
}