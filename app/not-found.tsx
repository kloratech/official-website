import { Navbar } from "@/app/components/layout/navbar";
import { Footer } from "@/app/components/layout/footer";
import { Button } from "@/app/components/ui/button";
import { PixelScene } from "@/app/components/ui/pixel-scene";

export default function NotFound() {
  return (
    <>
      <Navbar overDark />
      <main id="main" className="on-dark bg-midnight pb-28 pt-32 text-white md:pb-36 md:pt-36">
        <div className="wrap">
          <PixelScene className="block w-full max-w-md" />
          <h1 className="mt-6 text-4xl md:text-6xl">We couldn&apos;t find that page.</h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/80">The link may have changed, or the page may no longer be here.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button href="/" tone="light">Back to home</Button>
            <Button href="/#contact" tone="line">Contact us</Button>
          </div>
        </div>
      </main>
      <Footer divider />
    </>
  );
}
