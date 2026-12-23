"use client";

import Link from "next/link";
import { Button } from "@/app/components/ui/button";
import { Logo } from "@/app/components/ui/logo";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main id="main" className="on-dark flex min-h-screen items-center bg-midnight py-24 text-white">
      <div className="wrap">
        <Link href="/" aria-label="Kloratech, home" className="inline-block"><Logo tone="dark" className="h-10" /></Link>
        <h1 className="mt-12 text-4xl md:text-6xl">This page didn&apos;t load</h1>
        <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/80">Try again. If it still doesn&apos;t work, go back to the homepage and carry on from there.</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Button onClick={reset} tone="light">Try again</Button>
          <Button href="/" tone="line">Back to home</Button>
        </div>
      </div>
    </main>
  );
}
