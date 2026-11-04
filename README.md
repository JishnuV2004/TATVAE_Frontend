# Tatvae Frontend

A modern, production-grade Next.js application built with **React 19**, **Tailwind CSS v4**, and **Clean Architecture**.

---

## 🏗️ Architecture Overview

The codebase is structured using Clean Architecture principles combined with feature-driven modularity:

```
src/
├── app/                  # App Router: pages, layouts, error boundaries, route handlers
│   ├── api/health/       # Diagnostics & health check route
│   ├── layout.tsx        # Root layout with site metadata & providers
│   ├── page.tsx          # Homepage showcase
│   ├── loading.tsx       # Instant loading fallback
│   ├── not-found.tsx     # Custom 404 page
│   └── error.tsx         # Global error boundary
├── components/           # Reusable presentation layer
│   ├── ui/               # Atomic design primitives (Button, Card, Badge, Input, Skeleton)
│   ├── common/           # Structural layout components (Navbar, Footer, Container, PageHeader)
│   └── feedback/         # Feedback components (EmptyState)
├── config/               # App configuration & environment validation
│   ├── env.ts            # Typed environment variables
│   └── site.ts           # Site-wide constants & navigation
├── features/             # Feature-driven vertical slices
│   └── showcase/         # Showcase feature (components, hooks, types)
├── hooks/                # React custom hooks (useMounted, useDebounce, useMediaQuery)
├── lib/                  # Utilities & API client
│   ├── api-client.ts     # Resilient, typed fetch client with timeout & envelope support
│   ├── constants.ts      # Global constants & HTTP status codes
│   └── utils.ts          # cn() class helper (clsx + tailwind-merge)
├── providers/            # React Context providers (RootProvider)
├── services/             # Application services & business logic (HealthService)
└── types/                # Domain models & API envelopes (ApiResponse<T>, HealthStatus)
```

See [ARCHITECTURE.md](./ARCHITECTURE.md) for detailed guidelines on the dependency rule and adding new features.

---

## 🚀 Getting Started

### Prerequisites
- Node.js 20+ (recommended: v22+)
- npm 10+

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Type Checking & Linting
```bash
npm run typecheck
npm run lint
```

### Production Build
```bash
npm run build
npm start
```

---

## 🛠️ Key Technologies
- **Framework**: [Next.js](https://nextjs.org/) (App Router, Server Components)
- **Library**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Utilities**: `clsx`, `tailwind-merge`
