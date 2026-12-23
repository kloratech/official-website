import React from "react";
import { HOW_STEPS } from "@/lib/constants";
import { InView } from "@/app/components/ui/in-view";
import { SectionHeader } from "@/app/components/ui/section-header";

export const ProcessTemplate: React.FC = () => (
  <section id="process" className="section on-dark bg-midnight text-white">
    <div className="wrap">
      <SectionHeader title="From first chat to launch" description="This is what happens when you work with us." soft="text-white/75" />
      <InView threshold={0.25} className="relative mt-12 md:mt-16">
        <span aria-hidden="true" className="track absolute left-[5px] top-2 h-[calc(100%-3rem)] w-0.5 bg-glow/50 md:left-0 md:top-[5px] md:h-0.5 md:w-full" />
        <ol className="relative grid gap-10 md:grid-cols-4 md:gap-8">
          {HOW_STEPS.map((s, i) => (
            <li key={s.title} className="relative pl-9 md:pl-0 md:pt-9">
              <span aria-hidden="true" className={`absolute left-0 top-2 h-3 w-3 rounded-[2px] md:top-0 ${i === HOW_STEPS.length - 1 ? "bg-signal" : "bg-glow"}`} />
              <h3 className="text-xl">{s.title}</h3>
              <p className="mt-2 text-white/75">{s.text}</p>
            </li>
          ))}
        </ol>
      </InView>
    </div>
  </section>
);
