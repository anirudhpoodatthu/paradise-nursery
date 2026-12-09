# Paradise Nursery

Paradise Nursery is a responsive plant-shopping application built with React and Redux Toolkit. Browse a curated collection of indoor plants, add items to a cart, and manage quantities before checkout.

## Features

- Welcoming landing page with company information and plant-themed imagery.
- Eighteen houseplants organized into three categories.
- Product cards with descriptions, prices, images, and duplicate-safe Add to Cart controls.
- Client-side Home, Plants, and Cart navigation with React Router.
- Redux Toolkit cart state with add, remove, and quantity update actions.
- Live cart count, per-item subtotals, total item count, and order total.
- Responsive layout and accessible control labels.
- Checkout placeholder and Continue Shopping links.

## Technologies

- React 18
- Vite
- React Router
- Redux Toolkit and React Redux
- CSS

## Run locally

1. Install Node.js (18 or newer recommended).
2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the local URL printed by Vite (normally http://localhost:5173).

Create a production build with `npm run build`, or preview it with `npm run preview`.

## Notes

Product and hero images are loaded from Unsplash URLs, so image loading requires an internet connection. The cart is held in Redux memory and resets when the page is reloaded.
