# Contributor guidance

## Scope

This repository contains the Linux Atlas React/Vite website. Keep changes focused on the discovery experience and preserve the existing visual language unless a task explicitly asks for a redesign.

## Development

Install dependencies and start the local server with:

```bash
npm install
npm run dev
```

Run both checks before handing off changes:

```bash
npx tsc -b
npm run build
```

## Component conventions

Use the atomic pattern under `src/components`:

- Put small reusable primitives in `atoms`.
- Put components composed from atoms in `molecules`.
- Extract page-level sections into `organisms` when they are reused or become difficult to scan.
- Keep route-specific composition in `src/routes` or a page/template component.

Prefer existing components such as `DistroLogo`, `DistroCard`, `SearchBar`, and `TopicFilters` over duplicating markup. Keep external links explicit and use `target="_blank"` with `rel="noreferrer"`.

## Routing conventions

Add routes as files under `src/routes` using TanStack Router’s `createFileRoute`. Do not manually recreate the router in `App.tsx`; the Vite router plugin owns route-tree generation.

## Content conventions

Distribution download actions should point to official project websites. Directory and community links should be checked for accuracy when they are changed. Keep metadata concise and avoid presenting popularity or release claims without a source.

## Styling conventions

Use Tailwind/DaisyUI utilities where they improve reuse, and keep the established CSS tokens in `src/App.css` for the editorial layout. Maintain readable text sizes, keyboard-accessible controls, visible focus states, and responsive behavior.
