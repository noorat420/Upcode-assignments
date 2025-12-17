Mall Mitra — Next.js + Redux frontend

A small e-commerce frontend built with Next.js (app router), TypeScript and Redux Toolkit. This repository contains UI components, pages, and a simple Redux store used for product listing and cart management.

Getting started

Prerequisites:
- Node.js (16+)
- A package manager: `pnpm`, `npm`, or `yarn`

Install:

```bash
pnpm install
```

Run development server:

```bash
pnpm dev
```

Build:

```bash
pnpm build
pnpm start
```

Available scripts (from `package.json`):
- `dev` — run Next.js in development mode
- `build` — create a production build
- `start` — run the production server
- `lint` — run linters (if configured)

Project structure (key files)
- `src/app/layout.tsx`, `src/app/page.tsx` — Root app layout and homepage
- `src/app/(components)/` — Shared components (`Navbar`, `Footer`, `Productcard`)
- `src/app/store/` — Redux slices and store configuration
- `src/app/products/` — Product listing and product details pages
- `src/services/` — API service wrappers

Notes
- This project uses the Next.js app router and TypeScript. Adjust environment variables or API endpoints inside `src/services/service-base.ts` as needed.
- For quick debugging, open the browser at `http://localhost:3000` after starting the dev server.

Contributing
- Open an issue or submit a PR with a clear description and tests if applicable.

License
- See repository LICENSE (if present) or assume MIT for personal projects.

