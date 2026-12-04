"use client";

import { useEffect, useRef, useState } from "react";
import { CreditCard, Lock } from "lucide-react";

type Download = { id: string; title: string; url: string | null };
export type Done = { ref: string; total: number; downloads: Download[]; viewUrl: string };
export type Buyer = { name: string; email: string };

/* PayPal's SDK has no bundled types; these are the few calls we use. */
type Renderable = { render: (el: string | HTMLElement) => Promise<void> };
type CardFieldsApi = {
  isEligible: () => boolean;
  NameField: (o?: object) => Renderable;
  NumberField: (o?: object) => Renderable;
  ExpiryField: (o?: object) => Renderable;
  CVVField: (o?: object) => Renderable;
  submit: (o?: object) => Promise<void>;
};
declare global {
  interface Window {
    paypal?: {
      Buttons: (o: Record<string, unknown>) => { render: (el: HTMLElement) => Promise<void>; close?: () => void };
      CardFields?: (o: Record<string, unknown>) => CardFieldsApi;
    };
  }
}

const CLIENT_ID = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID;

function loadSdk() {
  return new Promise<void>((resolve, reject) => {
    if (window.paypal) return resolve();
    const existing = document.getElementById("paypal-sdk");
    if (existing) {
      existing.addEventListener("load", () => resolve());
      return;
    }
    const sc = document.createElement("script");
    sc.id = "paypal-sdk";
    sc.src = `https://www.paypal.com/sdk/js?client-id=${CLIENT_ID}&currency=USD&intent=capture&components=buttons,card-fields&disable-funding=credit`;
    sc.onload = () => resolve();
    sc.onerror = () => reject(new Error("PayPal failed to load"));
    document.head.appendChild(sc);
  });
}

const box = "h-12 rounded-xl border-2 border-[#10201f] bg-white px-1 transition focus-within:shadow-[3px_3px_0_#10201f]";
const label = "mb-1 block text-sm font-extrabold";
const fieldStyle = { input: { "font-size": "16px", "font-family": "Nunito, system-ui, sans-serif", "font-weight": "600", color: "#10201f", padding: "0 12px" }, ".invalid": { color: "#c2410c" } };

