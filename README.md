# Potluck

A lightweight email dashboard. Post updates by email — your team sees a shared, organised view of what's happening.

## How it works

- Someone sends an email to `updates@yourapp.com`
- The backend receives and parses it
- Structured emails become project update cards
- Unstructured emails appear in a simple feed
- The React dashboard shows everything in real time

## Stack

- **Backend** — Node.js + Express
- **Database** — PostgreSQL (Railway)
- **Frontend** — React (Vercel)
- **Email** — Mailgun

## Getting started

### Backend

```bash
cd backend
npm install
cp .env.example .env   # fill in your values
node index.js
```

### Frontend

```bash
cd frontend
npm install
cp .env.example .env   # fill in your values
npm start
```

## Environment variables

### backend/.env
```
DATABASE_URL=postgresql://...
JWT_SECRET=any-long-random-string
PORT=4000
FRONTEND_URL=https://your-vercel-url.vercel.app
```

### frontend/.env
```
REACT_APP_API_URL=https://your-railway-url.railway.app
```

## Deployment

| Service | Purpose |
|---------|---------|
| Railway | Backend + PostgreSQL |
| Vercel  | Frontend |
| Mailgun | Email receiving |
