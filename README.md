MallMitra - React + Redux
=========================

Short description
-----------------
This is the MallMitra frontend — a React + Redux shopping UI built during the Upcode assignment. It contains product listing, product details, cart, authentication, and contact pages.

Prerequisites
-------------
- Node.js (>= 14)
- npm or yarn

Getting started
---------------
1. Install dependencies:

```bash
npm install
# or
yarn install
```

2. Run the development server:

```bash
npm start
# or
yarn start
```

3. Build for production:

```bash
npm run build
# or
yarn build
```

Project structure (key files)
-----------------------------
- `public/` — static HTML and manifest
- `src/` — React source
  - `App.js`, `index.js`
  - `app/store/Store.js` — Redux store setup
  - `components/` — feature components and slices (e.g., `Cart/CartSlice.js`, `ProductDetail/ProductDetailSlice.js`)
  - `styles/` — CSS modules used by components
