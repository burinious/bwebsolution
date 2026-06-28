# B Web Solutions

Production website for B Web Solutions, a Digital Transformation Engineering Company.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment Variables

Create `.env.local` for production integrations:

```bash
MONGODB_URI="mongodb+srv://USER:PASSWORD@cluster.mongodb.net/?retryWrites=true&w=majority"
MONGODB_DB="bwebsolutions"
MONGODB_LEADS_COLLECTION="leads"

RESEND_API_KEY=""
ADMIN_EMAIL=""
RESEND_FROM="B Web Solutions <hello@yourdomain.com>"

LEAD_WEBHOOK_URL=""
```

`MONGODB_URI` is required for production lead storage. If it is not set, submissions fall back to local `.data/leads.jsonl` during development.

## Lead Capture

The site includes production API routes for:

- `POST /api/contact`
- `POST /api/booking`
- `POST /api/proposal`
- `POST /api/newsletter`

Each route includes server-side validation, honeypot spam protection, in-memory rate limiting, MongoDB storage, optional Resend admin notifications, and optional webhook forwarding.

## Verification

```bash
npm run lint
npm run build
```
