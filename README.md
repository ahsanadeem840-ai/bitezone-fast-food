# MERN Stack Food Ordering Web Application

# 🍔 BiteZone - Fast Food & Drinks Ordering Web Application

> **"Your Cravings. Our Zone."**

BiteZone is a modern, full-stack, secure, and fully responsive food ordering web application designed for fast-food lovers. Built with **React 18**, **Tailwind CSS**, **Node.js**, **Express**, and **MongoDB / Mongoose**, it offers an end-to-end commercial food ordering experience with live running totals, secure checkout, Pakistani payment integrations (EasyPaisa, JazzCash, Cards), order tracking, and server-side price verification security.

---

## ✨ Features

- **🍔 Brand & Responsive UI/UX**:
  - Deep Red (`#DC2626`) & Orange (`#F97316`) commercial fast-food theme.
  - Fully responsive on Desktop, Laptop, Tablet, and Mobile devices with zero horizontal overflow.
  - Mobile drawer navigation menu and smooth micro-interactions.

- **🔒 Secure Authentication & Registration**:
  - **Registration**: Name, Phone Number, Email, Password, Confirm Password, Address. Duplicate email checks return `"An account with this email already exists."`.
  - **Login**: bcrypt password hashing with salt factor 10 and JWT authentication.
  - **Strict Security Rule**: Wrong password or non-existent email strictly outputs `"Invalid email or password."`, blocks navigation, and creates **no** session.

- **👋 Post-Login Warm Welcome**:
  - Personalized dynamic welcome banner: `"Welcome back, [Name]! 👋"`, `"Ready to satisfy your cravings?"`.
  - Displays two large interactive visual cards: **🍔 FAST FOODS** and **🥤 DRINKS**.

- **🛒 Fast Foods & Drinks Catalog**:
  - **Fast Foods**: Gourmet Burgers 🍔, Pan Pizzas 🍕, Crispy Fried Chicken 🍗, Spicy Wraps 🌯, Club Sandwiches 🥪, Loaded Fries 🍟, Cheese Hot Dogs 🌭, Beef Tacos 🌮, Chicken Nuggets 🍗.
  - **Drinks & Shakes**: Coca Cola 🥤, Pepsi 🥤, Sprite 🥤, 7UP 🥤, Mountain Dew 🥤, Chocolate Milkshake 🧋, Mango Shake 🥭, Strawberry Shake 🍓, Cappuccino Coffee ☕, Karak Chai 🍵, Mineral Water 💧.
  - Realistic Pakistani Rupee pricing (`Classic Burger Rs. 450`, `Zinger Burger Rs. 650`, `Chicken Pizza Rs. 1,200`, `Loaded Fries Rs. 450`, `Pepsi Rs. 150`, etc.).

- **⚡ Live Running Shopping Cart**:
  - Cart subtotal and grand total update **immediately in real-time** when adding/removing items or modifying quantities (`+` / `-`) without requiring page reloads.

- **🛡️ Server-Side Price Verification Security**:
  - Client prices are strictly untrusted. On order placement, the backend fetches authoritative item prices directly from the database/catalog and recalculates item subtotals, delivery fee (`Rs. 150`), and grand total before saving.

- **💳 Multi-Step Checkout & Local Payment Methods**:
  - Itemized order summary breakdown, pre-filled editable delivery address, and payment options for **EasyPaisa 💚**, **JazzCash 💚**, and **Credit / Debit Card 💳**.
  - Sensitive card details are encrypted/masked and never stored raw.

- **📦 Order Confirmation & Tracking**:
  - 🎉 Order Confirmed screen displaying Order # (e.g. `#BZ-10482`), item receipt, payment method, delivery address, and estimated delivery time (`30–45 minutes`).
  - **My Orders** page filtered strictly per authenticated user with order status tracking (`Order Confirmed`, `Preparing`, `Out for Delivery`, `Delivered`).

- **👤 User Profile Management**:
  - View and update profile details.
  - Password change requires current password verification via bcrypt.

