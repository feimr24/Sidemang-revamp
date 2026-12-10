# Sidemang migration report

The Sidemang landing page now runs on Next.js App Router and TypeScript. The source ZIP remains in Downloads, and commit `cf6d4a5` in this repository contains the original Figma Make export.

## Original project

The export used Vite 8.1.7, React 19.2.4, TypeScript 5.9.3, Tailwind CSS 4.2.2, and Lucide React 1.89.0. The only application route was `/`. Navigation used section anchors for the service catalogue, submission guide, apps, benefits, and FAQ. Registration, login, service details, app stores, and support link to external services.

The catalogue searches two locally defined lists of 16 kelurahan and 2 kecamatan services. The page also contains a responsive menu, a five-step guide with timed advance, a three-question FAQ, and intersection-based scroll reveals. CSS handles the hero entrance, progress animation, transitions, and reduced-motion behavior. The original Vite build and TypeScript check passed with the archive's frozen lockfile.

The audit included the source tree, asset imports, scripts, `AGENTS.md`, `CLAUDE.md`, `package.json`, the lockfile, toolchain and TypeScript configuration, and the Figma Make integration. The Figma plugins configured document metadata and supported the design preview, hot reload, dependency changes, public files, and linked-package source maps. The Figma CLI scripts published Vite's `dist/` output. The built page had no analytics, injected scripts, API requests, environment files, or credentials. `FIGMA_PUBLIC_URL`, `FIGMA_DEV_SERVER_HOST`, and `PORT` were used by the Vite tooling.

## Changes and architecture

- `src/app/page.tsx` composes the original landing page at `/`. `src/app/layout.tsx` replaces the Vite HTML shell and carries over its title, description, language, Open Graph tags, favicon, and crawler directives.
- The hero, platform cards, benefits, call to action, and footer are server-rendered. The navbar, catalogue, steps, FAQ, scroll reveals, and copyright year use Client Components. Browser APIs stay in effects and interaction handlers. The footer uses the build year in its initial HTML and resolves the visitor's local year after hydration.
- `src/app/globals.css` carries over the original stylesheet, including the Tailwind theme. The layout loads the same Google Fonts stylesheet directly because Turbopack dropped the external CSS import from its production output. Images retain their original files, markup, dimensions, and loading behavior. The imports use the URL from Next.js's static image metadata.
- The `@/*` alias still resolves to `src/*`. Next.js generates route and framework types. `src/lib/content.ts` still holds the service lists, navigation, contact information, step content, and destinations.
- Added `next` 16.5.1, `@tailwindcss/postcss` 4.2.2, and `postcss` 8.5.23. Removed `vite`, `@vitejs/plugin-react`, `@tailwindcss/vite`, their entry files, and the Figma Make tooling after the first successful Next.js build. React, React DOM, Tailwind CSS, Lucide, TypeScript, Oxfmt, and pnpm retain their original locked versions.
- Next.js builds to `out/` for static hosting. There are no application environment variables to configure. The original crawler restrictions are included in `public/robots.txt` and the page metadata.

## Local development

Use Node.js 22.12 or newer and pnpm 10.34.3.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open `http://localhost:3000`. Run `pnpm typecheck` for TypeScript validation and `pnpm build` to generate the production export. To preview the exported files locally, run:

```sh
python3 -m http.server 8080 --bind 127.0.0.1 --directory out
```

## Deployment and limitations

Run `pnpm install --frozen-lockfile` and `pnpm build` in CI, then publish the contents of `out/` at the root of a static host. Serve `index.html` for `/`, map extensionless paths to their generated HTML files, and use `404.html` as the custom 404 page.

## Account form designs

The account pages render static form markup using the scoped styles in `src/components/account.css`. Registration previews link from `/daftar` through `/daftar/verifikasi-otp` and `/daftar/lengkapi-data` to `/daftar/berhasil`. Preview links carry no form data. When integrating into the existing SIDEMANG application, replace the registration preview links with its current submit handlers, bind verified contact details and OTP timing to application state, and show the success page after the backend confirms account creation.

The Next.js preview uses `AccountPassword` to toggle password visibility. The standalone HTML package keeps native password fields and includes the eye buttons as disabled markup for integration with the existing application's visibility handler. Showing or hiding input text does not change how the backend stores the password.

## SIDEMANG content APIs

Set `SIDEMANG_FAQ_API_TOKEN` in the build environment. For local development, set it in `.env.local`. The FAQ request runs on the server and only sanitized, public FAQ content is included in the export.

The Kelurahan and Kecamatan classification endpoints are public. Their records supply the catalogue, service counts, and detail routes. The classification responses do not include document requirements, so the detail pages use the existing per-service checklist. New services without a verified local checklist show the SIDEMANG support link.

Production is a static export. Rebuild and republish to refresh API content. If an endpoint is unavailable, its local content serves as a fallback.
