# Project Structure

## Root Level
```
aether-wear/
├── prisma/                 # Database schema and seeds
├── public/                 # Static assets
├── src/                    # Source code
├── tests/                  # Test files
└── Configuration files
```

## Source Structure (`/src`)
```
src/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Authentication routes
│   ├── (customer)/        # Customer routes
│   ├── (admin)/           # Admin routes
│   └── api/               # API endpoints
│
├── components/            # React components
│   ├── ui/               # Base UI components
│   ├── layout/           # Layout components
│   ├── products/         # Product components
│   ├── cart/             # Cart components
│   └── admin/            # Admin components
│
├── lib/                   # Core utilities
│   ├── prisma.ts         # Database client
│   ├── auth.ts           # Authentication
│   ├── stripe.ts         # Payments
│   └── utils.ts          # Helpers
│
├── store/                 # State management
│   ├── cart.ts
│   ├── wishlist.ts
│   └── theme.ts
│
├── hooks/                 # Custom hooks
├── validators/            # Zod schemas
└── types/                 # TypeScript types
```

## Key Features

- **Route Groups**: Organized by user type (auth, customer, admin)
- **API Routes**: RESTful endpoints in `/api`
- **Components**: Feature-based organization
- **State**: Zustand for client state
- **Database**: Prisma ORM with PostgreSQL
- **Auth**: NextAuth.js with multiple providers
- **Payments**: Stripe integration
- **Styling**: Tailwind CSS + Framer Motion

## Naming Conventions

- Files: kebab-case
- Components: PascalCase
- Functions: camelCase
- Types: PascalCase
