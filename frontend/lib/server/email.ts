import { after } from "next/server";
import { site, siteUrl } from "@/lib/site";

// Email goes through Resend's HTTP API (no extra package). If RESEND_API_KEY is not set,
// emails are skipped silently so the site keeps working during development.

const ENTITIES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const esc = (s: unknown) => String(s ?? "").replace(/[&<>"']/g, (c) => ENTITIES[c]);

export const emailConfigured = () => !!process.env.RESEND_API_KEY;

/** Who gets the "new message / new order" alerts. */
function notifyList() {
  const raw = process.env.NOTIFY_EMAIL || site.email;
  return raw.split(",").map((s) => s.trim()).filter(Boolean);
}

type Mail = { to: string | string[]; subject: string; html: string; replyTo?: string };

async function deliver(m: Mail) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.EMAIL_FROM || `${site.name} <onboarding@resend.dev>`,
        to: m.to,
        subject: m.subject,
        html: m.html,
        ...(m.replyTo ? { reply_to: m.replyTo } : {}),
      }),
    });
    if (!res.ok) console.error("Resend error", res.status, await res.text());
  } catch (e) {
    console.error("Resend request failed", e);
  }
}

/** Send after the HTTP response is finished, so a slow mail API never delays the visitor. */
export function sendEmail(m: Mail) {
  if (!emailConfigured()) return;
  try {
    after(() => deliver(m));
  } catch {
    void deliver(m);
  }
}

// ── Templates ───────────────────────────────────────────────────────────────
const shell = (title: string, inner: string) => `<!doctype html><html><body style="margin:0;background:#fffdf5;font-family:Arial,Helvetica,sans-serif;color:#10201f">
<div style="max-width:560px;margin:0 auto;padding:24px">
  <div style="border:2px solid #10201f;border-radius:20px;overflow:hidden;background:#fff">
    <div style="background:#fdeeb4;border-bottom:2px solid #10201f;padding:18px 22px;font-size:20px;font-weight:800">${esc(site.name)}</div>
    <div style="padding:22px">
      <h1 style="margin:0 0 14px;font-size:22px">${esc(title)}</h1>
      ${inner}
    </div>
  </div>
  <p style="text-align:center;font-size:12px;color:#5b6b6a;margin-top:14px">${esc(site.name)} · ${esc(site.email)}</p>
</div></body></html>`;

const row = (k: string, v: string) =>
  `<tr><td style="padding:4px 12px 4px 0;color:#5b6b6a;font-size:13px;vertical-align:top">${esc(k)}</td><td style="padding:4px 0;font-size:14px;font-weight:600">${v}</td></tr>`;

export function notifyContact(c: { name: string; email: string; message: string; role?: string; app?: string }) {
  sendEmail({
    to: notifyList(),
    replyTo: c.email,
    subject: `New message from ${c.name}${c.app ? ` (${c.app})` : ""}`,
    html: shell(
      "New contact message",
      `<table>${row("Name", esc(c.name))}${row("Email", esc(c.email))}${row("I am", esc(c.role || "—"))}${row("About", esc(c.app || "All apps"))}</table>
      <p style="white-space:pre-wrap;background:#fdf8ee;border:2px solid #10201f;border-radius:12px;padding:14px;font-size:14px">${esc(c.message)}</p>
      <p style="font-size:13px;color:#5b6b6a">Reply to this email to answer ${esc(c.name)} directly.</p>`,
    ),
  });
  // Friendly confirmation to the sender
  sendEmail({
    to: c.email,
    subject: "We got your message",
    html: shell(
      `Thank you, ${c.name.split(" ")[0]}!`,
      `<p style="font-size:15px;line-height:1.55">We received your message and will reply as soon as we can, usually within two working days.</p>
      <p style="white-space:pre-wrap;background:#fdf8ee;border-radius:12px;padding:14px;font-size:13px;color:#3d4f4e">${esc(c.message)}</p>`,
    ),
  });
}

export function notifySubscriber(email: string) {
  sendEmail({
    to: email,
    subject: `Welcome to ${site.name}`,
    html: shell(
      "You're on the list 🎉",
      `<p style="font-size:15px;line-height:1.55">Thanks for joining. We'll send occasional news about our shop and apps. No spam, and you can unsubscribe any time by replying to this email.</p>`,
    ),
  });
  sendEmail({ to: notifyList(), subject: "New newsletter subscriber", html: shell("New subscriber", `<p>${esc(email)}</p>`) });
}

