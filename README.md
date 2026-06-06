# Lumina - Modern E-commerce Store

Lumina is a premium, full-stack e-commerce store styled exactly to match the **Warm Minimalism** design system created in Stitch. The application has a clean, zero-configuration setup utilizing a single Express process to serve the static frontend pages alongside a JSON API, saving state locally in a lightweight SQLite database.

## Features

- **Homepage**: Bento-grid categories, testimonials, newsletter form, best sellers.
- **Catalog/Shop**: Live search bar, category selection, price range filters, price/newest sorting.
- **Product Details**: Complete photo gallery switcher, size and color variant selectors, description, specs tabs.
- **Shopping Cart**: Real-time slide-in cart drawer + full cart page with quantity updates, line-item subtotaling, tax/shipping estimation, and backend synchronizations.
- **Authentication**: Form panels to Register and Login with password encryption (bcrypt) and session storage (JWT).
- **Checkout Flow**: Billing/shipping details, credit card inputs, simulated payment, and success screens.
- **My Account**: Order history list showing image thumbnails, status tags, and order details.
- **Dark Mode**: High-fidelity dark mode toggle that synchronizes perfectly across all pages.

---

## Tech Stack

- **Frontend**: Pure HTML5, Tailwind CSS (loaded via CDN using Stitch config extensions), Vanilla JavaScript.
- **Backend**: Node.js + Express.js.
- **Database**: Native SQLite (`node:sqlite`) - zero compilation issues, runs immediately.
- **Session Security**: JSON Web Tokens (`jsonwebtoken`), password hashing (`bcryptjs`).

---

## Project Structure

```text
lumina-ecommerce/
├── frontend/
│   ├── index.html         # Homepage
│   ├── shop.html          # Product catalog
│   ├── product.html       # Product detail view
│   ├── cart.html          # Shopping cart page
│   ├── login.html         # Register & Sign In forms
│   ├── checkout.html      # Shipping & Payment fields
│   ├── account.html       # Order history dashboard
│   ├── css/
│   │   └── style.css      # Toasts, dark overrides, loaders
│   └── js/
│       └── app.js         # Frontend controller & api sync
├── backend/
│   ├── server.js          # Express app configuration
│   ├── db.js              # SQLite DB initialization & product seed
│   ├── routes/
│   │   ├── userRoutes.js
│   │   ├── productRoutes.js
│   │   ├── cartRoutes.js
│   │   └── orderRoutes.js
│   ├── controllers/
│   │   ├── userController.js
│   │   ├── productController.js
│   │   ├── cartController.js
│   │   └── orderController.js
│   └── middleware/
│       └── auth.js        # JWT header validation middleware
├── .env                   # Environment config variables
├── package.json           # Node dependencies list
└── README.md              # Project documentation
```

---

## Getting Started

### Prerequisites

Ensure you have **Node.js v22.0.0 or higher** installed. To check your version, run:
```bash
node -v
```

### Installation

1. Open a terminal in the `lumina-ecommerce` root folder.
2. Install the Node package dependencies:
   ```bash
   npm install
   ```

### Running the App

Start the development server with live watch mode:
```bash
npm run dev
```

The server will automatically boot, initialize the SQLite database `backend/lumina.db`, seed the 12 sample products, and run at:
👉 **[http://localhost:5000](http://localhost:5000)**

Open this URL in your web browser to experience the Lumina store!
