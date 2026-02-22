# Task Dashboard API

Node.js Express backend with JWT auth and MongoDB.

## Setup

1. Copy `.env.example` to `.env` and set your values:
   ```
   cp .env.example .env
   ```

2. Install dependencies (if needed):
   ```
   npm install
   ```

3. Ensure MongoDB is running locally or update `MONGODB_URI` in `.env`.

## Run

- `npm start` - Start server
- `npm run dev` - Start with file watching

## API Endpoints

### Health
- `GET /api/health` - Health check (status, DB, uptime)

### Auth
- `POST /api/auth/register` - Register (body: `email`, `password`, `name?`)
- `POST /api/auth/login` - Login (body: `email`, `password`)
- `GET /api/auth/me` - Current user (Auth: Bearer token)

### Tasks (Auth required)
- `GET /api/tasks` - List tasks
- `GET /api/tasks/:id` - Get task
- `POST /api/tasks` - Create (body: `title`, `description?`, `status?`, `priority?`, `dueDate?`)
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

Task status: `todo` | `in-progress` | `done`  
Task priority: `low` | `medium` | `high`
