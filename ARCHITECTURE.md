# Architecture Overview

## System Design

```
┌─────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                         │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │           Next.js Storefront (Port 3000)             │   │
│  │  - SSR/SSG for SEO                                   │   │
│  │  - React 18 + TypeScript                            │   │
│  │  - Tailwind CSS                                      │   │
│  │  - Zustand state management                         │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                              │
                              │ API Calls
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                      BACKEND SERVICES                        │
│                                                               │
│  ┌─────────────────────┐         ┌──────────────────────┐   │
│  │  Strapi CMS (1337) │         │  Medusa.js (9000)    │   │
│  │  ─────────────────  │         │  ────────────────    │   │
│  │  • Marketing pages  │         │  • Products          │   │
│  │  • Homepage blocks  │         │  • Variants          │   │
│  │  • Product content  │         │  • Cart              │   │
│  │  • SEO metadata     │         │  • Orders            │   │
│  │  • Size guides      │         │  • Inventory         │   │
│  │  • FAQ/About        │         │  • Payments          │   │
│  └─────────────────────┘         └──────────────────────┘   │
│           │                                │                 │
│           │                                │                 │
└───────────┼────────────────────────────────┼─────────────────┘
            │                                │
            ▼                                ▼
┌─────────────────────────────────────────────────────────────┐
│                      DATA LAYER                              │
│                                                               │
│  ┌─────────────────────┐         ┌──────────────────────┐   │
│  │  PostgreSQL (5432)  │         │  Redis (6379)        │   │
│  │  ─────────────────  │         │  ────────────────    │   │
│  │  • strapi_tshirt    │         │  • Cart sessions     │   │
│  │  • medusa_tshirt    │         │  • Event bus         │   │
│  └─────────────────────┘         └──────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                   EXTERNAL SERVICES                          │
│                                                               │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐   │
│  │   Stripe     │    │   PayPal     │    │  Cloudinary  │   │
│  │  Payments    │    │  Payments    │    │  Media CDN   │   │
│  └──────────────┘    └──────────────┘    └──────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

## Data Flow

### Content Management Flow

```
Client edits in Strapi Admin
         │
         ▼
Strapi saves to PostgreSQL
         │
         ▼
Next.js fetches via Strapi API
         │
         ▼
SSG/ISR renders page
         │
         ▼
User sees updated content
```

### Commerce Flow

```
User browses products
         │
         ▼
Next.js fetches from Medusa API
         │
         ▼
User adds to cart (Zustand + Medusa)
         │
         ▼
Cart stored in Redis
         │
         ▼
User proceeds to checkout
         │
         ▼
Payment processed (Stripe/PayPal)
         │
         ▼
Order created in Medusa
         │
         ▼
Confirmation email sent
```

## Separation of Concerns

### Strapi Responsibilities

- Marketing content (homepage, about, FAQ)
- Product marketing content (fit, fabric, care)
- SEO metadata
- Size guides
- Lifestyle images
- Blog posts (optional)

### Medusa Responsibilities

- Product catalog (title, price, variants)
- Inventory management
- Cart operations
- Order processing
- Payment handling
- Customer data
- Shipping calculations

### Next.js Responsibilities

- UI/UX rendering
- Client-side state
- API orchestration
- SEO optimization
- Performance optimization
- User interactions

## Key Design Decisions

### 1. No Product Duplication

Products are **only** stored in Medusa. Strapi stores marketing content linked by `medusaProductId`.

**Why?**

- Single source of truth for commerce data
- Prevents sync issues
- Cleaner data model

### 2. Block-Based CMS

Homepage uses dynamic zones for flexible layouts.

**Why?**

- Client can reorder sections
- No code changes needed
- Reusable across brands

### 3. Zustand for State

Lightweight state management for cart.

**Why?**

- Simpler than Redux
- Better TypeScript support
- Persistent storage built-in

### 4. SSR/SSG Hybrid

- Marketing pages: SSG
- Product pages: ISR (revalidate: 60s)
- Cart/Checkout: Client-side

**Why?**

- SEO for static content
- Fresh product data
- Fast checkout experience

## API Integration Patterns

### Strapi API

```typescript
// Fetch homepage content
GET /api/homepage?populate=deep

// Fetch product marketing content
GET /api/product-contents?filters[medusaProductId][$eq]=prod_123&populate=deep

// Fetch page by slug
GET /api/pages?filters[slug][$eq]=about&populate=deep
```

### Medusa API

```typescript
// List products
GET /store/products

// Get product by handle
GET /store/products?handle=classic-black-tee

// Create cart
POST /store/carts

// Add to cart
POST /store/carts/:id/line-items

// Complete checkout
POST /store/carts/:id/complete
```

## Security Architecture

### Authentication

- Strapi: JWT-based admin auth
- Medusa: JWT + Cookie-based sessions
- Next.js: No auth (public storefront)

### API Security

- CORS configured per environment
- Rate limiting on APIs
- Environment variables for secrets
- Webhook signature verification

### Payment Security

- PCI compliance via Stripe/PayPal
- No card data stored
- Secure webhook endpoints
- SSL/TLS required

## Scalability Strategy

### Horizontal Scaling

- Medusa backend: Multiple instances behind load balancer
- Redis: Cluster mode for high availability
- PostgreSQL: Read replicas for queries

### Vertical Scaling

- Increase server resources as needed
- Database connection pooling
- Redis memory optimization

### Caching Strategy

- Next.js: ISR + Edge caching
- Medusa: Redis caching
- Strapi: Built-in caching
- CDN: Cloudflare/Vercel Edge

## Monitoring & Observability

### Metrics to Track

- API response times
- Error rates
- Cart abandonment
- Conversion rate
- Page load times
- Database query performance

### Tools

- Vercel Analytics (Next.js)
- Railway Logs (Strapi/Medusa)
- Sentry (Error tracking)
- Google Analytics (User behavior)

## Disaster Recovery

### Backup Strategy

- Daily PostgreSQL backups
- Media files on S3/Cloudinary
- Code in Git repository
- Environment variables documented

### Recovery Plan

1. Restore database from backup
2. Redeploy services from Git
3. Restore environment variables
4. Verify payment integrations
5. Test critical flows

## Future Enhancements

### Phase 2

- Multi-language support (i18n)
- Customer accounts
- Wishlist functionality
- Product reviews
- Email marketing integration

### Phase 3

- Mobile app (React Native)
- Advanced analytics
- A/B testing
- Personalization
- Loyalty program

## Performance Targets

- **First Contentful Paint**: < 1.5s
- **Time to Interactive**: < 3s
- **Largest Contentful Paint**: < 2.5s
- **API Response Time**: < 200ms
- **Cart Operations**: < 500ms
- **Checkout Flow**: < 5s total
