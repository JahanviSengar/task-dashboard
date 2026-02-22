# Task Dashboard

Full-stack task management app with Node.js/Express backend, MongoDB, and Next.js frontend.

## Stack

- **Backend:** Node.js, Express, MongoDB, Mongoose, JWT
- **Frontend:** Next.js, React, TailwindCSS, Axios

## Setup

### Prerequisites

- Node.js 18+
- MongoDB running locally or connection URI

### Backend

```bash
cd backend
cp .env.example .env    # Edit with your MONGODB_URI and JWT_SECRET
npm install
npm start
```

Runs on http://localhost:5000

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Runs on http://localhost:3000

## Features

- User signup/login with JWT
- Protected dashboard
- Task CRUD (create, read, update, delete)
- Task status toggle (todo → in-progress → done)
- Search and filter tasks
- Profile with logout
