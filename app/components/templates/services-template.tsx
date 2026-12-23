import React from "react";
import Link from "next/link";
import { LIVE_PROJECTS, OFFERINGS } from "@/lib/constants";
import { QuoteLink } from "@/app/components/ui/quote-link";
import { SectionHeader } from "@/app/components/ui/section-header";
import { ServiceArt } from "./service-art";

export const ServicesTemplate: React.FC = () => (
  <section id="services" className="section bg-white">
    <div className="wrap">
      <SectionHeader title="What we build" description="Pick one, or let us join them so your website, stock and reports agree with each other." />
      <div className="mt-10 grid gap-x-8 gap-y-14 md:mt-16 md:grid-cols-2 md:gap-y-20">
        {OFFERINGS.map((o) => {
          const project = LIVE_PROJECTS.find((p) => p.id === o.projectId);
          return (
            <article key={o.id}>
              <div className="rounded-2xl bg-cloud p-3 md:p-6">
                <ServiceArt id={o.id} />
              </div>
              <h3 className="mt-6 text-2xl md:text-[1.75rem]">{o.title}</h3>
              <p className="mt-3 max-w-lg text-muted">{o.pitch}</p>
              <ul className="mt-4 space-y-2">
                {o.points.map((point) => (
                  <li key={point} className="flex gap-3"><span className="dot text-volt" />{point}</li>
                ))}
              </ul>
              <p className="mt-4 flex flex-wrap gap-x-7">
                <QuoteLink service={o.service} className="link inline-block py-2 text-volt">Get a quote for this</QuoteLink>
                {project && <Link href={`/work/${project.id}`} className="link inline-block py-2">See {project.name}</Link>}
              </p>
            </article>
          );
        })}
      </div>
    </div>
  </section>
);
