# NobleOak Partners Campaign Page

## Stack

- Frontend: Vite, React, TypeScript, Tailwind CSS, shadcn/ui
- Backend: Node.js, Express, TypeScript, SQLite
- Shared contracts: Zod schemas and TypeScript types in `packages/shared`

## Setup

```bash
npm install
npm run dev
```

The root dev command builds shared contracts first, then starts:

- API: `http://localhost:4000`
- Frontend: `http://localhost:5173`

Useful commands:

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

## Environment

The backend works without an `.env` file. Optional values:

```bash
PORT=4000
DB_FILE=data/nobleoak.sqlite
CORS_ORIGIN=http://localhost:5173
```

The frontend can point at a different API with:

```bash
VITE_API_BASE_URL=http://localhost:4000/api
```

## Content Model

The landing page is stored in SQLite as a `pages` row with ordered `sections`.
Each section has a stable `type`, `sort_order`, and `payload_json`.

Current section types:

- `hero`: headline, subheading, optional eyebrow
- `serviceList`: title, intro, service items
- `cta`: text, button label, target section id
- `leadForm`: title, intro, submit label, success message

This keeps the backend schema stable as marketing needs evolve. A new content
section usually means adding a new section type and renderer, not redesigning the
database.

## API

### `GET /api/health`

Returns a simple health response.

```json
{ "status": "ok" }
```

### `GET /api/pages/:slug`

Returns a landing page with sections sorted by `sortOrder`.

```bash
curl http://localhost:4000/api/pages/campaign
```

### `POST /api/leads`

Validates and stores a lead submission.

```bash
curl -X POST http://localhost:4000/api/leads \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Avery Stone",
    "email": "avery@example.com",
    "message": "I would like to discuss succession planning options.",
    "sourceSlug": "campaign"
  }'
```

Successful response:

```json
{
  "id": "generated-lead-id",
  "message": "Lead submitted successfully."
}
```

## Architecture

The backend is:

- `src/db` owns SQLite connection, migrations, and seed content.
- `src/modules/pages` fetches and validates page content.
- `src/modules/leads` validates and stores submissions.
- `src/http` wires Express, CORS, routes, and error handling.

The frontend fetches the page from the API and renders sections through a
`SectionRenderer`. Each section component only knows its own payload shape. Lead
form validation uses the same Zod schema as the backend.

## Some Notes

- There is no authentication, spam protection, email notification, or analytics.
- The content model is flexible, but adding a completely new section type still
  requires a frontend renderer.
- Error handling is clear but intentionally simple.

## Improvements With More Time

- Add an admin editor for page sections.
- Add email/CRM integration after lead submission.
- Add analytics events for CTA clicks and form conversion.
- Add rate limiting and spam protection.
- Add deployment configuration and environment-specific database setup.

## AI Usage

Codex was used only to help write this README, write test cases, and create the
text/content for the landing page. The application structure, implementation
decisions, and final review were made by me.