export function PayPalCheckout({ ids, buyer, validate, onPaid }: { ids: string[]; buyer: Buyer; validate: () => boolean; onPaid?: (d: Done) => void }) {
  const btnBox = useRef<HTMLDivElement>(null);
  const idsRef = useRef(ids);
  idsRef.current = ids;
  const buyerRef = useRef(buyer);
  buyerRef.current = buyer;
  const validateRef = useRef(validate);
  validateRef.current = validate;
  const paidRef = useRef(onPaid);
  paidRef.current = onPaid;

  const cardRef = useRef<CardFieldsApi | null>(null);
  const [err, setErr] = useState("");
  const [cardOn, setCardOn] = useState(false);
  const [busy, setBusy] = useState(false);
  const key = ids.join("|");

  useEffect(() => {
    if (!CLIENT_ID || !ids.length) return;
    let closed = false;
    let btn: { close?: () => void } | undefined;

    const createOrder = async () => {
      setErr("");
      const r = await fetch("/api/paypal/create-order", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ items: idsRef.current, buyer: buyerRef.current }) });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || "Could not start checkout.");
      return d.id as string;
    };
    const onApprove = async (data: { orderID: string }) => {
      const r = await fetch("/api/paypal/capture", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ orderID: data.orderID }) });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || "Payment could not be completed.");
      paidRef.current?.(d);
    };
    const onError = (e: unknown) => {
      setBusy(false);
      setErr(e instanceof Error && e.message ? e.message : "Something went wrong with the payment. You were not charged.");
    };

    loadSdk()
      .then(async () => {
        const pp = window.paypal;
        if (closed || !pp) return;

        // Card boxes (hosted by PayPal, so card numbers never reach our server)
        if (pp.CardFields) {
          const cf = pp.CardFields({ createOrder, onApprove, onError, style: fieldStyle });
          if (cf.isEligible()) {
            cardRef.current = cf;
            await Promise.all([
              cf.NameField({ placeholder: "Name on card" }).render("#hb-card-name"),
              cf.NumberField({ placeholder: "1234 5678 9012 3456" }).render("#hb-card-number"),
              cf.ExpiryField({ placeholder: "MM / YY" }).render("#hb-card-expiry"),
              cf.CVVField({ placeholder: "CVV" }).render("#hb-card-cvv"),
            ]);
            if (!closed) setCardOn(true);
          }
        }

        // PayPal button
        if (btnBox.current) {
          btnBox.current.innerHTML = "";
          const b = pp.Buttons({
            style: { layout: "vertical", shape: "pill", color: "gold", label: "paypal", height: 46 },
            onClick: (_d: unknown, actions: { resolve: () => Promise<void>; reject: () => Promise<void> }) => (validateRef.current() ? actions.resolve() : actions.reject()),
            createOrder,
            onApprove,
            onError,
          });
          btn = b;
          b.render(btnBox.current);
        }
      })
      .catch(() => setErr("PayPal could not load. Check your connection and try again."));

    return () => {
      closed = true;
      btn?.close?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const payByCard = async () => {
    setErr("");
    if (!validateRef.current() || !cardRef.current) return;
    setBusy(true);
    try {
      await cardRef.current.submit();
    } catch {
      setBusy(false);
      setErr("Please check your card details and try again. You were not charged.");
    }
  };

  /* No keys yet: show the form so you can see the layout, but it cannot take payment. */
  if (!CLIENT_ID) {
    return (
      <div>
        <div className="grid gap-3 opacity-60" aria-hidden="true">
          <div><span className={label}>Name on card</span><div className={box} /></div>
          <div><span className={label}>Card number</span><div className={box} /></div>
          <div className="grid grid-cols-2 gap-3">
            <div><span className={label}>Expiry</span><div className={box} /></div>
            <div><span className={label}>CVV</span><div className={box} /></div>
          </div>
          <div className="flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-[#10201f]/50 bg-[#ff6b4a]/50 font-extrabold text-white"><Lock size={16} /> Pay by card</div>
        </div>
        <p role="status" className="mt-4 rounded-xl border-2 border-dashed border-[#10201f]/40 p-3 text-xs font-bold">
          Payments are switched off until the PayPal keys are added to <code>.env.local</code>. Add <code>NEXT_PUBLIC_PAYPAL_CLIENT_ID</code> and <code>PAYPAL_CLIENT_SECRET</code>, then restart the site.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className={cardOn ? "grid gap-3" : "hidden"}>
        <div><span className={label}>Name on card</span><div id="hb-card-name" className={box} /></div>
        <div><span className={label}>Card number</span><div id="hb-card-number" className={box} /></div>
        <div className="grid grid-cols-2 gap-3">
          <div><span className={label}>Expiry</span><div id="hb-card-expiry" className={box} /></div>
          <div><span className={label}>CVV</span><div id="hb-card-cvv" className={box} /></div>
        </div>
        <button
          type="button"
          onClick={payByCard}
          disabled={busy}
          className="flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-[#10201f] bg-[#ff6b4a] px-6 text-lg font-extrabold text-white shadow-[4px_4px_0_#10201f] transition hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-60"
        >
          {busy ? "Processing…" : <><CreditCard size={18} /> Pay by card</>}
        </button>
        <p className="flex items-center gap-1.5 text-xs font-semibold text-[#1b3b3f]"><Lock size={12} /> Card details go straight to PayPal over a secure connection.</p>
        <div className="flex items-center gap-3 text-xs font-extrabold text-[#1b3b3f]"><span className="h-px flex-1 bg-[#10201f]/25" />or<span className="h-px flex-1 bg-[#10201f]/25" /></div>
      </div>
      <div ref={btnBox} className="min-h-[46px]" />
      {err && <p role="alert" className="mt-2 text-sm font-bold text-[#c2410c]">{err}</p>}
    </div>
  );
}
