# Repository inventory

The application imports all declared runtime dependencies: Next.js and React provide the framework; Framer Motion handles animation; Lucide supplies icons; `clsx` and `tailwind-merge` compose component classes. Tailwind/PostCSS, TypeScript, ESLint, and Playwright support building, checking, and testing. The unused internal Select component was removed after a repository-wide reference check.

The GitHub activity API currently has no in-repository consumer. It remains available because it is a public URL and external consumers cannot be ruled out from source inspection alone. Brand and legacy image assets likewise remain until their usage and rights are confirmed; absence of an import does not prove a public URL is unused.

Node 24 is the recommended development version and matches the CI and Vercel production configuration observed during the audit. The lockfile is maintained alongside `package.json`; run `npm ci` to check reproducibility and inspect a lockfile diff before committing it.
