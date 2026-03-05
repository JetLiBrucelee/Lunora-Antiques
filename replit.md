# Courtstawar Global Antiques

A luxury antiques e-commerce website inspired by M.S. Rau Antiques. Features a curated collection of exceptional antiques spanning centuries of craftsmanship.

## Architecture

- **Frontend**: React SPA with Tailwind CSS, wouter routing, TanStack Query
- **Backend**: Express.js REST API
- **Database**: PostgreSQL with Drizzle ORM
- **UI Components**: Shadcn/ui component library
- **AI**: OpenAI (via Replit AI Integrations) for product image analysis

## Project Structure

```
client/src/
  App.tsx              - Main app with routing (14 routes including admin)
  components/
    Header.tsx         - Site header with top bar (phone, location), logo, nav, search
    Footer.tsx         - Site footer with "Rare Antiques" description, shop/help/location/newsletter columns, back-to-top, social links
    ProductCard.tsx    - Product card (grid/list views) with real images
    FilterSidebar.tsx  - Collection filter sidebar
  hooks/
    use-admin.ts       - Admin auth hook (login/logout/session)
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
    admin/
      login.tsx        - Admin login page
      dashboard.tsx    - Admin dashboard with stats + product management
      product-form.tsx - Add/edit product with AI image analysis

server/
  index.ts             - Express server entry (with session middleware)
  routes.ts            - API routes (public + admin CRUD + AI analysis)
  storage.ts           - Database storage layer (IStorage with full CRUD)
  ai.ts                - AI product image analysis (OpenAI GPT-4o Vision)
  seed.ts              - Seed data (1,152 antique products with images)
  db.ts                - Database connection
  resend.ts            - Resend email client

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

## Admin Dashboard

- **Login**: `/admin/login` — email: eli@courtstawar.com, password: Admin1122
- **Dashboard**: `/admin` — stats overview (total products, categories, featured, in stock), category breakdown chart
- **Products Management**: Product table with search, pagination, edit/delete actions
- **Add/Edit Product**: `/admin/products/new` or `/admin/products/:id/edit`
  - Image upload via drag & drop or file picker
  - AI-powered auto-fill: upload image → "Analyze with AI" → auto-generates name, description, category, period, maker, material, origin, style, productType, dimensions, suggested price
  - All fields editable before saving
  - Auto-generated slug and item number
  - Featured/In Stock toggles
- **Session-based auth**: express-session with memorystore, SESSION_SECRET env var
- **Image uploads**: saved to `client/public/images/uploads/`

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
- `/admin/login` - Admin login
- `/admin` - Admin dashboard
- `/admin/products/new` - Add new product
- `/admin/products/:id/edit` - Edit product

## API Endpoints

### Public
- `GET /api/products` - List products with filters, pagination, sorting
- `GET /api/products/:slug` - Get single product by slug
- `GET /api/filters` - Get available filter options
- `GET /api/featured` - Get featured products
- `POST /api/inquire` - Send product inquiry email
- `POST /api/contact` - Send contact form message

### Admin (protected by session auth)
- `POST /api/admin/login` - Authenticate admin
- `POST /api/admin/logout` - End admin session
- `GET /api/admin/me` - Check auth status
- `GET /api/admin/stats` - Dashboard statistics
- `GET /api/admin/products` - List all products (admin view)
- `GET /api/admin/products/:id` - Get single product for editing
- `POST /api/admin/products` - Create new product
- `PATCH /api/admin/products/:id` - Update product
- `DELETE /api/admin/products/:id` - Delete product
- `POST /api/admin/upload` - Upload product image (multipart)
- `POST /api/admin/analyze-image` - AI image analysis

## Email

- Inquiries and contact messages sent to eli@courtstawar.com
- Uses Resend integration via `server/resend.ts` (`getUncachableResendClient()`)
- Resend connector fetches API key + from_email dynamically from Replit connectors API
- Zod validation on all form inputs; HTML escaped before email body injection

## Database

- PostgreSQL via DATABASE_URL
- Schema managed with Drizzle ORM
- Push schema: `npm run db:push`
- 1,152 total products across 9 categories (30 hand-crafted + 1,122 generated unique products)
- 30 hand-crafted seed products use local AI-generated images at `/images/products/slug.png`
- 1,122 generated products use ~160 unique product templates across 9 categories
- Images: 259 unique images (45 local + 214 rauantiques.com URLs) distributed across 9 categories (25-33 per category)
- Max image repeat: ~6x, avg ~4.4x
- Product generator in `server/product-generator.ts` uses seeded RNG for reproducible output
- Default product sort: featured first, then by ID ascending (stable pagination)
- Featured highlight images in `client/public/images/featured/`
- ProductCard and product detail page have `onError` fallback to category gradient+icon
- Seed auto-detects stale image pools (<200 unique images) or duplicate names and triggers re-seed (IMAGE_POOL_VERSION in seed.ts)

## Color Theme

- Primary: Deep navy (#1e2a42)
- Accent: Warm gold
- Typography: Playfair Display (serif headings), Open Sans (body)
