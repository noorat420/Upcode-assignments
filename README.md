# MallMitra — Admin App (Next.js)

This repository contains the MallMitra admin frontend built with Next.js and React. It provides the admin UI for managing products, categories, and authentication.

## Quick Start

Prerequisites:
- Node.js 18+ (or recommended LTS)
- npm or Yarn

Install dependencies:

```bash
npm install
# or
# yarn install
```

Run dev server:

```bash
npm run dev
# or
# yarn dev
```

Open http://localhost:3000 in your browser.

Build for production:

```bash
npm run build
npm run start
```

## Available Scripts
- `dev` — Starts Next.js in development mode
- `build` — Builds the app for production
- `start` — Starts the production server
- `lint` — (if configured) Runs linting

(Check `package.json` for exact scripts.)

## Project Structure (high level)

- `src/app/` — Next.js app routes and pages
  - `layout.js`, `page.js` — root layout and home page
  - `components/` — UI components (`Loginform.jsx`, `Productcard.jsx`, `Categorycard.jsx`, etc.)
  - `dashboard/` — admin dashboard pages (products, categories)
- `src/store/` — Redux slices and store provider (`Productslice.js`, `Categoryslice.js`, `Loginslice.js`, `Store.js`, `StoreProvider.js`)
- `public/` — static assets and images

## Notes
- This project uses client components and server components according to Next.js app router conventions.
- Update environment variables (if any) in `.env.local` (not included).
- If using Redux Toolkit, confirm provider setup in `src/app/layout.js` or `StoreProvider.js`.

## Contributing
- Create feature branches, run the dev server locally and open a PR with a clear description.

## Contact
For questions, message the project owner or maintainer.


login credentials:
{
  "email": "john@mail.com",
  "password": "changeme"
}