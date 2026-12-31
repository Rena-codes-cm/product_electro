# Easy Gadgets

A fully static, frontend-only e-commerce storefront for **Easy Gadgets**, built with React, TypeScript, Vite, and Tailwind CSS. It ships with 16 curated sample gadgets across Audio, Wearables, Charging, Smart Home, and Accessories, local SVG product illustrations, `localStorage` persistence for cart/wishlist/theme, and WhatsApp order checkout—no server, database, or API keys required.

## Tech Stack

- **React 19 + TypeScript + Vite**
- **Tailwind CSS v4** (via npm and `@tailwindcss/vite`, no CDN)
- **React Router DOM (`HashRouter`)** for reliable refreshes on GitHub Pages
- **Lucide React** icons & **Framer Motion** subtle animations
- **Playfair Display** (headings) & **Inter** (body)

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Build for production (outputs to `dist/`):
   ```bash
   npm run build
   ```
4. Preview the production build locally:
   ```bash
   npm run preview
   ```

## Editing Store Details & WhatsApp Number

All store contact information and your WhatsApp ordering number live in one file:

**`src/config/store.ts`**

```ts
export const STORE_CONFIG = {
  name: 'Easy Gadgets',
  whatsappNumber: '919876543210', // International format, digits only
  whatsappDisplay: '+91 98765 43210',
  email: 'hello@easygadgets.in',
  // ...
};
```

Update `whatsappNumber` with your country code and number (no `+`, spaces, or dashes). The checkout page automatically generates a pre-filled `https://wa.me/...` order summary link using this value.

## Editing Products

Products are stored in **`src/data/products.ts`**. Each item includes:

- `id` — unique URL slug used for `/#/product/:id`
- `name` — product title
- `category` — `'Audio' | 'Wearables' | 'Charging' | 'Smart Home' | 'Accessories'`
- `price` — numeric price in Indian Rupees (`₹`)
- `illustration` — key matching one of the local SVG drawings in `src/components/ProductIllustration.tsx`
- `bestSeller` / `newArrival` — optional flags for Home page sections and sorting
- `specifications` and `inTheBox` — displayed on the product details page

To add a new custom SVG illustration, add its key to `IllustrationKey` in `src/types.ts` and render it inside `renderArtwork()` in `src/components/ProductIllustration.tsx`.

## Deploying to GitHub Pages

This repository includes `.github/workflows/deploy.yml`, configured for automatic deployment on every push to `main` (and manual runs via **Actions → Deploy to GitHub Pages → Run workflow**).

1. Push your project to a GitHub repository on the `main` branch.
2. In your repository on GitHub, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Wait for the workflow to complete—your site will be published at `https://<your-username>.github.io/<repo-name>/`.

Because `vite.config.ts` uses `base: './'` and routing uses `HashRouter`, asset paths and direct route refreshes work cleanly under any GitHub Pages subpath.
