# TaskFlow

TaskFlow is a focused task-management dashboard built with the MERN stack. It helps an individual or small team capture work, prioritize it, track progress, and close completed tasks without the overhead of a large project-management product.

## Problem statement

Small teams often lose visibility when tasks live across notes, chat messages, and spreadsheets. TaskFlow provides one simple workspace for creating, finding, prioritizing, updating, and completing tasks.

## Features

- Create, read, update, and delete tasks.
- Track task status: Todo, In Progress, and Completed.
- Set Low, Medium, or High priority.
- Add descriptions and due dates.
- Search by task title.
- Filter by status and priority.
- Dashboard counts for total, todo, in-progress, and completed work.
- Server-side validation with useful error responses.
- Loading, empty, success, and failure states in the React UI.
- Accessible labels, focus states, keyboard-friendly controls, responsive layout, and reduced-motion support.
- Automated API tests for health checks, creation, validation, filtering, updates, deletion, and repeated deletion.

## Technology

- React 18 with Vite
- Node.js and Express.js
- MongoDB with Mongoose
- Jest, Supertest, and MongoDB Memory Server for API tests
- Plain CSS with responsive layout

## Architecture

```text
React client (Vite)
        |
        | HTTP / JSON
        v
Express API
        |
        | Mongoose
        v
MongoDB
```

The client keeps API calls in `client/src/services/taskApi.js`. The server separates routes, controllers, model definitions, validation, database configuration, and error-handling middleware.

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Confirm the service is running |
| GET | `/api/tasks` | List tasks; accepts `status`, `priority`, and `search` query parameters |
| GET | `/api/tasks/:id` | Get one task |
| POST | `/api/tasks` | Create a task |
| PATCH | `/api/tasks/:id` | Update selected task fields |
| DELETE | `/api/tasks/:id` | Delete a task |

## Prerequisites

- Node.js 18 or newer
- npm
- MongoDB locally or a MongoDB Atlas database

## Installation

```bash
git clone https://github.com/SamikshaKitey15/taskflow-mern.git
cd taskflow-mern
npm run install:all
```

Copy `.env.example` to `server/.env` and set `MONGODB_URI`:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/taskflow
CLIENT_URL=http://localhost:5173
```

## Run locally

Start both applications from the project root:

```bash
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173). The API runs at [http://localhost:5000](http://localhost:5000).

To run them independently:

```bash
npm run server:dev
npm run client:dev
```

## Testing

The API test suite uses an isolated MongoDB Memory Server instance:

```bash
npm test
```

The production frontend build can be checked with:

```bash
npm run build
```

## Major workflow tested

1. Open the dashboard.
2. Create a valid task.
3. Confirm the task is persisted in MongoDB.
4. Change its status.
5. Search and filter tasks.
6. Edit task details.
7. Delete the task.
8. Confirm invalid input and missing records produce clear errors.

## Short demonstration

Run `npm run dev`, open `http://localhost:5173`, and demonstrate the following sequence: create a task, edit its title or description, change its status, search and filter the task list, submit a short title to see validation feedback, then delete the task. Refresh the page after creation to show that the task is loaded from MongoDB rather than browser-only state.

## Code0 development experience

Code0 was used as an engineering assistant inside VS Code for repository understanding, API and validation review, accessibility improvements, regression-test planning, and final maintainability review. The actual activities, independent verification, and outcomes are documented in [`docs/CODE0_USAGE.md`](docs/CODE0_USAGE.md).

## Known limitations

- The current version is single-user and does not include authentication or team permissions.
- Tasks do not yet support labels, comments, file attachments, or notifications.
- Deployment configuration depends on the selected hosting provider and MongoDB Atlas environment.

## Future improvements

- Add user authentication and role-based access.
- Add team workspaces and task ownership.
- Add labels, comments, and activity history.
- Add due-date reminders and drag-and-drop board view.
