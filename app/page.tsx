import React from "react";
import type { Metadata } from "next";
import { Navbar } from "./components/layout/navbar";
import { Footer } from "./components/layout/footer";
import { WhatsAppButton } from "./components/layout/whatsapp-button";
import { HeroTemplate } from "./components/templates/hero-template";
import { ServicesTemplate } from "./components/templates/services-template";
import { PosTemplate } from "./components/templates/pos-template";
import { WorkTemplate } from "./components/templates/work-template";
import { TestimonialsTemplate } from "./components/templates/testimonials-template";
import { IndustriesTemplate } from "./components/templates/industries-template";
import { ProcessTemplate } from "./components/templates/process-template";
import { FaqTemplate } from "./components/templates/faq-template";
import { ContactTemplate } from "./components/templates/contact-template";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <Navbar overDark />
      <main id="main">
        <HeroTemplate />
        <ServicesTemplate />
        <PosTemplate />
        <WorkTemplate />
        <TestimonialsTemplate />
        <IndustriesTemplate />
        <ProcessTemplate />
        <FaqTemplate />
        <ContactTemplate />
      </main>
      <Footer divider />
      <WhatsAppButton />
    </>
  );
}
