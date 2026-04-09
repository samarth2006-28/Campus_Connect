# CampusConnect

CampusConnect is a full-stack campus community platform for students to share updates, discover events, post and recover lost items, join study groups, exchange messages, and manage profiles from a single web experience.

This repository contains a React frontend and an Express + MongoDB backend with modular APIs for each feature area.

## Ownership and Contributor Information

- **Project Owner:** Samarth A
- **Primary and Only Contributor:** Samarth A

## Table of Contents

- [Project Highlights](#project-highlights)
- [Core Modules](#core-modules)
- [Tech Stack](#tech-stack)
- [Repository Structure](#repository-structure)
- [How the App Works](#how-the-app-works)
- [Environment Configuration](#environment-configuration)
- [Local Development Setup](#local-development-setup)
- [API Overview](#api-overview)
- [Current Behavior Notes](#current-behavior-notes)
- [Troubleshooting](#troubleshooting)
- [Future Improvements](#future-improvements)

## Project Highlights

- Unified campus communication experience across feed, events, study circles, and direct messages.
- Clean API separation by domain (`posts`, `events`, `lostfound`, `studygroups`, `messages`, `users`, `admin`).
- MongoDB document models for flexible community-driven content.
- Frontend routing for smooth navigation between all modules.
- Admin dashboard endpoint for platform-level statistics.

## Core Modules

### 1) Feed
- Create social posts for campus announcements or updates.
- Like posts and add comments.
- Delete posts when no longer needed.

### 2) Events
- Publish campus events with title, timing, and details.
- Join events as an attendee.
- Remove outdated or canceled events.

### 3) Lost and Found
- Post lost item alerts or found-item notices.
- Mark entries as resolved once the item is returned.
- Keep listings clean by deleting completed entries.

### 4) Study Groups
- Create topic-specific or subject-specific study groups.
- Join active groups from the listing.
- Manage old groups by removing inactive records.

### 5) Messages
- Send direct messages between users.
- Load conversations between two users.

### 6) User Profiles
- Fetch user directory and individual user details.
- Update profile fields from the profile page.

### 7) Admin Dashboard
- Retrieve summary statistics to monitor platform activity.

## Tech Stack

### Frontend
- React
- React Router
- Axios
- CSS modules/pages styling

### Backend
- Node.js
- Express.js
- Mongoose
- CORS
- dotenv

### Database
- MongoDB (local or Atlas)

## Repository Structure

```text
webtech/
  backend/
    config/
    models/
    routes/
    server.js
    package.json
  frontend/
    public/
    src/
      components/
      pages/
      services/
      App.js
      index.js
    package.json
  MONGODB_SETUP.md
  setup-mongodb.ps1
  README.md
```

## How the App Works

1. The frontend runs on `http://localhost:3000` by default.
2. The React app calls backend APIs through `frontend/src/services/api.js`.
3. The backend listens on port `5000` by default and serves REST APIs under `/api/*`.
4. Data is persisted in MongoDB using Mongoose models.
5. The app currently uses a default demo user in the frontend (no authentication flow yet).

## Environment Configuration

### Backend (`backend/.env`)

```env
MONGODB_URI=mongodb://localhost:27017/campusconnect
PORT=5000
```

### Frontend (`frontend/.env`)

```env
REACT_APP_API_URL=http://localhost:5000/api
```

If environment files are missing, safe local defaults are already used in code.

## Local Development Setup

### Prerequisites
- Node.js 18+ recommended
- npm
- MongoDB (local service or Atlas connection string)

### Step 1: Backend setup

```powershell
cd backend
npm install
```

Create `backend/.env` (see config section above), then run:

```powershell
npm run dev
```

or:

```powershell
npm start
```

### Step 2: Frontend setup

Open a second terminal:

```powershell
cd frontend
npm install
npm start
```

### Step 3: Verify

- Backend health check: browse `http://localhost:5000/api/posts` (should return JSON)
- Frontend: browse `http://localhost:3000`

## API Overview

Base URL:

```text
http://localhost:5000/api
```

### Posts
- `GET /posts`
- `POST /posts`
- `PUT /posts/:id/like`
- `POST /posts/:id/comments`
- `DELETE /posts/:id`

### Events
- `GET /events`
- `POST /events`
- `PUT /events/:id/join`
- `DELETE /events/:id`

### Lost and Found
- `GET /lostfound`
- `POST /lostfound`
- `PUT /lostfound/:id/resolve`
- `DELETE /lostfound/:id`

### Study Groups
- `GET /studygroups`
- `POST /studygroups`
- `PUT /studygroups/:id/join`
- `DELETE /studygroups/:id`

### Messages
- `GET /messages/:userId/:otherUserId`
- `POST /messages`

### Users
- `GET /users`
- `GET /users/:id`
- `PUT /users/:id`

### Admin
- `GET /admin/stats`

## Current Behavior Notes

- Authentication is not enabled yet.
- The frontend sets a default demo user in `App.js` to keep all modules testable during development.
- This makes the project ideal for rapid prototyping and UI/API iteration.

## Troubleshooting

- **MongoDB connection error:** verify `MONGODB_URI` and ensure MongoDB service or Atlas access is valid.
- **CORS/API errors:** confirm backend is running on port `5000` and frontend API URL is correct.
- **Frontend blank screen:** check browser console and terminal for compile/runtime errors.
- **`npm` command issues:** use latest npm and reinstall dependencies with a clean `node_modules` if required.

## Future Improvements

- Add authentication and role-based authorization.
- Add input validation and stricter error handling across all routes.
- Add pagination and filtering for feed/event/group modules.
- Add unit and integration test suites for backend and frontend.
- Add deployment-ready configuration for production environments.

