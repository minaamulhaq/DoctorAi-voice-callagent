# DoctorAI

Full-stack doctor workflow app with:
- **Backend**: Node.js + Express + MongoDB APIs (authentication, profile, appointments)
- **Frontend**: Next.js app for doctor signup/login, profile setup, and appointment views

## Project Structure

```text
doctorai/
├── backend/
└── frotend/
```

> Note: the frontend folder is currently named `frotend` in this repo.

## Tech Stack

### Backend (`backend`)
- Express 5
- Mongoose
- JWT authentication
- Cookie-based auth flow
- CORS with allowed origins

### Frontend (`frotend`)
- Next.js 16 (App Router)
- React 19
- TypeScript
- Axios
- Tailwind CSS

## Prerequisites

- Node.js 18+ (recommended: latest LTS)
- npm
- MongoDB instance (local or cloud)

## Environment Variables

### 1) Backend env file
Create: `backend/.env`

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017
JWT_SECRET=your_jwt_secret
JWT_REFRESH_SECRET=your_refresh_secret
FRONTEND_URL=http://localhost:3000
NODE_ENV=development
```

The app connects to MongoDB using:
- `${MONGO_URI}/dotorai`

### 2) Frontend env file
Create: `frotend/.env.local`

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1
```

## Install Dependencies

From project root:

```bash
cd backend
npm install

cd ../frotend
npm install
```

## Run in Development

Open two terminals from project root.

### Terminal 1: Backend

```bash
cd backend
npm run dev
```

Backend base URL:
- `http://localhost:5000`

### Terminal 2: Frontend

```bash
cd frotend
npm run dev
```

Frontend URL:
- `http://localhost:3000`

## API Base & Main Routes

Base path:
- `/api/v1`

Main groups:
- `/doctor` → signup, login, logout, refresh-token, me, update-password
- `/user` → setup/update profile, profile fetch, timetable
- `/appointment` → book, cancel, patient list, doctor list

## Quick Smoke Check

1. Start backend and frontend.
2. Open `http://localhost:3000`.
3. Create account from signup page.
4. Login and complete doctor setup/profile.
5. Open appointments page and verify API calls succeed.

## Scripts

### Backend
- `npm run dev` → starts server with watch mode (`src/index.js`)

### Frontend
- `npm run dev` → Next.js dev server
- `npm run build` → production build
- `npm run start` → run production server
- `npm run lint` → ESLint
