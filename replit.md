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
  App.tsx              - Main app with routing
  components/
    Header.tsx         - Site header with top bar, logo, nav
    Footer.tsx         - Site footer with newsletter, links
    ProductCard.tsx    - Product card (grid/list views)
    FilterSidebar.tsx  - Collection filter sidebar
  pages/
    home.tsx           - Home page with hero, categories, featured
    collection.tsx     - Collection page with filters, grid, pagination
    product.tsx        - Product detail page

server/
  index.ts             - Express server entry
  routes.ts            - API routes
  storage.ts           - Database storage layer (IStorage)
  seed.ts              - Seed data (30 antique products)
  db.ts                - Database connection

shared/
  schema.ts            - Drizzle schema (users, products)
```

## Key Features

- Collection page with multi-filter sidebar (Category, Period, Maker, Material, Origin, Style, Product Type, Price)
- Sort functionality (Featured, Price, A-Z, Newest)
- Pagination (24/30/36 items per page)
- Grid/List view toggle
- Product detail pages with specifications
- Search functionality
- Mobile responsive design
- URL-based filter state

## API Endpoints

- `GET /api/products` - List products with filters, pagination, sorting
- `GET /api/products/:slug` - Get single product by slug
- `GET /api/filters` - Get available filter options
- `GET /api/featured` - Get featured products

## Database

- PostgreSQL via DATABASE_URL
- Schema managed with Drizzle ORM
- Push schema: `npm run db:push`
- 30 seeded antique products across 9 categories

## Color Theme

- Primary: Deep navy (#1e2a42)
- Accent: Warm gold
- Typography: Playfair Display (serif headings), Open Sans (body)
