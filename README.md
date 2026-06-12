# ShopReact

A fully client-side e-commerce demo built with React 19 and Vite. Browse products from the Fake Store API, manage a cart and wishlist, and enjoy a smooth shopping experience — all without a backend.

---

## Features

- **Product browsing** — fetch and display products from the Fake Store API
- **Category filtering** — narrow results by product category
- **Product detail pages** — view descriptions, ratings, and control quantity before adding to cart
- **Shopping cart** — add, remove, and adjust items; state persists across sessions via localStorage
- **Wishlist** — save and manage favourite products with add/remove support
- **Toast notifications** — instant feedback for cart/wishlist actions and API errors
- **Responsive UI** — mobile-friendly layout powered by Bootstrap 5
- **Client-side routing** — fast, seamless navigation with React Router DOM

---

## Tech Stack

| Layer | Library / Tool |
|---|---|
| UI framework | ![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB) |
| Build tool | ![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white) |
| Routing | ![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white) |
| Styling | ![Bootstrap](https://img.shields.io/badge/Bootstrap_5-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white) |
| Notifications | ![react-toastify](https://img.shields.io/badge/react--toastify-FFBE76?style=for-the-badge&logo=react&logoColor=black) |
| Icons | ![react-icons](https://img.shields.io/badge/react--icons-E91E63?style=for-the-badge&logo=react&logoColor=white) |
| Linting | ![ESLint](https://img.shields.io/badge/ESLint-4B32C3?style=for-the-badge&logo=eslint&logoColor=white) |

---

## Getting Started

### Prerequisites

![Node.js](https://img.shields.io/badge/Node.js_18+-339933?style=flat-square&logo=node.js&logoColor=white)
![npm](https://img.shields.io/badge/npm_9+-CB3837?style=flat-square&logo=npm&logoColor=white)

### Installation

```bash
git clone <repo-url>
cd first-react-progect
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser. The terminal will show the exact port if it differs.

### Production build

```bash
npm run build      # compile and bundle
npm run preview    # preview the production build locally
```

---

## Project Structure

```text
first-react-progect/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx               # app entry point
│   ├── App.jsx                # routes and layout
│   ├── index.css
│   ├── Nav.jsx                # top navigation bar
│   ├── About.jsx
│   ├── Spinner.jsx            # loading indicator
│   ├── ProductsPage.jsx       # /products — browse & filter
│   ├── ProductDetailsPage.jsx # /product/:id — detail view
│   ├── CartPage.jsx           # /cart
│   ├── WishlistPage.jsx       # /wishlist
│   ├── ProductCard.jsx        # reusable product card
│   ├── CartContext.jsx        # cart state & localStorage sync
│   ├── WishlistContext.jsx    # wishlist state & localStorage sync
│   ├── ToastContext.jsx       # global toast helpers
│   ├── assets/
│   └── services/
│       └── api.js             # Fake Store API helpers
└── public/
```

---

## Routes

| Path | Page |
|---|---|
| `/products` | Product listing with category filter |
| `/product/:id` | Product detail with quantity selector |
| `/cart` | Shopping cart |
| `/wishlist` | Saved wishlist items |

---

## Notes

- Cart and wishlist are saved to `localStorage` and restored on page load.
- All product data is fetched live from the [Fake Store API](https://fakestoreapi.com/).
- No backend or authentication is required to run the app.

---

## Roadmap

- [ ] Search bar with live filtering
- [ ] User authentication and profiles
- [ ] Checkout flow with payment integration
- [ ] Improved error boundaries and offline support
- [ ] Refactor API helpers with consistent error handling
- [ ] Unit and integration tests (Vitest + React Testing Library)
- [ ] About page and expanded navigation
