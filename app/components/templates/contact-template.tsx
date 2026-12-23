"use client";

import React, { useEffect, useRef, useState } from "react";
import { CONTACT_BUDGET_TIERS, CONTACT_SERVICES } from "@/lib/constants";
import { QUOTE_EVENT } from "@/lib/quote";
import { CONTACT_EMAIL, WHATSAPP_NUMBER, whatsappLink } from "@/lib/site";
import { Button } from "@/app/components/ui/button";
import { Input, Textarea } from "@/app/components/ui/input";
import { LogoPixels } from "@/app/components/ui/logo";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
type Errors = Partial<Record<"service" | "message" | "name" | "email", string>>;

export const ContactTemplate: React.FC = () => {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({ service: "", businessName: "", message: "", budget: CONTACT_BUDGET_TIERS[0], name: "", email: "", phone: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [msg, setMsg] = useState("");
  const title = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  useEffect(() => {
    const onQuote = (e: Event) => {
      setData((d) => ({ ...d, service: (e as CustomEvent<string>).detail }));
      setErrors({});
      setStep((s) => (s === 0 ? 1 : s));
    };
    window.addEventListener(QUOTE_EVENT, onQuote);
    return () => window.removeEventListener(QUOTE_EVENT, onQuote);
  }, []);

  // Move the reader to the new question after they press a button in the form.
  useEffect(() => {
    if (moved.current) title.current?.focus({ preventScroll: true });
    moved.current = false;
  }, [step, status]);

  const set = (patch: Partial<typeof data>) => { setData((d) => ({ ...d, ...patch })); setErrors({}); };

  const check = (): Errors => {
    const e: Errors = {};
    if (step === 0 && !data.service) e.service = "Choose one so we know where to start.";
    if (step === 1 && data.message.trim().length < 5) e.message = "Tell us a little about what you want to achieve.";
    if (step === 2 && !data.name.trim()) e.name = "Enter your name.";
    if (step === 2 && !EMAIL.test(data.email)) e.email = "Enter an email address like name@example.com.";
    return e;
  };

  const next = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const found = check();
    setErrors(found);
    const bad = Object.keys(found)[0];
    if (bad) { document.getElementById(bad)?.focus(); return; }
    moved.current = true;
    if (step < 2) { setStep(step + 1); return; }
    moved.current = false;
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const j = await res.json();
      if (!res.ok) throw new Error(j.error || "Your message didn't go through. Please try again.");
      moved.current = true;
      setMsg(j.message);
      setStatus("success");
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "Your message didn't go through. Please try again.");
      setStatus("error");
    }
  };

  const chat = `Hi Kloratech, I'm ${data.name || "interested"}${data.businessName ? " from " + data.businessName : ""}. I'd like help with: ${data.service || "a project"}.`;

  return (
    <section id="contact" className="section on-dark bg-midnight text-white">
      <div className="wrap grid items-start gap-12 lg:grid-cols-12 lg:gap-12">
        <div className="lg:sticky lg:top-32 lg:col-span-5">
          <h2 className="h-section">Tell us what you need</h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-white/80">
            Three short questions, about a minute. We reply within one business day with a clear plan and a quote.
          </p>
          <ul className="mt-8 space-y-3 text-lg">
            <li className="flex gap-4"><span className="dot text-glow" />Your ideas stay private</li>
            <li className="flex gap-4"><span className="dot text-signal" />No pressure and no obligation</li>
          </ul>
          <p className="mt-10 text-white/80">Prefer to write?</p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="link mt-1 inline-block break-all text-lg">{CONTACT_EMAIL}</a>
          {WHATSAPP_NUMBER && <p className="mt-5"><a href={whatsappLink(chat)} target="_blank" rel="noopener noreferrer" className="link text-lg">Chat on WhatsApp</a></p>}
        </div>

        <div className="rounded-2xl bg-white p-5 text-midnight md:p-10 lg:col-span-7">
          {status === "success" ? (
            <div>
              <svg viewBox="0 0 100 100" aria-hidden="true" className="h-24 w-24"><LogoPixels /></svg>
              <h3 ref={title} tabIndex={-1} className="mt-8 text-4xl outline-none">Thank you, we&apos;ve got it</h3>
              <p className="mt-4 max-w-md text-lg text-muted">{msg}</p>
              {WHATSAPP_NUMBER && <Button href={whatsappLink(chat)} external className="mt-8">Chat with us on WhatsApp now</Button>}
            </div>
          ) : (
            <form onSubmit={next} noValidate>
              <p className="font-medium text-muted">Question {step + 1} of 3</p>
              <div aria-hidden="true" className="mt-3 grid grid-cols-3 gap-1.5">
                {[0, 1, 2].map((i) => (
                  <span key={i} className={`h-1.5 rounded-[2px] transition-colors duration-500 ${i <= step ? "bg-volt" : "bg-cloud"}`} />
                ))}
              </div>

              {step === 0 && (
                <fieldset className="mt-9">
                  <legend className="contents"><h3 ref={title} tabIndex={-1} className="text-3xl outline-none md:text-4xl">What do you need help with?</h3></legend>
                  <div className="mt-7 grid gap-3 sm:grid-cols-2">
                    {CONTACT_SERVICES.map((s, i) => {
                      const on = data.service === s.value;
                      return (
                        <button
                          key={s.value}
                          id={i === 0 ? "service" : undefined}
                          type="button"
                          aria-pressed={on}
                          onClick={() => set({ service: s.value })}
                          className={`flex gap-4 rounded-px border-2 p-4 text-left transition-colors sm:last:col-span-2 ${on ? "border-volt bg-[#f1efff]" : "border-line hover:border-glow"}`}
                        >
                          <span aria-hidden="true" className={`mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-[3px] border-2 ${on ? "border-volt" : "border-[#8a8fb0]"}`}>
                            {on && <span className="pop h-2.5 w-2.5 rounded-[1.5px] bg-volt" />}
                          </span>
                          <span>
                            <span className="block text-lg font-semibold leading-snug">{s.label}</span>{" "}
                            <span className="block text-muted">{s.hint}</span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  {errors.service && <p role="alert" className="mt-4 font-medium text-alert">{errors.service}</p>}
                </fieldset>
              )}

              {step === 1 && (
                <div className="mt-9 space-y-6">
                  <h3 ref={title} tabIndex={-1} className="text-3xl outline-none md:text-4xl">Tell us a little about it</h3>
                  <Input id="businessName" label="Business name (optional)" autoComplete="organization" placeholder="Sunrise Café" value={data.businessName} onChange={(e) => set({ businessName: e.target.value })} />
                  <Textarea id="message" label="What would you like to achieve?" placeholder="I want customers to book online and see my menu and prices" value={data.message} error={errors.message} onChange={(e) => set({ message: e.target.value })} />
                  <div role="group" aria-labelledby="size">
                    <p id="size" className="mb-2 font-semibold">Rough size of the project</p>
                    <div className="flex flex-wrap gap-2">
                      {CONTACT_BUDGET_TIERS.map((b) => (
                        <button key={b} type="button" aria-pressed={data.budget === b} onClick={() => set({ budget: b })} className={`min-h-11 rounded-px border-2 px-4 font-medium transition-colors ${data.budget === b ? "border-midnight bg-midnight text-white" : "border-line hover:border-glow"}`}>{b}</button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="mt-9 space-y-6">
                  <h3 ref={title} tabIndex={-1} className="text-3xl outline-none md:text-4xl">Where can we reach you?</h3>
                  <Input id="name" label="Your name" autoComplete="name" value={data.name} error={errors.name} onChange={(e) => set({ name: e.target.value })} />
                  <div className="grid gap-6 sm:grid-cols-2">
                    <Input id="email" type="email" label="Email" autoComplete="email" value={data.email} error={errors.email} onChange={(e) => set({ email: e.target.value })} />
                    <Input id="phone" type="tel" label="Phone or WhatsApp (optional)" autoComplete="tel" value={data.phone} onChange={(e) => set({ phone: e.target.value })} />
                  </div>
                  {status === "error" && <p role="alert" className="rounded-px border-l-8 border-alert bg-[#fdf0ee] p-4 font-medium text-[#8e2314]">{msg}</p>}
                </div>
              )}

              <div className="mt-10 flex items-center justify-between gap-4">
                {step > 0 ? <button type="button" onClick={() => { moved.current = true; setErrors({}); setStep(step - 1); }} className="link">Back</button> : <span />}
                <Button type="submit" tone="volt" disabled={status === "loading"}>
                  {step < 2 ? "Continue" : status === "loading" ? "Sending" : "Get my free quote"}
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
