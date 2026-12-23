import React from "react";
import { TESTIMONIALS } from "@/lib/testimonials";
import { SectionHeader } from "@/app/components/ui/section-header";

export const TestimonialsTemplate: React.FC = () => {
  if (TESTIMONIALS.length === 0) return null;
  return (
    <section id="testimonials" className="bg-white pb-24 md:pb-36">
      <div className="wrap">
        <SectionHeader title="What clients say" />
        <div className="mt-14 grid gap-x-12 gap-y-14 md:grid-cols-2">
          {TESTIMONIALS.map((t) => (
            <figure key={t.name} className="border-l-8 border-volt pl-7">
              <blockquote className="font-display text-2xl font-semibold leading-snug tracking-[-0.03em]">{t.quote}</blockquote>
              <figcaption className="mt-5">
                <p className="font-semibold">{t.name}</p>
                <p className="text-muted">{t.role}, {t.company}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};
