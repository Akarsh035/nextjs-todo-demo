# Next.js Todo Demo

A simple full-stack Todo application built with Next.js (App Router) and TypeScript. Todos are persisted to a local JSON file (`data/todos.json`) — no database required.

## Features

- Add, complete, and delete todos
- Server-rendered initial list, client-side updates via API routes
- Todos persisted to `data/todos.json` on the server filesystem
- Clean, responsive UI (mobile-friendly)

## Tech stack

- [Next.js 14](https://nextjs.org/) (App Router)
- TypeScript
- Plain CSS (no external UI framework)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## API routes

| Method | Route              | Description            |
| ------ | ------------------ | ----------------------- |
| GET    | `/api/todos`        | List all todos          |
| POST   | `/api/todos`        | Create a todo            |
| PATCH  | `/api/todos/:id`    | Update a todo (text/completed) |
| DELETE | `/api/todos/:id`    | Delete a todo            |

## Notes

- Data is stored in `data/todos.json`. On platforms with an ephemeral/read-only filesystem (like Vercel's serverless functions), writes will not persist between deployments or across function instances — this project is intended as a demo / local-first app.
