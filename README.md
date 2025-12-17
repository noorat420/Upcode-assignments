# quick_buy (Frontend)

A simple Next.js(page router) frontend for a small e-commerce demo called Quick Buy. This repository contains the client-side app used for product listing, product detail, cart management, and basic pages.

## Features

- Product list and product detail pages
- Cart management using Redux Toolkit
- Static assets under `public/assets/images`

## Tech Stack

- Next.js
- React
- Redux Toolkit
- Bootstrap + Bootstrap Icons

## Prerequisites

- Node.js and npm installed

## Install

Install dependencies:

```bash
npm install
```

## Development

Start the development server:

```bash
npm run dev
```

The project uses the following scripts from `package.json`:

- `dev`: `next dev` — run development server
- `build`: `next build` — build for production
- `start`: `next start` — run production server

## Build & Run (Production)

```bash
npm run build
npm run start
```

## Project Structure (high level)

- `src/pages` — Next.js pages (home, about, contact, product list/detail, cart)
- `src/components` — Reusable UI components like `Navbar`, `Footer`, `BrandList`
- `src/store` — Redux slices and store setup (`ProductSlice.js`, `CartSlice.js`, etc.)
- `public/assets/images` — Static image assets (brands, hero images)

