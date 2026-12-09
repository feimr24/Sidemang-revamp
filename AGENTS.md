# Sidemang landing page

Use Node.js 22 and the pnpm version pinned in `package.json`. Run `pnpm dev` for local development, `pnpm typecheck` for TypeScript validation, and `pnpm build` for the deployable static export in `out/`.

- `src/app/layout.tsx` provides document metadata and loads global CSS.
- `src/app/page.tsx` composes the landing page at `/`.
- `src/components/` holds landing page sections and shared presentation components. Keep browser APIs and event handlers in Client Components.
- `src/lib/content.ts` holds service catalogue data, step content, contact information, and external destinations.
- `src/app/globals.css` defines Tailwind CSS v4 theme tokens, global styles, and animations. Use Tailwind utilities in components and put global element defaults inside `@layer base`.
- `src/assets/` contains the original design assets. `public/` contains assets served at fixed paths, including the favicon and robots file.

See [MIGRATION.md](MIGRATION.md) for the migration and deployment details.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
