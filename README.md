# Ali.Ads — Meta Ads & Social Media Expert Portfolio (MERN)

A full MERN-stack rebuild of the red/black "Ali.ecom" branded portfolio: React (Vite) on the
frontend, Express + MongoDB (Mongoose) on the backend. Case studies, testimonials and homepage
stats are served from the database; the contact form posts real leads into MongoDB.

```
portfolio-mern/
├── client/          React + Vite frontend
│   └── src/
│       ├── api/client.js       axios instance (reads VITE_API_URL)
│       ├── assets/portrait.jpg
│       └── components/         Navbar, Hero, Services, Results, Platforms,
│                                Portfolio, Testimonials, CTA, Footer
└── server/          Express + MongoDB backend
    ├── config/db.js
    ├── models/      CaseStudy, Testimonial, Stat, Contact
    ├── controllers/
    ├── routes/      /api/case-studies, /api/testimonials, /api/stats, /api/contact
    ├── seed.js       populates demo data
    └── server.js
```

## 1. Prerequisites

- Node.js 18+
- A MongoDB connection string — either:
  - local MongoDB (`mongodb://127.0.0.1:27017/ali_ads_portfolio`), or
  - a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster

## 2. Backend setup

```bash
cd server
npm install
cp .env.example .env      # then edit MONGO_URI if needed
npm run seed               # loads demo case studies / testimonials / stats
npm run dev                 # starts on http://localhost:5000
```

## 3. Frontend setup

Open a second terminal:

```bash
cd client
npm install
cp .env.example .env       # VITE_API_URL=http://localhost:5000/api
npm run dev                 # starts on http://localhost:5173
```

Visit `http://localhost:5173`. The homepage stats, case studies, and testimonials load live
from your MongoDB via the Express API. If the backend isn't running, the page still renders
using built-in fallback data, so the frontend never breaks on its own.

## 4. What's dynamic vs. static

| Section        | Source                                   |
|-----------------|-------------------------------------------|
| Hero            | Static (photo + copy live in `Hero.jsx`) |
| Services        | Static (edit array in `Services.jsx`)    |
| Results band    | `GET /api/stats`                          |
| Portfolio cards | `GET /api/case-studies`                   |
| Testimonials    | `GET /api/testimonials`                   |
| Contact form    | `POST /api/contact` → saved in MongoDB    |

To add/edit case studies or testimonials, either re-run/edit `seed.js`, or `POST` new
documents straight to `/api/case-studies` or `/api/testimonials` (e.g. with Postman/Thunder
Client) — there's no admin UI yet, that'd be a natural next step.

## 5. Production build

```bash
cd client
npm run build          # outputs client/dist
```
Serve `client/dist` with any static host (or have Express serve it) and point
`VITE_API_URL` at your deployed API URL before building.

## 6. Notes

- CORS on the server is locked to `CLIENT_ORIGIN` (defaults to `http://localhost:5173`) —
  update this in `.env` for your deployed frontend URL.
- `GET /api/contact` (list of leads) has no auth — add middleware before deploying publicly.
- Swap the hero photo by replacing `client/src/assets/portrait.jpg`.
