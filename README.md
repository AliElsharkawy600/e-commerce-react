# React E-commerce

A production-ready e-commerce management dashboard and public storefront built with React 18 and Vite. The public site showcases a curated product catalog, while the admin panel provides authenticated management tools backed by localStorage persistence.

## Tech Stack

- **React 18** with **Vite** for fast development and HMR
- **React Router DOM** for routing and protected routes
- **Tailwind CSS** for styling
- **Zustand** for lightweight global state management
- **React Hook Form** + **Zod** for robust form handling and validation
- **React Hot Toast** for toast notifications
- **Lucide React** and **Heroicons** for icons

## Project Structure

```
src/
├── App.jsx
├── index.css
├── main.jsx
├── components/
│   ├── admin/
│   │   ├── AddProductForm.jsx
│   │   ├── AdminHeader.jsx
│   │   ├── AdminSidebar.jsx
│   │   ├── EditProductForm.jsx
│   │   ├── LoginForm.jsx
│   │   ├── ProductForm.jsx
│   │   └── ProductTable.jsx
│   ├── common/
│   │   ├── Button.jsx
│   │   ├── Input.jsx
│   │   ├── LoadingSpinner.jsx
│   │   ├── Modal.jsx
│   │   ├── ProtectedRoute.jsx
│   │   ├── SearchBar.jsx
│   │   └── Textarea.jsx
│   └── public/
│       ├── ProductCard.jsx
│       └── ProductDetail.jsx
├── hooks/
│   ├── useAuth.js
│   └── useProducts.js
├── pages/
│   ├── AdminDashboard.jsx
│   ├── Home.jsx
│   ├── Login.jsx
│   └── ProductDetail.jsx
├── stores/
│   ├── authStore.js
│   └── productsStore.js
└── utils/
    └── productSchemas.js
```

## Getting Started

```bash
# 1. Scaffold the Vite React project
npm create vite@latest e-commerce-react -- --template react

cd e-commerce-react

# 2. Install dependencies
npm install
npm install react-router-dom zustand react-hook-form zod @hookform/resolvers tailwindcss postcss autoprefixer lucide-react @heroicons/react react-hot-toast clsx prop-types

# 3. Initialize Tailwind CSS
npx tailwindcss init -p

# 4. Run the dev server
npm run dev
```

> **Note:** This repository already includes the generated Vite configuration files (`vite.config.js`, `tailwind.config.js`, `postcss.config.js`) and all source code. If you are pulling this project, start at step 2 to install dependencies.

## Features

### Public Storefront
- Responsive product grid with search filtering
- Product detail pages with rich imagery and CTA
- "Add to cart" action demonstrates integration points (currently logs to the console)

### Admin Dashboard
- Protected `/admin` route—unauthenticated users are redirected to `/login`
- Hardcoded credentials: **admin / admin123**
- Sidebar navigation with view switching and logout
- Product table with edit/delete actions and confirmation modal
- Add/edit product forms with validation, toasts, and real-time updates via Zustand
- LocalStorage persistence with seeded demo products on first load

## Environment & Persistence

- Products and auth status are stored in `localStorage`
- `crypto.randomUUID()` (with a fallback) is used for product IDs
- Includes a utility to reset the store to the initial seed (`useProductsStore().resetToSample()`)

## Development Notes

- Tailwind directives (`@tailwind base`, etc.) in `index.css` require the Tailwind PostCSS plugin; the warnings disappear once Tailwind is installed per the setup steps above.
- Toast notifications are positioned via `<Toaster />` in `main.jsx`.
- Form validation errors are surfaced under each field using React Hook Form + Zod.

## Future Enhancements

1. Integrate with a real backend or Firebase for persistent storage and auth
2. Implement a full shopping cart and checkout flow
3. Add product categories, inventory tracking, and analytics widgets
4. Extend role-based access control and user management

## Scripts

- `npm run dev` – start the development server
- `npm run build` – build the production bundle
- `npm run preview` – preview the production build locally

