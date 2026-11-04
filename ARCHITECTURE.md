# Production Architecture Guide

This project follows **Clean Architecture** principles adapted for **Next.js (App Router)**, **React 19**, and **Tailwind CSS v4**.

---

## 📁 Directory Structure

```
.
├── src/
│   ├── app/                      # Next.js App Router (Routing & Server Components)
│   │   ├── api/                  # API Route Handlers
│   │   │   └── health/route.ts   # System diagnostics & health check
│   │   ├── error.tsx             # Global error boundary (client component)
│   │   ├── loading.tsx           # Global suspense loading fallback
│   │   ├── not-found.tsx         # Custom 404 page
│   │   ├── layout.tsx            # Root layout, fonts, metadata & providers
│   │   ├── page.tsx              # Main home landing page
│   │   └── globals.css           # Global stylesheet & Tailwind directives
│   │
│   ├── components/               # Presentation Layer (Cross-feature)
│   │   ├── ui/                   # Atomic design system primitives
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── badge.tsx
│   │   │   ├── input.tsx
│   │   │   └── skeleton.tsx
│   │   ├── common/               # Shared structural components
│   │   │   ├── container.tsx
│   │   │   ├── navbar.tsx
│   │   │   ├── footer.tsx
│   │   │   └── page-header.tsx
│   │   └── feedback/             # Feedback & states
│   │       └── empty-state.tsx
│   │
│   ├── config/                   # Configuration Layer
│   │   ├── env.ts                # Validated environment variables
│   │   └── site.ts               # Site-wide constants, navigation & SEO
│   │
│   ├── features/                 # Modular Vertical Slices (Domain features)
│   │   └── showcase/             # Example feature module
│   │       ├── components/       # Feature-specific components
│   │       ├── hooks/            # Feature-specific hooks
│   │       └── types.ts          # Feature-specific types
│   │
│   ├── hooks/                    # Global Custom React Hooks
│   │   ├── use-debounce.ts       # Debounce input or state updates
│   │   ├── use-mounted.ts        # Guard against SSR hydration mismatches
│   │   └── use-media-query.ts    # Responsive media query matcher
│   │
│   ├── lib/                      # Infrastructure & Core Utilities
│   │   ├── api-client.ts         # Standardized fetcher with timeouts & typed errors
│   │   ├── constants.ts          # Global constants & HTTP status codes
│   │   └── utils.ts              # cn() class merger & formatting helpers
│   │
│   ├── providers/                # Context Providers
│   │   └── root-provider.tsx     # Central composite provider wrapper
│   │
│   ├── services/                 # Domain / Business Logic Services
│   │   └── health.service.ts     # Health diagnostic service
│   │
│   └── types/                    # Pure Domain & Contract Definitions
│       ├── api.ts                # Standard ApiResponse<T> envelopes
│       └── index.ts              # Global models & shared interfaces
│
├── public/                       # Static public assets
├── package.json                  # Dependencies and scripts
├── tsconfig.json                 # TypeScript path aliases (@/* -> ./src/*)
└── next.config.ts                # Next.js build configuration
```

---

## 🏛️ Clean Architecture Principles

1. **Dependency Rule**:
   - Dependencies point inward.
   - Domain Types (`src/types/`) have **zero** dependencies on UI or framework code.
   - Services (`src/services/`) encapsulate business rules and use `src/types/` and `src/lib/`.
   - Components (`src/components/`, `src/features/`) consume services and hooks, but never couple business logic directly inside views.

2. **Vertical Slice / Feature Modularity**:
   - For domain features (e.g. `auth`, `billing`, `dashboard`, `products`), place feature-specific components, hooks, services, and types inside `src/features/<feature-name>/`.
   - When a component or utility is used across multiple features, promote it to `src/components/` or `src/lib/`.

3. **Safe API Client Pattern**:
   - All network calls flow through `apiClient` (`src/lib/api-client.ts`), ensuring:
     - Request timeout handling with `AbortController`
     - Typed standard response envelope (`ApiResponse<T>`)
     - Uniform client error handling without unhandled promise rejections.

4. **Design System & Styling**:
   - UI primitives (`src/components/ui/`) use the `cn()` helper (combining `clsx` and `tailwind-merge`) to allow effortless class composition and variant overrides without CSS collisions.

---

## 🚀 Adding a New Feature

When creating a new domain feature (e.g. `products`):

1. **Define Types**: Create `src/features/products/types.ts` or add domain models in `src/types/`.
2. **Implement Service**: Create `src/services/products.service.ts` or `src/features/products/services/`.
3. **Build Components**: Add UI to `src/features/products/components/`.
4. **Connect Route**: Add routing in `src/app/products/page.tsx` importing from the feature folder.

