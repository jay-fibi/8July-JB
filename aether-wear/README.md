# Aether Wear - Premium E-commerce Platform

**Tagline:** "Minimal. Timeless. Premium."

A fully functional, production-ready premium clothing brand e-commerce website built with modern technologies.

## 🚀 Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** ShadCN UI
- **Database:** PostgreSQL with Prisma ORM
- **Authentication:** NextAuth.js
- **State Management:** Zustand
- **Payments:** Stripe
- **Icons:** Lucide Icons
- **Animation:** Framer Motion
- **Form Handling:** React Hook Form
- **Validation:** Zod

## ✨ Features

### User Features
- 🛍️ Product browsing with advanced filters
- 🔍 Intelligent search
- 💚 Wishlist functionality
- 🛒 Shopping cart
- 👤 User authentication
- 📦 Order tracking
- ⭐ Product reviews
- 🌓 Dark/Light mode
- ⚡ Optimized performance

### Admin Features
- 📊 Dashboard analytics
- 📦 Product management
- 👥 User management
- 🏷️ Category & Brand management
- 🎫 Coupon management
- 📋 Order management

## 🛠️ Installation

### 1. Install dependencies

```bash
npm install
```

### 2. Environment Setup

Copy `.env.example` to `.env` and update variables

### 3. Database Setup

```bash
npx prisma generate
npx prisma db push
```

### 4. Seed Database

```bash
npm run db:seed
```

### 5. Run Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## 📦 Available Scripts

```bash
npm run dev          # Development server
npm run build        # Production build
npm run start        # Start production
npm run lint         # Run ESLint
npm run db:seed      # Seed database
```

## 🔐 Default Credentials

**Admin:**
- Email: admin@aetherwear.com
- Password: admin123

## 📄 License

MIT License

---

**Made with ❤️ by Aether Wear Team**
