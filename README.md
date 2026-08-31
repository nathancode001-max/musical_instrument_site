# SoundStock

SoundStock is a responsive e-commerce storefront for musical instruments and audio gear. The app presents a premium shopping experience with a modern landing page, category-driven product catalog, wishlist and cart management, and product detail pages.

This project is built with React and Vite and uses browser localStorage to persist user session, cart, and wishlist data for a simple front-end shopping flow.

## Overview

SoundStock allows users to:

- Browse featured products and best sellers on the home page
- Explore instruments by category and subcategory
- Filter products and sort by price
- View detailed product information and pricing
- Add products to a wishlist
- Add products to a cart with quantity support
- Sign in or sign up through a modal-based auth flow
- Navigate through a responsive storefront layout

## Tech Stack

- React 19
- Vite
- React Router DOM
- Bootstrap
- React Icons
- CSS Modules

## Project Features

### Home and storefront experience
- Hero section with rotating headline text
- Best sellers display
- Brand showcase section
- Promotional banner block
- Featured product grid
- Responsive navigation with category mega-menu

### Shopping functionality
- Product listing from a local product dataset
- Category and subcategory filtering
- Sorting by price
- Pagination
- Product detail pages with item-specific information
- Cart quantity updates and total tracking
- Wishlist count and favorites management

### User account flow
- Sign in and sign up modal
- Persistent user session using localStorage
- Logout support
- Account access prompts when gated actions are attempted

### State management
- Cart state managed through a context provider
- Wishlist state managed through a context provider
- Auth state managed through a context provider
- Data persisted in browser localStorage

## Project Structure

```text
src/
├── App.jsx
├── main.jsx
├── index.css
├── assets/
├── component/
│   ├── Navbar.jsx
│   ├── BestSellers/
│   ├── Brands/
│   ├── FeaturedProducts/
│   ├── Footer/
│   ├── LoginModal/
│   ├── ProductListing/
│   ├── PromotionalBanner/
│   ├── RelatedProducts/
│   └── SubscriptionSection/
├── context/
│   ├── AuthContext.jsx
│   ├── CartContext.jsx
│   └── WishlistContext.jsx
├── data/
│   └── product.json
├── pages/
│   ├── About/
│   ├── Cart/
│   ├── Home/
│   ├── Login/
│   ├── ProductDetails/
│   ├── Shop/
│   └── Wishlist/
└── ...
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
npm install
```

### Run the app locally

```bash
npm run dev
```

Then open the local Vite URL shown in the terminal, usually:

```text
http://localhost:5173
```

### Production build

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

## Scripts

```bash
npm run dev      # start the development server
npm run build    # create a production build
npm run preview  # preview the production build locally
npm run lint     # run ESLint checks
```

## Notes

- This is a front-end e-commerce demo and does not include a real backend or payment processing.
- Product data is stored locally in `src/data/product.json`.
- Cart, wishlist, and auth information are persisted in the browser via `localStorage`.
- Styling is primarily handled through CSS modules and Bootstrap utility classes.

## Future Enhancements

Possible additions include:

- Real authentication with a backend
- Payment checkout flow
- Product search input
- Checkout and order management
- Admin dashboard for inventory management
- Integration with a database or API

## License

This project is for educational and demonstration purposes.
