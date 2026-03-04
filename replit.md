# Lunora Global Antiques

A luxury antiques e-commerce website inspired by M.S. Rau Antiques. Features a curated collection of exceptional antiques spanning centuries of craftsmanship.

## Architecture

- **Frontend**: React SPA with Tailwind CSS, wouter routing, TanStack Query
- **Backend**: Express.js REST API
- **Database**: PostgreSQL with Drizzle ORM
- **UI Components**: Shadcn/ui component library

## Project Structure

```
client/src/
  App.tsx              - Main app with routing (10 routes)
  components/
    Header.tsx         - Site header with top bar (phone, location), logo, nav, search
    Footer.tsx         - Site footer with "Rare Antiques" description, shop/help/location/newsletter columns, back-to-top, social links
    ProductCard.tsx    - Product card (grid/list views) with real images
    FilterSidebar.tsx  - Collection filter sidebar
  lib/
    categories.ts      - Shared category icons, colors, and defaults
  pages/
    home.tsx           - Home page with hero, categories, featured highlight images, featured products, about, trust badges
    collection.tsx     - Collection page with filters, grid/list, pagination
    product.tsx        - Product detail page with image, specs, related
    about.tsx          - Our Story / About page
    faq.tsx            - FAQ page with accordion
    shipping.tsx       - Shipping & Returns page
    terms.tsx          - Terms & Conditions page
    privacy.tsx        - Privacy Policy page
    contact.tsx        - Contact Us page with form, address, map link
    authenticity.tsx   - Authenticity Guarantee page

server/
  index.ts             - Express server entry
  routes.ts            - API routes
  storage.ts           - Database storage layer (IStorage)
  seed.ts              - Seed data (30 antique products with images)
  db.ts                - Database connection

shared/
  schema.ts            - Drizzle schema (users, products)
```

## Key Features

- Collection page with multi-filter sidebar (Category, Period, Maker, Material, Origin, Style, Product Type, Price)
- Sort functionality (Featured, Price, A-Z, Newest)
- Pagination (24/30/36 items per page)
- Grid/List view toggle
- Product detail pages with specifications and related products
- AI-generated product images for all 30 items
- Search functionality
- Mobile responsive design with hamburger menu
- URL-based filter state
- "Rare Antiques & Fine Art" description section with Show More/Less toggle
- Back-to-top button in footer
- Content pages: About, FAQ, Shipping, Terms, Privacy, Contact, Authenticity

## Contact Info

- Phone: 256 273-1013
- Email: eli@courtstawar.com
- Address: 132-136 Sunrise Highway, Freeport, NY 11520
- Hours: Monday — Saturday, 9:00AM — 5:15PM

## Routes

- `/` - Home page
- `/collections/antiques` - Collection with filters
- `/products/:slug` - Product detail
- `/about` - About / Our Story
- `/faq` - FAQ
- `/shipping` - Shipping & Returns
- `/terms` - Terms & Conditions
- `/privacy` - Privacy Policy
- `/contact` - Contact Us
- `/authenticity` - Authenticity Guarantee

## API Endpoints

- `GET /api/products` - List products with filters, pagination, sorting
- `GET /api/products/:slug` - Get single product by slug
- `GET /api/filters` - Get available filter options
- `GET /api/featured` - Get featured products

## Database

- PostgreSQL via DATABASE_URL
- Schema managed with Drizzle ORM
- Push schema: `npm run db:push`
- 1,152 total products across 9 categories (30 hand-crafted + 1,122 generated)
- 30 hand-crafted products use local AI-generated images at `/images/products/slug.png`
- 1,122 generated products use picsum.photos with deterministic seeds: `https://picsum.photos/seed/{slug}/600/600`
- Each generated product has a unique image based on its slug (always loads, no broken images)
- Featured highlight images in `client/public/images/featured/`
- ProductCard and product detail page have `onError` fallback to category gradient+icon
- Seed data includes image paths; re-seed logic checks count, empty images, and stale Unsplash URLs

## Color Theme

- Primary: Deep navy (#1e2a42)
- Accent: Warm gold
- Typography: Playfair Display (serif headings), Open Sans (body)
