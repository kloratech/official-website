import React from "react";
import Link from "next/link";
import { LIVE_PROJECTS, NAV_LINKS } from "@/lib/constants";
import { CONTACT_EMAIL, GITHUB_URL } from "@/lib/site";
import { Logo } from "@/app/components/ui/logo";

/** `divider` draws a line above it, for pages that already end in midnight. */
export const Footer: React.FC<{ divider?: boolean }> = ({ divider = false }) => (
  <footer className="on-dark bg-midnight text-white">
    <div className="wrap pb-10">
      <div className={`grid gap-12 pt-16 md:grid-cols-12 md:pt-20 ${divider ? "border-t border-white/15" : ""}`}>
        <div className="md:col-span-6">
          <Link href="/" aria-label="Kloratech, home" className="inline-block py-1">
            <Logo tone="dark" className="h-9 md:h-10" />
          </Link>
          <p className="mt-6 max-w-sm text-white/75">Websites, business software and automation for growing businesses.</p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="link mt-4 inline-block break-all py-2.5">{CONTACT_EMAIL}</a>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <h2 className="text-lg font-semibold tracking-tight">Explore</h2>
          <ul className="mt-3">
            {NAV_LINKS.map((l) => (
              <li key={l.name}><Link href={l.href} className="inline-block py-2.5 text-white/75 hover:text-white">{l.name}</Link></li>
            ))}
            <li><a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="inline-block py-2.5 text-white/75 hover:text-white">GitHub</a></li>
          </ul>
        </nav>
        <div className="md:col-span-3">
          <h2 className="text-lg font-semibold tracking-tight">Our work</h2>
          <ul className="mt-3">
            {LIVE_PROJECTS.map((p) => (
              <li key={p.id}><Link href={`/work/${p.id}`} className="inline-block py-2.5 text-white/75 hover:text-white">{p.name}</Link></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mt-16 flex flex-wrap items-center justify-between gap-4">
        <p className="text-base text-white/65">© {new Date().getFullYear()} Kloratech. All rights reserved.</p>
      </div>
    </div>
  </footer>
);
