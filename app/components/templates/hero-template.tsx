import React from "react";
import { Button } from "@/app/components/ui/button";
import { PixelScene } from "@/app/components/ui/pixel-scene";

export const HeroTemplate: React.FC = () => (
  <section id="hero" className="on-dark relative overflow-hidden bg-midnight text-white">
    <div className="wrap relative grid items-center gap-6 pb-16 pt-24 md:pt-32 lg:min-h-[max(100svh,38rem)] lg:grid-cols-12 lg:gap-10 lg:pt-28">
      <div className="min-w-0 lg:col-span-6">
        <h1 className="h-hero">
          <span className="rise block">We build the software.</span>{" "}
          <span className="rise block text-glow" style={{ "--d": "120ms" } as React.CSSProperties}>You grow the business.</span>
        </h1>
        <p className="rise mt-5 max-w-md text-lg leading-relaxed text-white/80" style={{ "--d": "240ms" } as React.CSSProperties}>
          Websites, business software and automation for shops, salons, restaurants and hotels.
        </p>
        <div className="rise mt-7 flex flex-col gap-3 sm:flex-row" style={{ "--d": "340ms" } as React.CSSProperties}>
          <Button href="/#contact" tone="volt">Get a free quote</Button>
          <Button href="/#work" tone="line">See our work</Button>
        </div>
      </div>
      <div className="min-w-0 lg:col-span-6">
        <PixelScene className="mx-auto block w-full max-w-2xl" />
      </div>
    </div>
  </section>
);
