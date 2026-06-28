# Architecture

## Product Positioning

B Web Solutions is positioned as a Digital Transformation Engineering Company. The website is structured to communicate four things quickly:

- who the company serves: ambitious businesses, schools, institutions, and founders
- what it builds: websites, platforms, business operating systems, AI automation, SaaS, and institutional systems
- why it is different: product systems thinking, engineering discipline, and operations-first delivery
- how visitors convert: strategy session, proposal request, contact enquiry, newsletter subscription

## Application Stack

- Next.js App Router
- TypeScript
- Tailwind CSS v4
- shadcn-style local UI primitives
- Framer Motion for limited client-side motion
- Lucide icons
- MongoDB for production lead storage
- Optional Resend email notifications
- Optional webhook forwarding

## Routing

Public pages live in `src/app`:

- `/`
- `/about`
- `/services`
- `/industries`
- `/products`
- `/case-studies`
- `/insights`
- `/contact`
- `/book`
- `/proposal-request`
- `/thank-you`

API routes:

- `POST /api/contact`
- `POST /api/booking`
- `POST /api/proposal`
- `POST /api/newsletter`

## Data Flow

Lead forms submit JSON to API routes. The route handler:

1. applies rate limiting
2. parses JSON
3. normalizes input
4. validates required fields
5. rejects honeypot spam
6. stores the submission in MongoDB when configured
7. falls back to `.data/leads.jsonl` in local development
8. sends optional Resend/admin notification
9. forwards optional webhook payload
10. returns success metadata and redirect URL

## Storage

Production storage is MongoDB:

- `MONGODB_URI`
- `MONGODB_DB`
- `MONGODB_LEADS_COLLECTION`

The Mongo client is initialized lazily in `src/lib/mongodb.ts` so static builds do not require runtime credentials.

## Security Posture

- no secrets are hardcoded
- form routes validate on the server
- honeypot fields reject basic bots
- in-memory rate limiting slows abuse
- MongoDB is only initialized at request time
- local fallback lead data is ignored by git

## SEO

SEO is implemented through route metadata, sitemap, robots, Organization schema, and FAQ schema.

## Performance

The homepage is intentionally shortened. Visuals are local assets loaded through `next/image`; unnecessary interactive sections were removed from the production path.
