"use client";

import React, { useState } from "react";
import { DEMO_LANGS, DEMO_PRODUCTS, DEMO_WORDS, type DemoLang, type DemoProduct } from "@/lib/pos-demo";
import { Logo } from "@/app/components/ui/logo";
import { QuoteLink } from "@/app/components/ui/quote-link";

const POINTS = [
  "Keeps selling when the internet drops, and sends the sales later",
  "Takes cash, card, bank transfer and QR, or a mix of them",
  "Tracks stock, daily totals and what each customer owes",
  "Works in English, Sinhala and Tamil",
];
const METHODS = ["cash", "card", "qr", "credit"] as const;
const rs = (n: number) => `Rs ${n.toLocaleString("en-US")}`;
const FONT: Record<DemoLang, string> = { en: "", si: "var(--font-si), var(--font-sans)", ta: "var(--font-ta), var(--font-sans)" };

export const PosTemplate: React.FC = () => {
  const [lang, setLang] = useState<DemoLang>("en");
  const [cart, setCart] = useState<Record<string, number>>({ BREAD: 1, TEA: 2 });
  const [method, setMethod] = useState<(typeof METHODS)[number]>("cash");
  const [bill, setBill] = useState<{ no: number; lines: [DemoProduct, number][]; total: number; method: string } | null>(null);
  const [count, setCount] = useState(45);
  const w = DEMO_WORDS[lang];
  const lines = DEMO_PRODUCTS.filter((p) => cart[p.id]).map((p) => [p, cart[p.id]] as [DemoProduct, number]);
  const total = lines.reduce((t, [p, n]) => t + p.price * n, 0);

  const add = (id: string) => { setBill(null); setCart((c) => (bill ? { [id]: 1 } : { ...c, [id]: Math.min((c[id] || 0) + 1, 99) })); };
  const less = (id: string) => setCart((c) => ({ ...c, [id]: Math.max((c[id] || 0) - 1, 0) }));
  const pay = () => { setBill({ no: count, lines, total, method }); setCount(count + 1); setCart({}); };

  return (
    <section id="pos" className="section bg-white">
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-5">
            <Logo product="pos" className="h-7 max-w-full md:h-8" />
            <h2 className="h-section mt-7">A till that speaks your language</h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">Go on, sell something. This is a small demo of Kloratech POS with sample products and prices.</p>
            <ul className="mt-6 max-w-md space-y-3">
              {POINTS.map((p) => (
                <li key={p} className="flex gap-4"><span className="dot text-volt" /><span>{p}</span></li>
              ))}
            </ul>
            <QuoteLink service="Kloratech POS" className="btn btn-volt mt-8">Ask for a demo</QuoteLink>
          </div>

          <div className="min-w-0 lg:col-span-7 lg:self-center">
            <div className="on-dark rounded-2xl bg-midnight p-3 text-white md:p-4" lang={lang} style={{ fontFamily: FONT[lang] || undefined }}>
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 md:pb-4">
                <p className="text-lg font-semibold">{w.sale}</p>
                <div role="group" aria-label="Till language" className="flex flex-wrap gap-1">
                  {DEMO_LANGS.map((l) => (
                    <button
                      key={l.id}
                      type="button"
                      lang={l.id}
                      aria-pressed={lang === l.id}
                      onClick={() => setLang(l.id)}
                      style={{ fontFamily: FONT[l.id] || undefined }}
                      className={`min-h-11 rounded-px px-3 text-base font-medium transition-colors md:px-4 ${lang === l.id ? "bg-white text-midnight" : "text-white hover:bg-white/15"}`}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-3 md:grid-cols-[1.15fr_1fr] md:gap-4">
                <ul className="grid grid-cols-2 content-start gap-2">
                  {DEMO_PRODUCTS.map((p) => (
                    <li key={p.id}>
                      <button type="button" onClick={() => add(p.id)} lang="en" className="group flex h-full min-h-16 w-full flex-col justify-center rounded-px bg-midnight-2 p-2 text-center transition-colors hover:bg-[#262b66] active:bg-volt md:p-3 md:text-left">
                        <span className="min-w-0 font-sans">
                          <span className="block text-sm font-medium leading-tight md:text-base">{p.name}</span>
                          <span className="mt-0.5 block text-sm text-white/75 md:text-base">{rs(p.price)}</span>
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>

                <div className="flex min-h-80 flex-col md:min-h-[27rem] rounded-px bg-white text-midnight">
                  {bill ? (
                    <div className="flex flex-1 flex-col bg-midnight">
                      <div role="status" className="printing">
                        <div className="bg-white p-5">
                          <p className="flex items-center justify-between font-semibold"><span>{w.bill}</span><span className="font-sans">SC-D1-{String(bill.no).padStart(6, "0")}</span></p>
                          <ul className="mt-4 space-y-2 border-y-2 border-dashed border-line py-4">
                            {bill.lines.map(([p, n]) => (
                              <li key={p.id} className="flex justify-between gap-3 font-sans" lang="en"><span>{n} × {p.name}</span><span className="tabular-nums">{rs(p.price * n)}</span></li>
                            ))}
                          </ul>
                          <p className="mt-4 flex justify-between text-xl font-bold"><span>{w.total}</span><span className="font-sans tabular-nums">{rs(bill.total)}</span></p>
                          <p className="mt-1 text-muted">{w[bill.method as (typeof METHODS)[number]]}</p>
                        </div>
                        <div className="receipt-edge" />
                      </div>
                      <button type="button" onClick={() => setBill(null)} className="btn btn-light mt-auto w-full" style={{ fontFamily: "inherit" }}>{w.sale}</button>
                    </div>
                  ) : (
                    <>
                      <p className="px-4 pt-4 font-semibold">{w.cart}</p>
                      <ul className="flex-1 px-4 py-2" aria-live="polite">
                        {lines.length === 0 && <li className="py-3 text-muted">{w.empty}</li>}
                        {lines.map(([p, n]) => (
                          <li key={p.id} className="pop flex flex-wrap items-center justify-end gap-2 border-b border-line py-1.5">
                            <span lang="en" className="min-w-24 flex-1 font-sans leading-tight">{p.name}</span>
                            <button type="button" onClick={() => less(p.id)} aria-label={`${w.undo} ${p.name}`} className="grid h-11 w-11 place-items-center rounded-px bg-cloud text-xl font-semibold leading-none hover:bg-line">−</button>
                            <span className="w-6 text-center font-sans font-semibold tabular-nums">{n}</span>
                            <span className="w-[4.7rem] text-right font-sans tabular-nums">{rs(p.price * n)}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="p-4">
                        <p className="flex items-baseline justify-between"><span className="font-semibold">{w.total}</span><span key={total} className="pop font-sans text-3xl font-bold tracking-tight tabular-nums">{rs(total)}</span></p>
                        <div role="group" aria-label={w.method} className="mt-3 flex flex-wrap gap-1">
                          {METHODS.map((m) => (
                            <button key={m} type="button" aria-pressed={method === m} onClick={() => setMethod(m)} className={`min-h-11 flex-1 rounded-px px-2 text-[0.95rem] font-medium leading-tight ${method === m ? "bg-midnight text-white" : "bg-cloud hover:bg-line"}`}>{w[m]}</button>
                          ))}
                        </div>
                        <button type="button" onClick={pay} disabled={!total} className="btn btn-volt mt-2 w-full" style={{ fontFamily: "inherit" }}>{w.complete}</button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
