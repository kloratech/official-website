import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { COMPANY, GITHUB_URL, SITE_URL } from "@/lib/site";

const geist = localFont({ src: "./fonts/geist.woff2", variable: "--font-geist", weight: "100 900", display: "swap" });
const sora = localFont({ src: "./fonts/sora.woff2", variable: "--font-sora", weight: "100 800", display: "swap" });
// Only the till demo uses these two, so the browser downloads them when a visitor picks the language.
const sinhala = localFont({ src: "./fonts/noto-sinhala.woff2", variable: "--font-si", weight: "100 900", display: "swap", preload: false });
const tamil = localFont({ src: "./fonts/noto-tamil.woff2", variable: "--font-ta", weight: "100 900", display: "swap", preload: false });

const title = "Kloratech | We build the software. You grow the business.";
const description =
  "We design and build websites, business software and automation for restaurants, salons, shops and growing businesses. Get a free quote today.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  keywords: [
    "Kloratech",
    "Kloratech POS",
    "Web Development",
    "Business Management Software",
    "Inventory Management",
    "Point of Sale",
    "Business Automation",
    "Custom Software Engineering",
  ],
  openGraph: { title, description, type: "website", url: "/", locale: "en_US", siteName: COMPANY },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { themeColor: "#0d1030" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geist.variable} ${sora.variable} ${sinhala.variable} ${tamil.variable}`}>
      <body>
        <a href="#main" className="btn btn-light fixed left-4 top-4 z-[100] -translate-y-24 focus:translate-y-0">
          Skip to the content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: COMPANY,
              url: SITE_URL,
              logo: `${SITE_URL}/brand/kloratech-icon.png`,
              sameAs: [GITHUB_URL],
              description: "Websites, business software and automation.",
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}
