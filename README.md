# T-Shirt Ecommerce Platform

Production-ready headless ecommerce monorepo optimized for t-shirt brands.

## Architecture

```
┌─────────────┐     ┌──────────────┐     ┌─────────────┐
│   Strapi    │     │   Medusa.js  │     │  Next.js    │
│   (CMS)     │────▶│  (Commerce)  │────▶│ (Frontend)  │
│             │     │              │     │             │
│ Marketing   │     │ Products     │     │ SSR/SSG     │
│ Content     │     │ Cart/Orders  │     │ UI/UX       │
│ SEO         │     │ Inventory    │     │ Payments    │
└─────────────┘     └──────────────┘     └─────────────┘
      │                    │                     │
      └────────────────────┴─────────────────────┘
                   PostgreSQL
```

## Tech Stack

- **CMS**: Strapi v4 + PostgreSQL
- **Commerce**: Medusa.js v1.20+
- **Frontend**: Next.js 14 (App Router) + TypeScript + Tailwind
- **Payments**: Stripe + PayPal
- **Monorepo**: Turborepo + Yarn Workspaces

## Project Structure

```
camisetasv2/
├── apps/
│   ├── strapi/          # Strapi CMS
│   ├── medusa/          # Medusa commerce backend
│   └── storefront/      # Next.js frontend
├── packages/
│   └── types/           # Shared TypeScript types
├── turbo.json
└── package.json
```

## Quick Start

### Prerequisites

- Node.js 18+
- pnpm 9+ (install with `npm install -g pnpm@latest`)
- Supabase account (free tier available at https://supabase.com)
- Redis 6+ (or Upstash for serverless)

### Installation

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Set Up Supabase

```bash
# 1. Create a Supabase project at https://supabase.com/dashboard
# 2. Copy your database connection string from Project Settings > Database
# 3. Format: postgresql://postgres:[PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres
```

### 3. Configure Environment Variables

````bash
# Set up environment variables
Copy `.env.example` to `.env` in each app directory and configure:

**apps/strapi/.env**
```env
DATABASE_URL=postgresql://postgres:[YOUR-PASSWORD]@db.[YOUR-PROJECT-REF].supabase.co:5432/postgres
DATABASE_SSL=true
APP_KEYS=generate_random_keys
JWT_SECRET=generate_random_secret
````

**apps/medusa/.env**

```env
DATABASE_URL=postgresql://postgres:[YOUR-PASSWORD]@db.[YOUR-PROJECT-REF].supabase.co:5432/postgres
DATABASE_SSL=true
REDIS_URL=redis://localhost:6379
JWT_SECRET=generate_random_secret
COOKIE_SECRET=generate_random_secret
```

### Individual Services

```bash
# Strapi CMS (http://localhost:1337)
pnpm --filter @tshirt/strapi dev

# Medusa Backend (http://localhost:9000)
pnpm --filter @tshirt/medusa dev

# Next.js Storefront (http://localhost:3000)
pnpm --filter @tshirt/storefront dev
```

## Deployment

### Strapi (VPS/Railway/Render)

```bash
cd apps/strapi
pnpm build
NODE_ENV=production pnpm start
```

### Medusa (VPS/Railway/Render)

```bash
cd apps/medusa
pnpm build
medusa migrations run
NODE_ENV=production pnpm start
```

### Storefront (Vercel)

```bash
cd apps/storefront
vercel --prod
```

## Environment Setup

1. **PostgreSQL**: Create two databases (strapi_tshirt, medusa_tshirt)
2. **Redis**: Required for Medusa cart/session management
3. **Stripe**: Get API keys from dashboard.stripe.com
4. **PayPal**: Get credentials from developer.paypal.com

## Key Features

- ✅ Headless CMS for marketing content
- ✅ Full commerce engine (cart, checkout, orders)
- ✅ Multi-variant products (size, color)
- ✅ Stripe + PayPal payments
- ✅ Mobile-first responsive design
- ✅ SEO optimized (SSR/SSG)
- ✅ Client-editable content blocks
- ✅ Role-based permissions

## Content Management

Clients can edit via Strapi admin panel:

- Homepage hero & sections
- Product marketing content (fit, fabric, care)
- SEO metadata
- Size guides
- FAQ pages

## Commerce Operations

Managed via Medusa admin:

- Product catalog
- Inventory levels
- Pricing
- Order fulfillment
- Customer data

## Performance

- Static generation for marketing pages
- Dynamic rendering for product pages
- Edge caching via Vercel
- Optimized images (Next.js Image)
- Lazy loading components

## Security

- Environment variables for secrets
- CORS configured
- Rate limiting on APIs
- Secure payment handling (PCI compliant)
- Role-based access control

## Scaling

- Horizontal scaling for Medusa backend
- CDN for static assets
- Database connection pooling
- Redis for session management
- Separate read replicas for analytics
