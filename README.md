# Lumina - Premium E-commerce Store

Lumina is a warm minimalist full-stack e-commerce store inspired by a Stitch design system. It combines a refined static storefront with an Express API, MongoDB persistence, JWT authentication, cart synchronization, checkout, and order history.

The frontend is intentionally built with pure HTML, Tailwind CSS via CDN, custom CSS, and vanilla JavaScript. The backend serves both the static pages and JSON API from one Node.js process.

## Features

- Premium homepage with Stitch-inspired hero, Ken Burns motion, bento category layout, best sellers, testimonials, and newsletter form.
- Shop/catalog page with search, category filtering, price filters, sorting, premium product cards, quick add, and wishlist actions.
- Product detail page with gallery thumbnails, color/size variants, wishlist, add to cart, ratings, and details accordions.
- Smooth cart drawer with backdrop blur, quantity controls, subtotal updates, empty state, and full cart page.
- Checkout flow with shipping/payment fields, order summary, simulated payment, and account redirect.
- Authentication with register/login forms, bcrypt password hashing, JWT sessions, and protected cart/order routes.
- Account page with order history and logout.
- High quality dark mode with synchronized state across pages.
- Toast notifications, loading skeletons, micro-interactions, and mobile-friendly layout.
- Playwright browser tests for key UI flows.

## Tech Stack

### Frontend

- HTML5
- Tailwind CSS loaded from CDN
- Custom CSS in `frontend/css/style.css`
- Vanilla JavaScript in `frontend/js/app.js`
- Google Fonts: Inter and Playfair Display
- Material Symbols icons

### Backend

- Node.js
- Express.js
- MongoDB with Mongoose
- JWT authentication using `jsonwebtoken`
- Password hashing using `bcryptjs`
- CORS and dotenv

### Testing

- Playwright via `@playwright/test`

## Project Structure

```text
lumina-ecommerce/
|-- backend/
|   |-- controllers/
|   |   |-- cartController.js
|   |   |-- orderController.js
|   |   |-- productController.js
|   |   `-- userController.js
|   |-- middleware/
|   |   `-- auth.js
|   |-- models/
|   |   |-- Cart.js
|   |   |-- Order.js
|   |   |-- Product.js
|   |   `-- User.js
|   |-- routes/
|   |   |-- cartRoutes.js
|   |   |-- orderRoutes.js
|   |   |-- productRoutes.js
|   |   `-- userRoutes.js
|   |-- db.js
|   `-- server.js
|-- frontend/
|   |-- css/
|   |   `-- style.css
|   |-- js/
|   |   `-- app.js
|   |-- account.html
|   |-- cart.html
|   |-- checkout.html
|   |-- index.html
|   |-- login.html
|   |-- product.html
|   |-- register.html
|   `-- shop.html
|-- tests/
|   `-- lumina-ui-check.spec.js
|-- .gitignore
|-- design_system.md
|-- package.json
|-- package-lock.json
`-- README.md
```

## Getting Started

### Prerequisites

- Node.js 22 or newer
- npm
- MongoDB connection string

Check Node:

```bash
node -v
```

### Install Dependencies

```bash
npm install
```

### Environment Variables

Create a `.env` file in the project root:

```env
PORT=5000
JWT_SECRET=replace-with-a-secure-secret
MONGO_URI=your-mongodb-connection-string
```

Do not commit `.env`. It is ignored by `.gitignore`.

## Run The App

Start normally:

```bash
npm start
```

Start with Node watch mode:

```bash
npm run dev
```

Open:

```text
http://localhost:5000
```

## API Routes

### Users

```text
POST /api/users/register
POST /api/users/login
```

### Products

```text
GET /api/products
GET /api/products/:id
```

### Cart

Protected with JWT:

```text
GET /api/cart
POST /api/cart
```

### Orders

Protected with JWT:

```text
POST /api/orders
GET /api/orders
```

Protected requests must include:

```text
Authorization: Bearer <token>
```

## Frontend Notes

`frontend/js/app.js` controls the shared frontend behavior:

- Global cart state
- Wishlist state
- Product rendering
- Search/filter/sort
- Cart drawer
- Checkout submit
- Login/register
- Account order loading
- Dark mode
- Toasts and loading fallbacks

If the backend API is unavailable during frontend-only testing, the app uses fallback sample products so the UI remains usable.

## Testing

The project includes a Playwright UI check:

```bash
npx playwright test --browser=chromium
```

The test covers:

- Homepage render
- Product card render
- Dark mode toggle
- Cart drawer open/close
- Quick add to cart
- Wishlist action
- Shop search filtering
- Product detail add to cart
- Cart, checkout, login, and register page surfaces
- Mobile quick-add flow

If Playwright browsers are missing, install Chromium:

```bash
npx playwright install chromium
```

## Git Notes

The `.gitignore` excludes files that should not be committed:

- `node_modules/`
- `.env` files
- logs
- local database files
- Playwright reports/test results
- build/cache folders
- OS/editor files

## Important Note

The current code uses MongoDB with Mongoose. If an old `backend/lumina.db` file exists locally, it is a leftover local artifact and is ignored by Git.
