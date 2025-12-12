# E-commerce Catalog (Next.js)

A simple e-commerce project build by using dummy api for the product and using context and localstorage for storing data for adding and removing items form cart.

## Features
- Product listing with search and category filters using dummy data json.
- Product detail pages with image gallery, reviews, and add-to-cart.
- Cart page with quantity increasing and decreasing and order summary.
- Reusable UI pieces: header with cart badge, filters, spinner, toast notifications.
- Modern stack: Next.js App Router, React 19, Tailwind CSS v4, lucide-react icons.

## Getting Started
### Prerequisites
- Node.js 18+ (recommended)
- npm (comes with Node)

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
# app runs at http://localhost:3000
```

### Production Build
```bash
npm run build
npm start
```

### Lint
```bash
npm run lint
```

## Project Structure
- `src/app` — App Router pages (`/`, `/product`, `/product/[id]`, `/cart`, `/user`).
- `src/components/reuseable` — shared UI (Header, Filter, Spinner, Toast).
- `src/context/CartContext.jsx` — cart state with localStorage persistence.
- `src/services/products.js` — DummyJSON fetch helpers.
- `src/utils/cart.js` — utility helpers for cart storage logic.

## Notes
- Data is fetched from https://dummyjson.com; no API key needed.
- Cart contents persist per browser via `localStorage` under the `shopping-cart` key.
