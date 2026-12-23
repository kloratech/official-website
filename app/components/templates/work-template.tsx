import React from "react";
import Image from "next/image";
import Link from "next/link";
import { LIVE_PROJECTS } from "@/lib/constants";
import { InView } from "@/app/components/ui/in-view";
import { SectionHeader } from "@/app/components/ui/section-header";

export const WorkTemplate: React.FC = () => (
  <section id="work" className="section bg-cloud">
    <div className="wrap">
      <SectionHeader title="Work you can visit" description="These are live. Open any of them and look around." />
      <InView threshold={0.08} className="reveal mt-10 grid gap-x-6 gap-y-12 md:mt-14 md:grid-cols-3">
        {LIVE_PROJECTS.map((p, i) => (
          <article key={p.id} className="group relative" style={{ "--d": `${i * 120}ms` } as React.CSSProperties}>
            <div className="relative aspect-[19/10] overflow-hidden rounded-xl bg-white">
              <Image src={p.image} alt={`The ${p.name} home screen`} fill sizes="(min-width: 768px) 33vw, 100vw" className="origin-top-left scale-[1.02] object-cover object-left-top transition-transform duration-700 ease-out group-hover:scale-[1.06]" />
            </div>
            <h3 className="mt-5 text-2xl">
              <Link href={`/work/${p.id}`} className="after:absolute after:inset-0 after:content-['']">{p.name}</Link>
            </h3>
            <p className="mt-1 text-muted">{p.type}</p>
            <p className="relative z-10 mt-1 flex gap-7">
              <Link href={`/work/${p.id}`} className="link inline-block py-2 text-volt" aria-label={`What we did for ${p.name}`}>What we did</Link>
              <a href={p.url} target="_blank" rel="noopener noreferrer" className="link inline-block py-2" aria-label={`Visit ${p.name}, opens in a new tab`}>Visit the site</a>
            </p>
          </article>
        ))}
      </InView>
    </div>
  </section>
);
