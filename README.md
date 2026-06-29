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
ADMIN_API_TOKEN="replace-with-a-long-random-token"

RESEND_API_KEY=""
ADMIN_EMAIL=""
RESEND_FROM="B Web Solutions <hello@yourdomain.com>"

LEAD_WEBHOOK_URL=""
```

`MONGODB_URI` is required for production lead storage. If it is not set, submissions fall back to local `.data/leads.jsonl` during development.

### MongoDB Atlas Setup

After creating the Atlas project:

1. Create a database user with read/write access.
2. Add your current IP address to Network Access while developing locally.
3. Copy the driver connection string and place it in `.env.local` as `MONGODB_URI`.
4. Keep `MONGODB_DB="bwebsolutions"` unless you want a different database name.
5. Set `ADMIN_API_TOKEN` to a long private value for reviewing leads.

Recent submissions can be reviewed through the protected endpoint:

```bash
curl http://localhost:3000/api/admin/leads \
  -H "Authorization: Bearer YOUR_ADMIN_API_TOKEN"
```

Filter by lead type with `?type=contact`, `?type=booking`, `?type=proposal`, or `?type=newsletter`.

## Lead Capture

The site includes production API routes for:

- `POST /api/contact`
- `POST /api/booking`
- `POST /api/proposal`
- `POST /api/newsletter`

Each route includes server-side validation, honeypot spam protection, in-memory rate limiting, MongoDB storage with lead indexes, optional Resend admin notifications, and optional webhook forwarding.

## Verification

```bash
npm run lint
npm run build
```
