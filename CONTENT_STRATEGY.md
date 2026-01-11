# Content Management Strategy

## Content Model

### Product Data Split

**Medusa (Commerce Data)**

- Product title
- SKU
- Price
- Variants (size, color)
- Inventory quantity
- Weight
- Product handle

**Strapi (Marketing Content)**

- Fit type (regular/oversized)
- Fabric description
- Care instructions
- Lifestyle images
- Product features
- Size guide reference
- SEO metadata

### Linking Strategy

Products are linked via `medusaProductId` field in Strapi:

```json
{
  "medusaProductId": "prod_01HXXX",
  "fitType": "oversized",
  "fabricDescription": "100% organic cotton...",
  "lifestyleImages": [...]
}
```

## Client Workflow

### Adding a New Product

1. **Create in Medusa Admin**

   - Add product with title, price
   - Create variants (sizes, colors)
   - Set inventory levels
   - Upload product images

2. **Add Marketing Content in Strapi**

   - Create new Product Content entry
   - Enter Medusa Product ID
   - Add fit type, fabric details
   - Upload lifestyle images
   - Configure SEO metadata

3. **Publish**
   - Content appears on storefront automatically
   - No code deployment needed

### Updating Homepage

1. **Login to Strapi Admin**
2. **Navigate to Homepage**
3. **Add/Remove/Reorder Blocks**

   - Hero banner
   - Featured products
   - Promo banner
   - Testimonials
   - Newsletter

4. **Publish Changes**
   - Changes live within 60 seconds (ISR)

### Managing Marketing Pages

1. **Create New Page**

   - Title: "About Us"
   - Slug: "about" (auto-generated)
   - Content: Rich text editor
   - Blocks: Optional dynamic sections

2. **SEO Configuration**

   - Meta title
   - Meta description
   - OG image
   - Keywords

3. **Publish**
   - Page accessible at `/about`

## Content Types

### Homepage (Single Type)

```typescript
{
  seo: SEO,
  blocks: [
    HeroBlock,
    FeaturedProductsBlock,
    PromoBannerBlock,
    TestimonialsBlock,
    NewsletterBlock
  ]
}
```

### Product Content (Collection)

```typescript
{
  medusaProductId: string,
  fitType: "regular" | "oversized" | "slim" | "relaxed",
  fabricDescription: RichText,
  careInstructions: RichText,
  lifestyleImages: Media[],
  features: Feature[],
  sizeGuide: Relation<SizeGuide>,
  seo: SEO
}
```

### Size Guide (Collection)

```typescript
{
  name: string,
  description: string,
  measurements: Measurement[],
  fitGuide: RichText,
  image: Media
}
```

### Page (Collection)

```typescript
{
  title: string,
  slug: string,
  content: RichText,
  blocks: [
    TextSection,
    FAQSection,
    ImageText
  ],
  seo: SEO
}
```

## SEO Best Practices

### Product Pages

- **Title**: "{Product Name} | T-Shirt Store"
- **Description**: "{Fit type} {fabric} t-shirt. {Key features}."
- **OG Image**: Lifestyle image
- **Keywords**: "t-shirt, {fit type}, {color}, {fabric}"

### Marketing Pages

- **Title**: Descriptive, under 60 chars
- **Description**: Compelling, under 160 chars
- **OG Image**: Brand image
- **Canonical URL**: Set if duplicate content

### Homepage

- **Title**: "Premium T-Shirts | T-Shirt Store"
- **Description**: "Shop high-quality t-shirts in regular and oversized fits. Free shipping over $50."
- **OG Image**: Hero image

## Image Guidelines

### Product Images

- **Format**: JPEG/WebP
- **Size**: 1200x1200px
- **Background**: White or transparent
- **Quantity**: 3-5 per product

### Lifestyle Images

- **Format**: JPEG/WebP
- **Size**: 1600x1200px
- **Style**: Consistent lighting and mood
- **Quantity**: 2-4 per product

### Hero Images

- **Format**: JPEG/WebP
- **Size**: 1920x1080px
- **File size**: < 500KB
- **Optimization**: Required

## Content Permissions

### Admin Role

- Full access to all content
- Can publish/unpublish
- Can delete content
- Can manage users

### Editor Role

- Create/edit content
- Cannot publish
- Cannot delete
- Cannot manage users

### Contributor Role

- Create draft content
- Cannot edit others' content
- Cannot publish
- Cannot delete

## Content Workflow

### Draft → Review → Publish

1. **Draft**: Content created but not visible
2. **Review**: Submitted for approval
3. **Publish**: Live on storefront

### Scheduling (Optional)

- Schedule publish date/time
- Auto-publish at specified time
- Useful for campaigns

## Multi-Brand Strategy

### Reusability

Same codebase can power multiple brands:

1. **Deploy separate instances**

   - brand1.com (Strapi + Medusa + Next.js)
   - brand2.com (Strapi + Medusa + Next.js)

2. **Customize per brand**

   - Different content in Strapi
   - Different products in Medusa
   - Same code, different data

3. **Shared components**
   - Reuse all React components
   - Reuse all Strapi schemas
   - Reuse all Medusa config

### Brand Differentiation

- Logo (Strapi media)
- Colors (Tailwind config)
- Typography (Next.js fonts)
- Content tone (Strapi content)

## Content Migration

### From Shopify

1. Export products CSV
2. Import to Medusa via API
3. Manually add marketing content in Strapi

### From WordPress

1. Export posts/pages
2. Import to Strapi via API
3. Map content types

### From Custom CMS

1. Write migration script
2. Map data to Strapi schemas
3. Bulk import via API

## Content Backup

### Automated Backups

- Daily PostgreSQL dumps
- Media files to S3
- Version control for code

### Manual Backups

- Export Strapi content (JSON)
- Export Medusa data (CSV)
- Store in secure location

## Performance Optimization

### Content Delivery

- CDN for images (Cloudinary)
- Lazy loading for images
- WebP format with JPEG fallback
- Responsive images

### API Optimization

- Populate only needed relations
- Limit query results
- Cache frequently accessed content
- Use ISR for product pages

## Localization (Future)

### Multi-Language Support

- Strapi i18n plugin
- Locale-specific content
- Language switcher in UI
- Translated URLs

### Multi-Currency

- Medusa regions
- Currency conversion
- Locale-specific pricing
- Tax calculations

## Analytics Integration

### Track Content Performance

- Page views per product
- Time on page
- Bounce rate
- Conversion rate

### A/B Testing

- Test different hero images
- Test CTA copy
- Test product descriptions
- Measure impact

## Content Guidelines

### Writing Style

- Clear and concise
- Benefit-focused
- Active voice
- Scannable (bullets, headings)

### Tone

- Friendly but professional
- Authentic
- Confident
- Inclusive

### Product Descriptions

- Lead with benefits
- Include specifications
- Address common questions
- Use sensory language

### Call-to-Actions

- Action-oriented verbs
- Create urgency
- Clear value proposition
- Prominent placement
