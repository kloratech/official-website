"use client";

import React, { useState } from "react";
import Link from "next/link";
import { INDUSTRIES, LIVE_PROJECTS } from "@/lib/constants";
import { Logo } from "@/app/components/ui/logo";
import { QuoteLink } from "@/app/components/ui/quote-link";
import { SectionHeader } from "@/app/components/ui/section-header";

export const IndustriesTemplate: React.FC = () => {
  const [id, setId] = useState(INDUSTRIES[0].id);
  const industry = INDUSTRIES.find((i) => i.id === id)!;
  const project = LIVE_PROJECTS.find((p) => p.id === industry.projectId);

  return (
    <section id="industries" className="section bg-cloud">
      <div className="wrap">
        <SectionHeader title="What do you run?" description="Pick your business and see what we would build for it." />
        <div role="group" aria-label="Kind of business" className="mt-8 flex flex-wrap gap-2">
          {INDUSTRIES.map((i) => (
            <button key={i.id} type="button" aria-pressed={i.id === id} onClick={() => setId(i.id)} className={`min-h-11 rounded-full px-4 font-medium transition-colors ${i.id === id ? "bg-midnight text-white" : "bg-white hover:bg-line"}`}>
              {i.label}
            </button>
          ))}
        </div>
        <div className="mt-6 rounded-2xl bg-white p-6 md:p-10" aria-live="polite">
          <div key={industry.id} className="pop grid gap-8 lg:grid-cols-2 lg:gap-16">
            <div>
              <h3 className="text-2xl md:text-3xl">{industry.headline}</h3>
              <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3">
                <QuoteLink service={industry.service} className="btn btn-volt">Get a quote for my business</QuoteLink>
                {project && <Link href={`/work/${project.id}`} className="link inline-block py-2">See {project.name}</Link>}
              </div>
            </div>
            <ul className="space-y-3">
              {industry.build.map((b) => (
                <li key={b} className="flex gap-3"><span className="dot text-volt" />{b}</li>
              ))}
            </ul>
          </div>
        </div>

        <div id="agri" className="mt-6 flex flex-col gap-4 rounded-2xl border border-line p-6 md:flex-row md:items-center md:justify-between md:px-10">
          <Logo product="agri" className="h-6 self-start md:h-7 md:self-auto" />
          <QuoteLink service="Agriculture" className="link inline-block py-2.5 text-field-deep">Talk to us about agri tech</QuoteLink>
        </div>
      </div>
    </section>
  );
};