type OrderMail = {
  ref: string;
  total: number;
  items: { title: string; price: number; url: string | null }[];
  buyerEmail?: string;
  buyerName?: string;
  viewUrl?: string;
};

export function notifyOrder(o: OrderMail) {
  const money = (n: number) => `$${n.toFixed(2)}`;
  const lines = o.items
    .map(
      (i) =>
        `<tr><td style="padding:8px 0;border-bottom:1px solid #eee;font-size:14px;font-weight:700">${esc(i.title)}${
          i.url
            ? `<br><a href="${esc(i.url)}" style="font-size:13px;color:#ee5a33">Download your file</a>`
            : `<br><span style="font-size:12px;color:#5b6b6a">Download link will follow shortly</span>`
        }</td><td style="padding:8px 0;border-bottom:1px solid #eee;text-align:right;font-size:14px">${money(i.price)}</td></tr>`,
    )
    .join("");
  if (o.buyerEmail) {
    sendEmail({
      to: o.buyerEmail,
      subject: `Your order ${o.ref}`,
      html: shell(
        `Thank you${o.buyerName ? `, ${o.buyerName.split(" ")[0]}` : ""}!`,
        `<p style="font-size:15px">Your payment was received. Order <b>${esc(o.ref)}</b>.</p>
        <table style="width:100%;border-collapse:collapse">${lines}<tr><td style="padding:10px 0;font-weight:800">Total</td><td style="padding:10px 0;text-align:right;font-weight:800">${money(o.total)}</td></tr></table>
        ${o.viewUrl ? `<p style="margin:16px 0"><a href="${esc(o.viewUrl)}" style="display:inline-block;background:#ff6b4a;color:#fff;font-weight:800;text-decoration:none;padding:12px 20px;border-radius:999px">Open your order page</a></p>` : ""}
        <p style="font-size:13px;color:#5b6b6a">Keep this email: it has your download links.</p>`,
      ),
    });
  }
  sendEmail({
    to: notifyList(),
    subject: `New order ${o.ref} · ${money(o.total)}`,
    html: shell(
      "New paid order",
      `<table>${row("Order", esc(o.ref))}${row("Buyer", esc(`${o.buyerName || ""} ${o.buyerEmail || ""}`.trim() || "—"))}${row("Total", money(o.total))}</table>
      <ul>${o.items.map((i) => `<li>${esc(i.title)} · ${money(i.price)}</li>`).join("")}</ul>`,
    ),
  });
}

export function notifyFree(o: { email: string; name: string; title: string; url: string | null; viewUrl: string }) {
  sendEmail({
    to: o.email,
    replyTo: site.email,
    subject: `Your free download: ${o.title}`,
    html: shell(
      `Thank you, ${o.name.split(" ")[0]}!`,
      `<p style="font-size:15px;line-height:1.6">Thanks for choosing <b>${esc(o.title)}</b>. Your free book is ready.</p>
      ${o.url ? `<p style="margin:20px 0"><a href="${esc(o.url)}" style="display:inline-block;background:#ff6b4a;color:#fff;font-weight:800;text-decoration:none;padding:12px 20px;border-radius:999px">Download your book</a></p>` : ""}
      <p><a href="${esc(o.viewUrl)}" style="color:#ee5a33">Open your download page</a></p>
      <div style="margin-top:22px;padding:16px;background:#fdf8ee;border-radius:12px">
        <h2 style="margin:0 0 8px;font-size:17px">Would you review the book?</h2>
        <p style="margin:0;font-size:14px;line-height:1.6">We’d love to hear what you think. Just reply to this email with what you enjoyed or what could be better. Your feedback helps us make useful resources for children, families, teachers and therapists.</p>
      </div>
      <h2 style="margin:22px 0 8px;font-size:17px">About Hope Bridge Digital</h2>
      <p style="margin:0;font-size:14px;line-height:1.6">We create calm, practical learning materials and apps for autistic children and children with speech, language and attention needs, for use at home, school and in therapy.</p>
      <p style="margin:16px 0 0;font-size:14px"><a href="${esc(`${siteUrl}/shop`)}" style="color:#ee5a33;font-weight:700">Explore more books and resources</a> · <a href="mailto:${esc(site.email)}" style="color:#ee5a33">Contact us</a></p>`,
    ),
  });
}
