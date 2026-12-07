import { ApiError } from "./db";

const base = () => (process.env.PAYPAL_ENV === "live" ? "https://api-m.paypal.com" : "https://api-m.sandbox.paypal.com");

export async function paypalToken() {
  const id = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID;
  const secret = process.env.PAYPAL_CLIENT_SECRET;
  if (!id || !secret) throw new ApiError(503, "PayPal is not configured yet. Add the PayPal keys to .env.local.");
  const res = await fetch(`${base()}/v1/oauth2/token`, {
    method: "POST",
    headers: { Authorization: `Basic ${Buffer.from(`${id}:${secret}`).toString("base64")}`, "Content-Type": "application/x-www-form-urlencoded" },
    body: "grant_type=client_credentials",
    cache: "no-store",
  });
  if (!res.ok) throw new ApiError(502, "Could not reach PayPal.");
  return (await res.json()).access_token as string;
}

export async function createPayPalOrder(total: string, description: string, reference: string) {
  const res = await fetch(`${base()}/v2/checkout/orders`, {
    method: "POST",
    headers: { Authorization: `Bearer ${await paypalToken()}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      intent: "CAPTURE",
      purchase_units: [{ reference_id: reference, description: description.slice(0, 120), amount: { currency_code: "USD", value: total } }],
    }),
    cache: "no-store",
  });
  const data = await res.json();
  if (!res.ok) throw new ApiError(502, "PayPal could not create the order.");
  return data.id as string;
}

export async function capturePayPalOrder(id: string) {
  const res = await fetch(`${base()}/v2/checkout/orders/${encodeURIComponent(id)}/capture`, {
    method: "POST",
    headers: { Authorization: `Bearer ${await paypalToken()}`, "Content-Type": "application/json" },
    cache: "no-store",
  });
  const data = await res.json();
  if (!res.ok) throw new ApiError(502, "PayPal could not capture the payment.");
  const cap = data.purchase_units?.[0]?.payments?.captures?.[0];
  return {
    status: data.status as string,
    // the order can be COMPLETED while the money itself is still PENDING (under PayPal review)
    captureStatus: cap?.status as string | undefined,
    amount: cap?.amount?.value as string | undefined,
    currency: cap?.amount?.currency_code as string | undefined,
    captureId: cap?.id as string | undefined,
    payerEmail: data.payer?.email_address as string | undefined,
    payerName: [data.payer?.name?.given_name, data.payer?.name?.surname].filter(Boolean).join(" "),
  };
}

/** Where a payment that PayPal held for review stands now: COMPLETED, PENDING, DECLINED… */
export async function paypalCaptureStatus(captureId: string) {
  const res = await fetch(`${base()}/v2/payments/captures/${encodeURIComponent(captureId)}`, {
    headers: { Authorization: `Bearer ${await paypalToken()}` },
    cache: "no-store",
  });
  if (!res.ok) throw new ApiError(502, "Could not check the payment with PayPal.");
  return (await res.json()).status as string;
}

/** Settings check: can we log in to PayPal with the configured keys? */
export async function testPayPal() {
  await paypalToken();
  return { mode: process.env.PAYPAL_ENV === "live" ? "live" : "sandbox" };
}
