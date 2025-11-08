# RoutineBreaker Starter

## Quick start
1) Install pnpm and deps
```bash
pnpm install
```

2) Start Postgres (Docker) and create DB
```bash
docker run --name rb-pg -e POSTGRES_PASSWORD=postgres -p 5432:5432 -d postgres:16
createdb -h localhost -U postgres routinebreaker
```

3) Configure env & migrate
```bash
cp .env.example .env
cd apps/api
pnpm prisma:gen
pnpm prisma:migrate --name init
```

4) Run services
```bash
pnpm dev:api   # http://localhost:4000
pnpm dev:web   # http://localhost:3000
```

## What’s included
- Next.js web client with Discover/Match/Itinerary pages
- Express API with mock endpoints
- Prisma schema for Users & Activities

## Next steps
- Hook Prisma into endpoints
- Add auth (NextAuth) and sessions
- Integrate Google Places/Directions, Eventbrite, Uber/Lyft deep links
- Add recommendation service and OpenSearch
