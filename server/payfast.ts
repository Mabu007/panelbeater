import { createHash, timingSafeEqual } from "node:crypto";

export type PayFastFields = Record<string, string>;

function phpUrlEncode(value: string) {
  return encodeURIComponent(value)
    .replace(/%20/g, "+")
    .replace(/[!'()*~]/g, (character) =>
      `%${character.charCodeAt(0).toString(16).toUpperCase()}`
    );
}

export function payFastParameterString(fields: PayFastFields, includeSignature = false) {
  return Object.entries(fields)
    .filter(([key, value]) => (includeSignature || key !== "signature") && value !== "")
    .map(([key, value]) => `${key}=${phpUrlEncode(String(value).trim())}`)
    .join("&");
}

export function createPayFastSignature(fields: PayFastFields, passphrase: string) {
  const parameterString = payFastParameterString(fields);
  const salted = passphrase
    ? `${parameterString}&passphrase=${phpUrlEncode(passphrase.trim())}`
    : parameterString;
  return createHash("md5").update(salted).digest("hex");
}

export function constantTimeEqual(left: string, right: string) {
  const a = Buffer.from(left.toLowerCase(), "utf8");
  const b = Buffer.from(right.toLowerCase(), "utf8");
  return a.length === b.length && timingSafeEqual(a, b);
}

function ipv4ToInt(ip: string): number | null {
  const parts = ip.split(".").map(Number);
  if (parts.length !== 4 || parts.some((part) => !Number.isInteger(part) || part < 0 || part > 255)) return null;
  return (((parts[0] << 24) >>> 0) + (parts[1] << 16) + (parts[2] << 8) + parts[3]) >>> 0;
}

function inCidr(ip: string, cidr: string) {
  const [network, bitsText] = cidr.split("/");
  const addressInt = ipv4ToInt(ip);
  const networkInt = ipv4ToInt(network);
  const bits = Number(bitsText);
  if (addressInt === null || networkInt === null || !Number.isInteger(bits)) return false;
  const mask = bits === 0 ? 0 : (0xffffffff << (32 - bits)) >>> 0;
  return (addressInt & mask) === (networkInt & mask);
}

export function isPayFastSourceIp(ip: string) {
  const ranges = [
    "197.97.145.144/28",
    "41.74.179.192/27",
    "102.216.36.0/28",
    "102.216.36.128/28",
    "144.126.193.139/32"
  ];
  return ranges.some((range) => inCidr(ip, range));
}

export function payFastHost() {
  return process.env.PAYFAST_ENV === "sandbox" ? "sandbox.payfast.co.za" : "www.payfast.co.za";
}

export async function confirmPayFastNotification(rawBody: string) {
  const response = await fetch(`https://${payFastHost()}/eng/query/validate`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: rawBody
  });
  if (!response.ok) return false;
  return (await response.text()).trim() === "VALID";
}

export function verifyItnSignature(rawBody: string, passphrase: string) {
  // PayFast ITN fields are signed in the order received, up to (but not including) signature.
  // Keep empty values and do not trim values: this mirrors PayFast's ITN verification example.
  const entries = Array.from(new URLSearchParams(rawBody).entries());
  const signatureIndex = entries.findIndex(([key]) => key === "signature");
  if (signatureIndex < 0) return false;

  const signature = entries[signatureIndex][1];
  const parameterString = entries
    .slice(0, signatureIndex)
    .map(([key, value]) => `${key}=${phpUrlEncode(value)}`)
    .join("&");
  const salted = passphrase
    ? `${parameterString}&passphrase=${phpUrlEncode(passphrase)}`
    : parameterString;
  const expected = createHash("md5").update(salted).digest("hex");
  return constantTimeEqual(signature, expected);
}

export function itnValidationBody(rawBody: string) {
  const entries = Array.from(new URLSearchParams(rawBody).entries());
  const signatureIndex = entries.findIndex(([key]) => key === "signature");
  if (signatureIndex < 0) return "";
  return entries
    .slice(0, signatureIndex)
    .map(([key, value]) => `${key}=${phpUrlEncode(value)}`)
    .join("&");
}