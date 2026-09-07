# MERN Stack Food Ordering Web Application

<div align="center">

  # 🍔 BiteZone
  ### *Your Cravings. Our Zone.*

  [![React](https://img.shields.io/badge/React-18.2.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
  [![Node.js](https://img.shields.io/badge/Node.js-v20%2B-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
  [![Express.js](https://img.shields.io/badge/Express.js-4.19.2-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
  [![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose_8.3-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.1-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
  [![License](https://img.shields.io/badge/License-ISC-blue.style=for-the-badge)](LICENSE)

  <p align="center">
    A commercial-grade, full-stack, secure, and fully responsive food & beverages ordering web platform built with the MERN stack.
    <br />
    <a href="#-quick-start-guide"><strong>Explore Setup Docs »</strong></a>
    <br />
    <br />
    <a href="#-restful-api-specification">API Endpoints</a>
    ·
    <a href="#-security--defensive-controls">Security Controls</a>
    ·
    <a href="#-automated-testing--verification">Test Suite</a>
  </p>

</div>

---

## 📌 Executive Summary

**BiteZone** is an enterprise-ready fast-food and beverage e-commerce solution built to meet modern web standards. It delivers an intuitive end-to-end user experience—from user registration and JWT-secured authentication to interactive catalog browsing, real-time reactive cart calculations, multi-step checkout with Pakistani payment channels (EasyPaisa, JazzCash, Credit/Debit Cards), and order lifecycle tracking.

Engineered with defensive security practices, BiteZone features **server-side price recalculation** to prevent client-side cart tampering, **bcrypt password hashing**, **masked sensitive payment payloads**, and an automatic database fallback mechanism for continuous local availability.

---

## 📐 System Architecture & User Journey Flow

```mermaid
graph TD
    A[User Client / Browser] -->|React 18 + Vite Frontend| B[React Router DOM v6]
    B -->|Unauthenticated| C[Register / Login Pages]
    B -->|Authenticated| D[Welcome Dashboard]
    
    C -->|Axios REST Requests| E[Express API Backend]
    D -->|Browse Menu| F[Fast Foods & Drinks Catalogs]
    
    F -->|Live Reactive Cart| G[Shopping Cart Context]
    G -->|Proceed to Checkout| H[Checkout / Bill Page]
    
    H -->|Submit Order| E
    E -->|1. Validate JWT Token| I[Auth Middleware]
    I -->|2. Authoritative Price Lookup| J[MongoDB / Product Catalog]
    J -->|3. Recalculate Subtotal + Fee| K[Order Controller Security]
    K -->|4. Persist Order Data| L[(MongoDB Database)]
    L -->|5. Return Order Confirmation| M[Order Confirmation Page]
    M -->|View History| N[My Orders Tracking]
```

---

## ✨ Key Features & Functional Modules

### 🔐 1. Authentication & User Management
- **Validation-Driven Registration**: Enforces string non-emptiness, valid phone format, proper email formatting, minimum password length (≥ 6 chars), password matching, and mandatory address input.
- **Duplicate Account Guard**: Intercepts existing emails during registration and returns explicit user feedback (`"An account with this email already exists."`).
- **Strict Security Login**: Validates credentials via `bcrypt.compare()`. On failure, returns `"Invalid email or password."` without leaking user existence, blocking session creation or state redirection.
- **Profile & Credential Security**: Allows users to update personal details (Name, Phone, Address) and change passwords only after mandatory verification of their current password.

### 🍔 2. Product Catalogs & Menu Seeding
- **Taxonomy Categories**:
  - **Fast Foods**: Burgers, Pizza, Fried Chicken, Wraps, Sandwiches, Fries, Hot Dogs, Tacos, Nuggets.
  - **Drinks & Shakes**: Coca-Cola, Pepsi, Sprite, 7UP, Mountain Dew, Chocolate Milkshake, Mango Shake, Strawberry Shake, Cappuccino Coffee, Karak Chai, Mineral Water.
- **Localized Pakistani Pricing**: Realistic PKR pricing models (`Classic Burger Rs. 450`, `Double Beef Smash Burger Rs. 850`, `BBQ Chicken Pizza Rs. 1,450`, `Zinger Wrap Rs. 520`, `Mango Shake Rs. 350`).
- **Interactive UI Cards**: High-resolution image caching, category badges, dynamic subcategory filtering, search indexing, quantity selectors (`+` / `-`), and animated feedback toasts.

### ⚡ 3. Real-Time Reactive Cart
- **Zero-Refresh Synchronization**: Cart state updates immediately in response to item additions, removals, quantity increments, or decrements.
- **Itemized Calculations**: Computes item subtotals, overall subtotal, standard delivery fees (`Rs. 150`), and grand totals dynamically via custom React Hooks (`CartContext`).

### 💳 4. Multi-Channel Checkout & Payment Safety
- **Order Summary Receipt**: Detailed breakdown of items, quantities, unit prices, subtotal, delivery fee, and grand total.
- **Editable Delivery Details**: Pre-fills registration address with editable fields (Full Name, Phone, Address, City, Postal Code, Instructions) and address confirmation locks.
- **Payment Channels**:
  - 💚 **EasyPaisa**: Mobile wallet phone validation.
  - 💚 **JazzCash**: Account phone number validation.
  - 💳 **Credit/Debit Card**: Cardholder name, 16-digit card number, expiry, and CVV validation.
- **Data Sanitization**: Sensitive card numbers are masked (`****-****-****-1234`) and raw card credentials/CVVs are strictly excluded from server persistence.

### 📦 5. Order Tracking & History Isolation
- **Confirmation View**: 🎉 Displays Order # (e.g. `#BZ-42286`), item receipt, customer details, payment method, and estimated delivery ETA (`30–45 minutes`).
- **Status Lifecycle**: Orders transition through four lifecycle states: `Order Confirmed` ➔ `Preparing` ➔ `Out for Delivery` ➔ `Delivered`.
- **Data Isolation**: Ensures logged-in users can only fetch and view their own historical orders.

---

## 🛡️ Security & Defensive Controls

| Security Control | Implementation Details |
| :--- | :--- |
| **Password Security** | Passwords are salted and hashed using `bcryptjs` with salt factor 10 before DB storage. Plaintext passwords are never logged or stored. |
| **JWT Authorization** | Access tokens are generated with `jsonwebtoken` and verified via `protect` middleware on private API routes (`/api/orders`, `/api/auth/profile`). |
| **Server-Side Price Protection** | Frontend cart totals are treated as untrusted. On order creation, item prices are re-fetched from the database to compute authoritative subtotals and grand totals server-side. |
| **Card Data Masking** | Credit/Debit card numbers are sanitized using string masking (`****-****-****-XXXX`) before storing. CVV codes are stripped from request bodies. |
| **Database Connection Resilience** | Includes a robust memory-store fallback mode if local MongoDB service is offline, ensuring continuous system availability without crashes. |

---

## 🛠️ Technology Stack & Dependencies

### Frontend Technologies
```json
{
  "Framework": "React 18.2.0 (Vite 5.1.6)",
  "Styling": "Tailwind CSS 3.4.1 + PostCSS + Autoprefixer",
  "Icons": "Lucide React 0.359.0",
  "Routing": "React Router DOM 6.22.3",
  "HTTP Client": "Axios 1.6.8",
  "Animations": "Framer Motion 11.0.8"
}
```

### Backend Technologies
```json
{
  "Runtime": "Node.js (v18+)",
  "Framework": "Express.js 4.19.2",
  "Database ODM": "Mongoose 8.3.1 (MongoDB)",
  "Authentication": "JSONWebToken 9.0.2",
  "Password Hashing": "BcryptJS 2.4.3",
  "Middleware": "CORS 2.8.5, Dotenv 16.4.5"
}
```

---

## 📁 Repository Directory Structure

```text
BiteZone/
├── backend/
│   ├── config/
│   │   └── db.js                # MongoDB Mongoose connection & fallback logic
│   ├── controllers/
│   │   ├── authController.js    # Registration, login, profile & security logic
│   │   ├── productController.js # Catalog retrieval & auto-seeding
│   │   └── orderController.js   # Order creation & server-side price protection
│   ├── middleware/
│   │   └── auth.js              # JWT verification middleware
│   ├── models/
│   │   ├── User.js              # User schema with bcrypt pre-save hooks
│   │   ├── Product.js           # Product schema
│   │   ├── Category.js          # Category taxonomy schema
│   │   ├── Cart.js              # Cart schema
│   │   ├── Order.js             # Order schema with delivery & payment models
│   │   └── Review.js            # Customer review schema
│   ├── routes/
│   │   ├── authRoutes.js        # Auth REST endpoints
│   │   ├── productRoutes.js     # Product REST endpoints
│   │   └── orderRoutes.js       # Order REST endpoints
│   ├── seed/
│   │   └── products.js          # Comprehensive Pakistani fast-food & beverage seed list
│   ├── .env                     # Backend environment configuration
│   ├── package.json
│   └── server.js                # Express app entry point
├── frontend/
│   ├── src/
│   │   ├── components/          # Navbar, Footer, ProductCard, ProtectedRoute
│   │   ├── context/             # AuthContext, CartContext
│   │   ├── pages/               # Home, Register, Login, WelcomeDashboard, FastFoods, Drinks, Cart, Checkout, OrderConfirmation, MyOrders, Profile
│   │   ├── App.jsx              # Main App layout & route declarations
│   │   ├── main.jsx             # React DOM root entry
│   │   └── index.css            # Tailwind directives & global utility classes
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js           # Vite dev server & backend API proxy setup
├── .gitignore
└── README.md
```

---

## ⚡ Quick Start Guide

### Prerequisites
- **Node.js**: `v18.0.0` or higher
- **npm**: `v9.0.0` or higher
- **MongoDB**: Installed locally or MongoDB Atlas URI *(Optional; fallback mode handles offline DB)*

### 1. Clone the Repository
```bash
git clone https://github.com/ahsanadeem840-ai/bitezone-fast-food.git
cd bitezone-fast-food
```

### 2. Backend Environment Setup
```bash
cd backend
npm install
```

Create a `.env` file inside the `backend/` directory:
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/bitezone
JWT_SECRET=bitezone_super_secret_jwt_key_2026_cravings_our_zone
JWT_EXPIRES_IN=7d
```

Start the Express API server:
```bash
npm start
```
*Backend server will listen at `http://localhost:5000`.*

### 3. Frontend Client Setup
In a new terminal window:
```bash
cd frontend
npm install
npm run dev
```
*Frontend dev server will listen at `http://localhost:3000`.*

---

## 🧪 RESTful API Specification

### Authentication Endpoints (`/api/auth`)
| Method | Endpoint | Access | Description | Request Body / Payload |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | Create new user account | `{ name, phone, email, password, confirmPassword, address }` |
| `POST` | `/api/auth/login` | Public | Authenticate user & get JWT token | `{ email, password }` |
| `GET` | `/api/auth/profile` | Protected | Fetch current user profile | Header: `Authorization: Bearer <token>` |
| `PUT` | `/api/auth/profile` | Protected | Update profile details | `{ name, phone, address }` |
| `PUT` | `/api/auth/change-password`| Protected | Change account password | `{ currentPassword, newPassword, confirmNewPassword }` |

### Product Endpoints (`/api/products`)
| Method | Endpoint | Access | Description | Query Parameters |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/products` | Public | Fetch food & drinks menu | `?category=fast-food` or `?category=drinks` |
| `GET` | `/api/products/:id` | Public | Fetch product by ID | Path parameter: `id` |
| `POST` | `/api/products/seed` | Public | Seed menu products catalog | None |

### Order Endpoints (`/api/orders`)
| Method | Endpoint | Access | Description | Request Payload |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/orders` | Protected | Place new order with server recalculation | `{ items, deliveryDetails, paymentMethod, paymentDetails }` |
| `GET` | `/api/orders/my-orders`| Protected | Get authenticated user order history | Header: `Authorization: Bearer <token>` |
| `GET` | `/api/orders/:id` | Protected | Get specific order details | Path parameter: `id` |

---

## 🔬 Automated Testing & Verification

The repository includes an automated integration test script verifying all 13 core operational requirements:

To execute the test suite against the backend:
```bash
cd backend
node ../scratch/test_scenarios.js
```

### Verified Test Matrix:
- ✅ **Test 1**: User Registration & Validation
- ✅ **Test 2**: Failed Login Guard (`"Invalid email or password."`)
- ✅ **Test 3**: Successful Login & JWT Token Generation
- ✅ **Test 4 & 5**: Fast Foods & Drinks Menu Querying
- ✅ **Test 6-11**: Multi-Channel Checkout & Server Price Recalculation Verification
- ✅ **Test 12 & 13**: Isolated User Order History Tracking

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!
1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'feat: Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License & Contact

Distributed under the **ISC License**.

Developed for **BiteZone Platform** - *"Your Cravings. Our Zone."*
- **GitHub**: [@ahsanadeem840-ai](https://github.com/ahsanadeem840-ai)
- **Repository**: [https://github.com/ahsanadeem840-ai/bitezone-fast-food](https://github.com/ahsanadeem840-ai/bitezone-fast-food)
