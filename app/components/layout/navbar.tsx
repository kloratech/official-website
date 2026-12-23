"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { NAV_LINKS } from "@/lib/constants";
import { Button } from "@/app/components/ui/button";
import { Logo } from "@/app/components/ui/logo";

/** `overDark` = the page starts with a midnight area, so the menu starts white. */
export const Navbar: React.FC<{ overDark?: boolean }> = ({ overDark = false }) => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const eye = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    ["main", ...NAV_LINKS.map((l) => l.href.replace("/#", "")), "contact"].forEach((id) => {
      const el = document.getElementById(id === "main" ? "hero" : id);
      if (el) eye.observe(el);
    });
    return () => { window.removeEventListener("scroll", onScroll); eye.disconnect(); };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); toggle.current?.focus(); } };
    const wide = window.matchMedia("(min-width: 1024px)");
    const close = () => setOpen(false);
    window.addEventListener("keydown", esc);
    wide.addEventListener("change", close);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", esc); wide.removeEventListener("change", close); };
  }, [open]);

  const dark = open || (overDark && !scrolled);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${dark ? `on-dark text-white ${open ? "bg-midnight" : ""}` : "border-b border-line bg-white text-midnight"}`}>
      <div className="wrap flex h-[72px] items-center justify-between gap-6">
        <Link href="/" onClick={() => setOpen(false)} aria-label="Kloratech, home" className="flex min-h-11 items-center">
          <Logo tone={dark ? "dark" : "light"} className="h-6 min-[360px]:h-7 sm:h-8 md:h-9" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-5 whitespace-nowrap lg:flex xl:gap-7">
          {NAV_LINKS.map((l) => {
            const on = active === l.href.replace("/#", "");
            return (
              <Link key={l.name} href={l.href} aria-current={on ? "true" : undefined} className="group relative py-2 text-[0.98rem] font-medium">
                {l.name}
                <span aria-hidden="true" className={`absolute -bottom-0.5 left-0 h-[7px] w-[7px] rounded-[1px] bg-current transition-transform duration-200 ${on ? "scale-100" : "scale-0 group-hover:scale-100"}`} />
              </Link>
            );
          })}
        </nav>

        <Button href="/#contact" tone={dark ? "light" : "midnight"} className="hidden min-h-11 whitespace-nowrap px-5 py-2 text-[0.98rem] lg:inline-flex">
          Get a free quote
        </Button>

        <button ref={toggle} type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu" className="-mr-2 flex h-11 items-center gap-3 px-2 font-semibold lg:hidden">
          {open ? "Close" : "Menu"}
          <span aria-hidden="true" className="grid grid-cols-3 gap-[3px]">
            {Array.from({ length: 9 }, (_, i) => (
              <span key={i} className={`h-[5px] w-[5px] rounded-[1px] bg-current transition-all duration-300 ${open && i % 2 ? "scale-0" : ""}`} />
            ))}
          </span>
        </button>
      </div>

      {open && (
        <nav id="menu" aria-label="Main" className="on-dark h-[calc(100dvh-72px)] overflow-y-auto bg-midnight pb-10 text-white lg:hidden">
          <ul className="wrap pt-6">
            {NAV_LINKS.map((l) => (
              <li key={l.name}>
                <Link href={l.href} onClick={() => setOpen(false)} className="block py-3 font-display text-4xl font-bold tracking-[-0.045em]">{l.name}</Link>
              </li>
            ))}
            <li className="pt-8">
              <Button href="/#contact" tone="light" className="w-full" onClick={() => setOpen(false)}>Get a free quote</Button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
};
