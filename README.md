# AnimeWorld — Frontend

AnimeWorld is an anime community and e-commerce web application. Users can explore anime rankings and search the catalog, read news and reviews, and browse a merchandise store with a cart, a wishlist and PayPal checkout.

This repository holds the **frontend** only. The REST API (authentication, products, clients and orders) lives in a separate backend repository.

## Features

- **Home**: hero carousel, animated highlights and seasonal sections.
- **Anime**: top-anime ranking and catalog search powered by the [Tenrai API](https://api.tenrai.org), plus a genre carousel with images served from Cloudinary.
- **News**: news feed, reviews and a newsletter subscription section.
- **Store**: product listing fetched from the backend, gift cards and promotional banners.
- **Cart and wishlist**: cart kept in the browser; the wishlist is available to signed-in users.
- **Orders and checkout**: protected order page with PayPal payments.
- **Authentication**: registration and login with JWT tokens, token-expiry checks and protected routes that redirect to login.
- **Performance**: route-level code splitting with `React.lazy` and `Suspense`.

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | [React 19](https://react.dev) and [TypeScript](https://www.typescriptlang.org) |
| Build tool | [Vite 7](https://vite.dev) with `@vitejs/plugin-react-swc` |
| Routing | [React Router 7](https://reactrouter.com) (`createBrowserRouter`, lazy routes) |
| Styling | [Bootstrap 5](https://getbootstrap.com) and custom CSS |
| Icons | [React Icons](https://react-icons.github.io/react-icons/) |
| HTTP | [Axios](https://axios-http.com) and the Fetch API |
| State | React Context for authentication; `localStorage` for the session and cart |
| Payments | [PayPal React SDK](https://github.com/paypal/react-paypal-js) |
| External data | [Tenrai API](https://api.tenrai.org) for anime data; [Cloudinary](https://cloudinary.com) for images |
| Code quality | ESLint 9 (`typescript-eslint`, React Hooks rules) and Prettier |
| Deployment | [Vercel](https://vercel.com), with SPA rewrites in `vercel.json` |

## Project structure

```
src/
├── components/   # Shared layout: Header, Footer
├── helpers/      # API base URL and auth helpers
├── pages/        # One folder per route: home, anime, news, store,
│                 # auth, signin, cart, wishlist, orders, protected
├── services/     # Calls to the backend: auth, products, orders
├── types/        # Type declarations
├── Router.tsx    # Routes, root layout and private-route guard
└── main.tsx      # Entry point
```

## Getting started

### Prerequisites

- Node.js 20 or later
- [pnpm](https://pnpm.io)

### Install and run

```bash
pnpm install
pnpm dev
```

The development server starts at `http://localhost:5173`.

### Backend

The base URL of the backend API is set in `src/helpers/api.ts`. It points to the deployed backend by default. To work against a local backend, change `API_URL` to your local address (for example `http://127.0.0.1:8000/api`).

## Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the Vite development server |
| `pnpm build` | Type-check with `tsc -b` and build for production |
| `pnpm preview` | Serve the production build locally |
| `pnpm lint` | Run ESLint |
