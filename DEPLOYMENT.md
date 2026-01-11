# Deployment Guide

## Prerequisites

- Node.js 18+
- Supabase account (free tier available)
- Redis 6+ (or Upstash for serverless)
- Stripe account
- PayPal developer account

## Environment Setup

### 1. Database Setup (Supabase)

```bash
# 1. Create a Supabase project at https://supabase.com/dashboard
# 2. Go to Project Settings > Database
# 3. Copy the connection string (URI format)
# 4. Use the connection string in your .env files

# Format:
# postgresql://postgres:[YOUR-PASSWORD]@db.[YOUR-PROJECT-REF].supabase.co:5432/postgres

# Note: Supabase provides a PostgreSQL database with SSL enabled by default
```

### 2. Redis Setup

```bash
# macOS (Homebrew)
brew install redis
brew services start redis

# Verify
redis-cli ping
```

### 3. Environment Variables

Copy `.env.example` to `.env` in root and each app directory, then configure:

```bash
# Generate secrets
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## Local Development

### Install Dependencies

```bash
pnpm install
```

### Start All Services

```bash
# Terminal 1: Strapi CMS
cd apps/strapi
pnpm dev

# Terminal 2: Medusa Backend
cd apps/medusa
pnpm dev

# Terminal 3: Next.js Storefront
cd apps/storefront
pnpm dev
```

### Seed Data

```bash
# Seed Medusa with sample products
cd apps/medusa
pnpm seed
```

## Production Deployment

### Strapi (Railway/Render/VPS)

**Railway:**

```bash
# Install Railway CLI
npm i -g @railway/cli

# Login and init
railway login
railway init

# Add PostgreSQL
railway add

# Deploy
cd apps/strapi
railway up
```

**Environment Variables:**

- `DATABASE_URL` (Supabase connection string)
- `DATABASE_SSL=true`
- `APP_KEYS`, `JWT_SECRET`, `API_TOKEN_SALT`, etc.

**Build Command:** `pnpm build`
**Start Command:** `NODE_ENV=production pnpm start`

### Medusa (Railway/Render/VPS)

**Railway:**

```bash
railway init
railway add # Add PostgreSQL and Redis

cd apps/medusa
railway up
```

**Environment Variables:**

- `DATABASE_URL` (Supabase connection string)
- `DATABASE_SSL=true`
- `REDIS_URL`
- `JWT_SECRET`, `COOKIE_SECRET`
- `STRIPE_API_KEY`, `STRIPE_WEBHOOK_SECRET`
- `PAYPAL_CLIENT_ID`, `PAYPAL_CLIENT_SECRET`

**Build Command:** `pnpm build`
**Start Command:** `medusa migrations run && NODE_ENV=production pnpm start`

### Next.js Storefront (Vercel)

**Vercel CLI:**

```bash
npm i -g vercel
cd apps/storefront
vercel --prod
```

**Vercel Dashboard:**

1. Import repository
2. Set root directory to `apps/storefront`
3. Framework preset: Next.js
4. Add environment variables

**Environment Variables:**

- `NEXT_PUBLIC_STRAPI_URL`
- `NEXT_PUBLIC_MEDUSA_URL`
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
- `NEXT_PUBLIC_PAYPAL_CLIENT_ID`

## Payment Configuration

### Stripe

1. Get API keys from https://dashboard.stripe.com/apikeys
2. Set up webhook endpoint: `https://your-medusa-url.com/hooks/stripe`
3. Add webhook secret to environment variables
4. Enable payment methods in Stripe Dashboard

### PayPal

1. Create app at https://developer.paypal.com/dashboard/applications
2. Get Client ID and Secret
3. Configure webhook: `https://your-medusa-url.com/hooks/paypal`
4. Switch to live mode for production

## Post-Deployment

### 1. Create Strapi Admin

```bash
# Visit https://your-strapi-url.com/admin
# Create first admin user
```

### 2. Create Medusa Admin

```bash
# SSH into Medusa server
medusa user -e admin@yourdomain.com -p your_password
```

### 3. Configure CORS

Update CORS settings in:

- `apps/strapi/config/middlewares.ts`
- `apps/medusa/medusa-config.js`

Add your production URLs.

### 4. Set up SSL

Use Cloudflare or Let's Encrypt for SSL certificates.

## Monitoring

### Health Checks

- Strapi: `https://your-strapi-url.com/_health`
- Medusa: `https://your-medusa-url.com/health`
- Next.js: Built-in Vercel monitoring

### Logging

- Railway: Built-in logs
- Vercel: Function logs in dashboard
- Custom: Integrate Sentry or LogRocket

## Scaling

### Database

- Connection pooling (PgBouncer)
- Read replicas for analytics
- Regular backups

### Medusa Backend

- Horizontal scaling with load balancer
- Redis cluster for high availability
- CDN for static assets

### Storefront

- Vercel Edge Network (automatic)
- Image optimization (Next.js Image)
- ISR for product pages

## Backup Strategy

### Database Backups

**Supabase:**

- Automatic daily backups (Pro plan)
- Point-in-time recovery (Pro plan)
- Manual backups via Supabase Dashboard

**Manual backup:**

```bash
# Using Supabase CLI
supabase db dump -f backup_$(date +%Y%m%d).sql

# Or using pg_dump with Supabase connection string
pg_dump "postgresql://postgres:[PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres" > backup.sql
```

### Media Backups

Configure S3 or Cloudinary for Strapi uploads:

```bash
pnpm add @strapi/provider-upload-aws-s3
```

## Troubleshooting

### Strapi won't start

- Check DATABASE_URL format (must include password)
- Verify all APP_KEYS are set
- Ensure DATABASE_SSL=true for Supabase
- Check Supabase project is active

### Medusa errors

- Run migrations: `medusa migrations run`
- Check Redis connection
- Verify payment provider credentials

### Next.js build fails

- Check environment variables
- Verify API endpoints are accessible
- Clear `.next` cache

## Cost Optimization

### Recommended Stack (Low Cost)

- **Strapi**: Railway ($5/month)
- **Medusa**: Railway ($5/month)
- **Next.js**: Vercel (Free tier)
- **Supabase**: Free tier (500MB DB, 2GB bandwidth)
- **Redis**: Upstash (Free tier - 10K commands/day)

**Total**: ~$10/month (or FREE on free tiers for low traffic)

### High Traffic Stack

- **Strapi**: VPS (DigitalOcean $12/month)
- **Medusa**: VPS (DigitalOcean $24/month)
- **Next.js**: Vercel Pro ($20/month)
- **Supabase**: Pro ($25/month - 8GB DB, 50GB bandwidth)
- **Redis**: Upstash Pro ($10/month)
- **CDN**: Cloudflare (Free)

**Total**: ~$90-100/month

## Security Checklist

- [ ] Environment variables secured
- [ ] CORS properly configured
- [ ] Rate limiting enabled
- [ ] SSL certificates active
- [ ] Database backups automated
- [ ] Admin panels password-protected
- [ ] Webhook secrets configured
- [ ] API tokens rotated regularly
- [ ] Security headers configured
- [ ] Dependencies updated

## Performance Optimization

### Strapi

- Enable caching
- Optimize media queries
- Use CDN for uploads

### Medusa

- Redis caching
- Database indexing
- Connection pooling

### Next.js

- ISR for product pages
- Image optimization
- Code splitting
- Edge caching

## Maintenance

### Regular Tasks

**Weekly:**

- Monitor error logs
- Check performance metrics
- Review security alerts

**Monthly:**

- Update dependencies
- Database maintenance
- Backup verification

**Quarterly:**

- Security audit
- Performance review
- Cost optimization
