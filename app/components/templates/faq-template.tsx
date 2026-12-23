import React from "react";
import { FAQS } from "@/lib/constants";
import { CONTACT_EMAIL } from "@/lib/site";

export const FaqTemplate: React.FC = () => (
  <section id="faq" className="section bg-white">
    <div className="wrap grid gap-10 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <h2 className="h-section">Questions people ask us</h2>
        <p className="mt-4 text-muted">Yours isn&apos;t here? <a href={`mailto:${CONTACT_EMAIL}`} className="link text-volt">Send us an email</a></p>
      </div>
      <div className="lg:col-span-8">
        {FAQS.map((f) => (
          <details key={f.q} name="faq" className="group border-b border-line first:border-t">
            <summary className="flex min-h-11 items-center justify-between gap-6 py-5">
              <h3 className="text-lg md:text-xl">{f.q}</h3>
              <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-[2px] bg-line transition-all duration-300 group-open:rotate-45 group-open:bg-volt" />
            </summary>
            <p className="pop max-w-2xl pb-6 text-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);