---

## 🛠️ Technology Stack

### Frontend
- **Framework**: React 18 (Vite)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **HTTP Client**: Axios
- **Routing**: React Router v6
- **Animations**: Framer Motion

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB & Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: bcryptjs password hashing, CORS, Dotenv

---

## 📁 Folder Structure

```
BiteZone/
├── backend/
│   ├── config/
│   │   └── db.js            # MongoDB connection & memory fallback logic
│   ├── controllers/
│   │   ├── authController.js    # Auth, registration, profile & password change
│   │   ├── productController.js # Product catalog query & seeding
│   │   └── orderController.js   # Order placement & price recalculation
│   ├── middleware/
│   │   └── auth.js          # JWT protection middleware
│   ├── models/
│   │   ├── User.js          # User schema & bcrypt methods
│   │   ├── Product.js       # Product schema
│   │   ├── Category.js      # Category schema
│   │   ├── Cart.js          # Cart schema
│   │   ├── Order.js         # Order schema
│   │   └── Review.js        # Review schema
│   ├── routes/
│   │   ├── authRoutes.js    # Auth routes
│   │   ├── productRoutes.js # Product routes
│   │   └── orderRoutes.js   # Order routes
│   ├── seed/
│   │   └── products.js      # Initial food & drinks Pakistani menu catalog
│   ├── .env                 # Backend environment variables
│   ├── package.json
│   └── server.js            # Express server entry point
├── frontend/
│   ├── src/
│   │   ├── components/      # Navbar, Footer, ProductCard, ProtectedRoute
│   │   ├── context/         # AuthContext, CartContext
│   │   ├── pages/           # Home, Register, Login, WelcomeDashboard, FastFoods, Drinks, Cart, Checkout, OrderConfirmation, MyOrders, Profile
│   │   ├── App.jsx          # App router shell
│   │   ├── main.jsx         # React DOM root
│   │   └── index.css        # Tailwind imports
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
├── .gitignore
└── README.md
```

---

## ⚡ Quick Start Guide

### Prerequisites
- Node.js (v18+ recommended)
- npm or yarn
- MongoDB running locally or MongoDB Atlas URI (Optional; backend includes automatic memory-store fallback mode if MongoDB is offline).

### 1. Clone Repository
```bash
git clone https://github.com/ahsanadeem840-ai/bitezone-fast-food.git
cd bitezone-fast-food
```

### 2. Backend Setup
```bash
cd backend
npm install
```
Create a `.env` file inside `backend/`:
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/bitezone
JWT_SECRET=bitezone_super_secret_jwt_key_2026_cravings_our_zone
JWT_EXPIRES_IN=7d
```
Run the backend server:
```bash
npm start
```
*Backend runs at `http://localhost:5000`.*

### 3. Frontend Setup
```bash
cd ../frontend
npm install
npm run dev
```
*Frontend runs at `http://localhost:3000`.*

---

## 🧪 API Endpoints

### Auth Endpoints (`/api/auth`)
- `POST /api/auth/register` - Create new user account
- `POST /api/auth/login` - Authenticate user & receive JWT token
- `GET /api/auth/profile` - Fetch current user profile (Protected)
- `PUT /api/auth/profile` - Update user profile (Protected)
- `PUT /api/auth/change-password` - Change password with current password verification (Protected)

### Product Endpoints (`/api/products`)
- `GET /api/products` - Get products list (filtered by `category`, `subcategory`, or `search`)
- `GET /api/products/:id` - Get product by ID
- `POST /api/products/seed` - Seed products database

### Order Endpoints (`/api/orders`)
- `POST /api/orders` - Place new order with server-side price recalculation (Protected)
- `GET /api/orders/my-orders` - Fetch authenticated user order history (Protected)
- `GET /api/orders/:id` - Fetch specific order details (Protected)

---

## 📄 License & Credits

Developed for **BiteZone** - *"Your Cravings. Our Zone."*
All rights reserved © 2026.
