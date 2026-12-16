import type { VercelRequest, VercelResponse } from "@vercel/node";
import { FieldValue, Timestamp } from "firebase-admin/firestore";
import { adminDb } from "../../server/admin";
import {
  confirmPayFastNotification,
  isPayFastSourceIp,
  itnValidationBody,
  verifyItnSignature
} from "../../server/payfast";

export const config = { api: { bodyParser: false } };

async function readRawBody(req: VercelRequest): Promise<string> {
  const chunks: Buffer[] = [];
  for await (const chunk of req) chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  return Buffer.concat(chunks).toString("utf8");
}

function addOneMonth(date: Date) {
  const next = new Date(date);
  const originalDay = next.getDate();
  next.setMonth(next.getMonth() + 1);
  if (next.getDate() < originalDay) next.setDate(0);
  return next;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") return res.status(405).send("Method not allowed.");

  try {
    const rawBody = await readRawBody(req);
    const params = new URLSearchParams(rawBody);
    const data = Object.fromEntries(params.entries());
    const passphrase = process.env.PAYFAST_PASSPHRASE;
    const merchantId = process.env.PAYFAST_MERCHANT_ID;
    const sandbox = process.env.PAYFAST_ENV === "sandbox";

    if (!passphrase || !merchantId) return res.status(503).send("Payment notification is not configured.");
    if (!verifyItnSignature(rawBody, passphrase)) return res.status(400).send("Invalid signature.");
    if (data.merchant_id !== merchantId) return res.status(400).send("Merchant mismatch.");

    if (!sandbox) {
      const sourceIpHeader = req.headers["x-real-ip"];
      const sourceIp = Array.isArray(sourceIpHeader) ? sourceIpHeader[0] : sourceIpHeader;
      if (!sourceIp || !isPayFastSourceIp(sourceIp.trim())) {
        return res.status(400).send("Untrusted payment source.");
      }
    }

    const validationBody = itnValidationBody(rawBody);
    const isValid = await confirmPayFastNotification(validationBody);
    if (!isValid) return res.status(400).send("Payment provider validation failed.");

    const paymentId = data.m_payment_id;
    const token = data.token;
    const paymentRef = paymentId ? adminDb.collection("paymentIntents").doc(paymentId) : null;
    const paymentSnapshot = paymentRef ? await paymentRef.get() : null;

    let uid = paymentSnapshot?.exists ? String(paymentSnapshot.data()?.uid || "") : "";
    let membershipRef = uid ? adminDb.collection("memberships").doc(uid) : null;
    let membershipSnapshot = membershipRef ? await membershipRef.get() : null;

    if (!membershipRef && token) {
      const matches = await adminDb.collection("memberships").where("paymentToken", "==", token).limit(1).get();
      if (!matches.empty) {
        membershipRef = matches.docs[0].ref;
        membershipSnapshot = matches.docs[0];
        uid = matches.docs[0].id;
      }
    }

    if (!uid || !membershipRef) return res.status(404).send("No matching member payment.");
    const expectedAmount = Number(
      paymentSnapshot?.data()?.amount ??
      membershipSnapshot?.data()?.monthlyAmount ??
      process.env.MEMBERSHIP_PRICE_ZAR
    );
    const receivedAmount = Number(data.amount_gross);
    if (!Number.isFinite(expectedAmount) || !Number.isFinite(receivedAmount) || Math.abs(expectedAmount - receivedAmount) > 0.01) {
      return res.status(400).send("Payment amount mismatch.");
    }

    const providerPaymentId = data.pf_payment_id || paymentId || `unknown-${Date.now()}`;
    const eventRef = adminDb.collection("itnEvents").doc(String(providerPaymentId));
    const existingEvent = await eventRef.get();
    if (existingEvent.exists) return res.status(200).send("OK");

    const status = data.payment_status;
    if (status === "COMPLETE") {
      const now = new Date();
      const previous = membershipSnapshot?.data() || {};
      await membershipRef.set({
        uid,
        status: "active",
        planId: previous.planId || "monthly",
        monthlyAmount: expectedAmount.toFixed(2),
        paymentToken: token || previous.paymentToken || null,
        activatedAt: previous.activatedAt || FieldValue.serverTimestamp(),
        lastPaidAt: FieldValue.serverTimestamp(),
        nextBillingAt: Timestamp.fromDate(addOneMonth(now)),
        updatedAt: FieldValue.serverTimestamp()
      }, { merge: true });
      if (paymentRef) {
        await paymentRef.set({
          status: "complete",
          providerPaymentId: data.pf_payment_id || null,
          paymentToken: token || null,
          completedAt: FieldValue.serverTimestamp()
        }, { merge: true });
      }
    } else if (status === "FAILED" || status === "CANCELLED") {
      await membershipRef.set({
        status: "past_due",
        updatedAt: FieldValue.serverTimestamp()
      }, { merge: true });
      if (paymentRef) await paymentRef.set({ status: status.toLowerCase(), updatedAt: FieldValue.serverTimestamp() }, { merge: true });
    }

    await eventRef.set({
      uid,
      paymentId: paymentId || null,
      providerPaymentId: data.pf_payment_id || null,
      paymentStatus: status || "UNKNOWN",
      receivedAt: FieldValue.serverTimestamp()
    });
    return res.status(200).send("OK");
  } catch {
    return res.status(500).send("Notification processing failed.");
  }
}