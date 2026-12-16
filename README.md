# Linux Atlas

Linux Atlas is a curated discovery hub for Linux distributions, release sites, beginner resources, and open-source communities. It is designed as a calm starting point for people choosing a Linux desktop and as a useful directory for experienced users.

## Stack

- React 19 with TypeScript
- Vite 8 and the React Compiler
- TanStack Router with file-based routing
- Tailwind CSS 4 and DaisyUI
- Lucide React icons

## Getting started

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. The production build can be created with:

```bash
npm run build
npx tsc -b
```

## Project structure

```text
src/
├── components/
│   ├── atoms/          # Small visual primitives
│   └── molecules/      # Composed reusable UI units
├── routes/
│   ├── __root.tsx      # Root TanStack Router route
│   └── index.tsx       # Home route
├── App.tsx             # Linux Atlas page composition and data
├── App.css             # Page and component styling
├── index.css           # Tailwind, DaisyUI, and global styles
├── main.tsx            # Router bootstrap
└── routeTree.gen.ts    # Generated route tree
```

The app follows an atomic component pattern. Atoms such as `DistroLogo` and `BrandMark` are used by molecules such as `DistroCard`, `SearchBar`, and `TopicFilters`. New page sections should compose existing components before introducing one-off markup.

## Routing

Routes live in `src/routes`. The TanStack Router Vite plugin generates the route tree during the Vite build. Add a new route file under `src/routes` and run the dev server or build to regenerate `src/routeTree.gen.ts`.

## Current experience

- Search across the featured distro index
- Filter by discovery topics
- Browse Ubuntu, Fedora, Arch Linux, Linux Mint, NixOS, and Pop!_OS
- Visit official distribution download pages
- Explore beginner guides and Linux communities
- Responsive navigation for mobile screens

## Content and links

Distribution download links point to official project sites. Community links currently include DistroWatch, Linux.org, Linux Journey, Reddit Linux, Kernel.org, and GNU.org.
