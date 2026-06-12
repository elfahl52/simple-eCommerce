# First React Project

A React shopping demo built with Vite, Bootstrap, React Router, and fake store data.

This project is a client-side e-commerce experience that lets users browse products, filter by category, view product details, manage a shopping cart, and keep a wishlist.

## Features

- Browse products fetched from the Fake Store API
- Filter products by category
- View detailed product pages with ratings, description, and quantity controls
- Add products to a persistent shopping cart saved in localStorage
- Manage a wishlist with add/remove support
- Toast notifications for add/remove actions and error handling
- Responsive layout using Bootstrap
- Client-side routing with React Router DOM

## Technologies used

- React 19
- Vite
- React Router DOM
- Bootstrap 5
- react-toastify
- react-icons
- ESLint

## Installation

1. Clone or download the repository.
2. Install dependencies:

```bash
npm install
```

## Usage

Start the development server:

```bash
npm run dev
```

Open the app in your browser at the URL shown in the terminal.

## Live demo

Once the dev server is running, open the local preview URL in your browser, typically:

```text
 https://simple-e-commerce-e4m5.vercel.app/```

If the terminal shows a different port, use that port instead.

Build the project for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Folder structure

```text
first-react-progect/
├── index.html
├── package.json
├── README.md
├── vite.config.js
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   ├── index.css
│   ├── Nav.jsx
│   ├── ProductsPage.jsx
│   ├── ProductDetailsPage.jsx
│   ├── CartPage.jsx
│   ├── WishlistPage.jsx
│   ├── ProductCard.jsx
│   ├── CartContext.jsx
│   ├── WishlistContext.jsx
│   ├── ToastContext.jsx
│   ├── Spinner.jsx
│   ├── About.jsx
│   ├── assets/
│   └── services/
│       └── api.js
└── public/
```

## Notes

- Cart and wishlist state are persisted to localStorage.
- Product data is loaded from the Fake Store API.
- The app uses `/products`, `/product/:id`, `/cart`, and `/wishlist` routes.

## Future improvements

- Add authentication and user profiles
- Implement checkout flow with payment integration
- Add search functionality across products
- Improve offline support and loading/error states
- Refactor API helpers for consistent data fetching
- Add unit and integration tests
- Add an About page and navigation for additional app sections
