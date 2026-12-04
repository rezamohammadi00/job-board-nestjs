# Job Board API

NestJS backend for the Job Board app.

## Prerequisites

- Node.js 20+
- Docker & Docker Compose

## Getting Started

**1. Install dependencies**

```bash
pnpm i
```

**2. Set up environment variables**

```bash
cp .env.example .env
```

Example `.env`:

```env
DATABASE_URL=postgresql://job_board:job_board_dev@localhost:5432/developer_job_board
PORT=3000
```

**3. Start the database**

```bash
docker compose up -d
```

**4. Run the app in development mode**

```bash
npm run start:dev
```

The API is now running at http://localhost:3000 with hot reload enabled.
