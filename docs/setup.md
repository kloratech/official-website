# Kloratech official website

Marketing and portfolio website for Kloratech, built with Next.js App Router, React, TypeScript, and Tailwind CSS.

## Getting started

Use Node 24 (also recorded in `.nvmrc`), then install dependencies and start the development server:

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Copy `.env.example` to `.env.local` to configure optional integrations. Restart the development server after changing environment variables.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server. |
| `npm run lint` | Run ESLint. |
| `npm run build` | Create a production build and run TypeScript checks. |
| `npm start` | Serve a completed production build. |

## Project structure

- `app/page.tsx` assembles the homepage sections in `app/components/templates`.
- `app/work/[slug]/page.tsx` generates case studies from the projects in `lib/constants.ts`.
- `app/components/pixels` holds the animated parts: the hero field, the picture that rearranges itself, section edges and photo reveals. They stop when off screen and stay still for visitors who prefer less motion.
- `lib/pos-demo.ts` holds the products and words for the till demo. The Sinhala and Tamil words come from the Kloratech POS app.
- `app/fonts` holds the fonts, so the build does not need Google Fonts.
- `lib/constants.ts` holds navigation, services, industries, FAQs, and portfolio content. Add verified client quotes in `lib/testimonials.ts`; the section is hidden while the list is empty.
- `app/api/contact` handles quote requests; `app/api/github-activity` provides GitHub activity with fallback data.
- `app/layout.tsx`, `app/robots.ts`, `app/sitemap.ts`, and `app/opengraph-image.png` define site metadata and search/social assets.
- `public/brand` contains the logo pack and its usage guidance; `public/work` contains portfolio screenshots.

## Configuration

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL for metadata, sitemap, and robots. Defaults to `https://www.itwadura.com` until the new domain is live; set it to `https://www.kloratech.com` then. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp number in international format. WhatsApp links are hidden if unset. |
| `RESEND_API_KEY` | Resend API key for enquiry email delivery. |
| `CONTACT_TO_EMAIL` | Recipient for enquiry emails. |
| `CONTACT_FROM_EMAIL` | Optional sender; defaults to Resend's onboarding sender. |
| `GITHUB_TOKEN` | Optional token for the GitHub activity endpoint. |

The contact endpoint logs enquiries and reports success when either `RESEND_API_KEY` or `CONTACT_TO_EMAIL` is missing; it does not send an email in that case. Configure both for email delivery. The GitHub activity endpoint returns fallback entries if the API request fails or yields no matching activity.
