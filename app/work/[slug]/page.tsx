import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LIVE_PROJECTS } from "@/lib/constants";
import { COMPANY } from "@/lib/site";
import { Navbar } from "@/app/components/layout/navbar";
import { Footer } from "@/app/components/layout/footer";
import { Button } from "@/app/components/ui/button";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return LIVE_PROJECTS.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = LIVE_PROJECTS.find((x) => x.id === slug);
  if (!p) return {};
  const title = `${p.name} | Our work | ${COMPANY}`;
  const url = `/work/${p.id}`;
  return {
    title,
    description: p.summary,
    alternates: { canonical: url },
    openGraph: { title, description: p.summary, url, type: "website", siteName: COMPANY, images: [p.image] },
  };
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const idx = LIVE_PROJECTS.findIndex((x) => x.id === slug);
  if (idx === -1) notFound();
  const p = LIVE_PROJECTS[idx];
  const next = LIVE_PROJECTS[(idx + 1) % LIVE_PROJECTS.length];
  // Leave out a highlight when a line of the delivered list already says the same thing.
  const words = (t: string) => t.toLowerCase().split(/\W+/);
  const delivered = [...p.delivered, ...p.highlights.filter((h) => !p.delivered.some((d) => words(h).every((w) => words(d).includes(w))))];
  const story = [
    { label: "The challenge", text: p.challenge },
    { label: "Our solution", text: p.solution },
    { label: "The result", text: p.result },
  ].filter((s) => s.text);

  return (
    <>
      <Navbar overDark />
      <main id="main">
        <header className="on-dark bg-midnight pt-32 text-white md:pt-40">
          <div className="wrap">
            <Link href="/#work" className="link">All work</Link>
            <h1 className="h-hero rise mt-8 max-w-5xl">{p.name}</h1>
            <div className="mt-8 grid gap-8 md:grid-cols-12 md:items-end">
              <p className="max-w-2xl text-lg leading-relaxed text-white/85 md:col-span-8 md:text-xl">{p.summary}</p>
              <div className="md:col-span-4 md:text-right"><Button href={p.url} external tone="light">Visit the live site</Button></div>
            </div>
          </div>
          <div className="relative mt-14 md:mt-20">
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-white" />
            <div className="wrap relative">
              <div className="relative aspect-[19/9] overflow-hidden rounded-xl bg-midnight-2 outline outline-1 outline-white/15">
                <Image src={p.image} alt={`The ${p.name} home screen`} fill sizes="(min-width: 1344px) 1264px, 100vw" className="origin-top-left scale-[1.02] object-cover object-top" priority />
              </div>
            </div>
          </div>
        </header>

        <section className="wrap grid gap-14 pb-24 pt-20 md:grid-cols-12 md:pb-32 md:pt-28">
          <div className="md:col-span-8">
            <h2 className="text-4xl md:text-5xl">What we did</h2>
            <ul className="mt-8 border-t-2 border-midnight/15">
              {delivered.map((d) => (
                <li key={d} className="flex gap-5 border-b-2 border-midnight/15 py-4 text-xl"><span className="dot text-volt" />{d}</li>
              ))}
            </ul>
            {story.map((s) => (
              <div key={s.label} className="mt-12">
                <h3 className="text-2xl">{s.label}</h3>
                <p className="mt-3 max-w-xl text-lg leading-relaxed text-muted">{s.text}</p>
              </div>
            ))}
          </div>
          <aside className="md:col-span-4 md:pl-6">
            <h2 className="text-2xl">Want something similar?</h2>
            <p className="mt-3 text-lg text-muted">Tell us about your business and we&apos;ll send you a plan and a quote.</p>
            <Button href="/#contact" tone="volt" className="mt-6">Get a free quote</Button>
            <dl className="mt-12">
              <dt className="font-semibold">Type of project</dt>
              <dd className="text-muted">{p.type}</dd>
              <dt className="mt-4 font-semibold">Web address</dt>
              <dd><a href={p.url} target="_blank" rel="noopener noreferrer" className="link break-all text-volt">{p.domain}</a></dd>
            </dl>
          </aside>
        </section>
        <Link href={`/work/${next.id}`} className="on-dark group block bg-midnight py-16 text-white md:py-24">
          <span className="wrap block">
            <span className="block text-lg">Next project</span>
            <span className="h-section mt-3 block font-display font-semibold leading-tight tracking-[-0.035em]">
              <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0_4px] bg-[position:0_100%] bg-no-repeat pb-2 transition-[background-size] duration-500 group-hover:bg-[length:100%_4px]">{next.name}</span>
            </span>
          </span>
        </Link>
      </main>
      <Footer divider />
    </>
  );
}
