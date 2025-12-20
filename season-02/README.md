# DevTinder – Full Stack (Season-02)

End-to-end developer networking app with a production-style backend (Node/Express/Mongo) and a modern React frontend (Vite + Tailwind + DaisyUI). This README gives recruiters and reviewers a one-stop overview: features, architecture, setup, scripts, and quick demos.

![Landing Preview](https://via.placeholder.com/1200x600.png?text=DevTinder+Landing+Page)

## 1) What’s inside
1) **Frontend** (`dev-tinder-frontend`) – React SPA, protected routes, auth context, Tailwind/DaisyUI.
2) **Backend** (`dev-tinder-project-backend`) – Express API, JWT cookies, profile + connection workflow.
3) **Shared contract** – REST endpoints consumed by the frontend via `src/utils/api.js`.

## 2) Highlights
- Authentication with JWT in HTTP-only cookies (signup/login/logout).
- Profile lifecycle: view, edit, update password, delete account.
- Discovery feed with pagination; “Interested” / “Ignore” actions.
- Connection requests: review (accept/reject) and track accepted connections.
- Responsive UI, loading/error states, empty states, and clear UX copy.

## 3) Folder map (season-02)
```
season-02/
├─ dev-tinder-frontend/          # React + Vite app
│   ├─ src/
│   │   ├─ components/           # feature folders (auth, feed, requests, etc.)
│   │   ├─ context/              # AuthContext
│   │   ├─ pages/                # Home
│   │   ├─ utils/                # api.js (axios + withCredentials)
│   │   ├─ App.jsx, Body.jsx     # routing + layout
│   │   └─ main.jsx, index.css   # entry + global styles
│   └─ package.json, vite.config.js
│
└─ dev-tinder-project-backend/   # Express API
    ├─ src/
    │   ├─ config/               # database connection
    │   ├─ middlewares/          # auth (JWT+cookie)
    │   ├─ models/               # user, connectionRequest
    │   ├─ routes/               # auth, profile, requests, user
    │   ├─ utils/                # validation
    │   └─ app.js                # bootstrap
    └─ package.json
```

## 4) Tech stack
- **Frontend:** React 19, React Router 7, Tailwind CSS 4, DaisyUI, Axios, Vite.
- **Backend:** Node.js 20+, Express 5, MongoDB, Mongoose, JWT, bcrypt, cookie-parser, CORS.

## 5) Screens (placeholders)
- Landing / Home: ![Home](https://via.placeholder.com/900x500.png?text=Home+Page)
- Login / Signup: ![Auth](https://via.placeholder.com/900x500.png?text=Login+%2F+Signup)
- Feed (Interested / Ignore): ![Feed](https://via.placeholder.com/900x500.png?text=Feed+%26+Actions)
- Requests / Connections: ![Requests](https://via.placeholder.com/900x500.png?text=Requests+%26+Connections)
- Profile / Edit / Update Password: ![Profile](https://via.placeholder.com/900x500.png?text=Profile+Suite)

## 6) API surface (consumed by frontend)
- `POST /auth/signup` – register
- `POST /auth/login` – login (sets JWT cookie)
- `POST /auth/logout` – clear cookie
- `GET /profile/view` – current user
- `PUT /profile/edit` – update profile fields
- `PUT /profile/updatePassword` – change password
- `DELETE /profile/delete` – delete account
- `GET /user/feed?page&limit` – discovery feed
- `GET /user/requests` – pending requests
- `GET /user/connections` – accepted connections
- `POST /request/send/:status/:toUserId` – interested/ignored
- `POST /request/review/:status/:fromUserId` – accept/reject

## 7) Quickstart (local)
**Prereqs:** Node 20+, npm, MongoDB URI.

### Backend
```bash
cd dev-tinder-project-backend
npm install
echo "PORT=5000\nMONGODB_URI=your_mongodb_uri\nJWT_SECRET=change_me" > .env
npm run dev   # nodemon
# or npm start for prod mode
```

### Frontend
```bash
cd dev-tinder-frontend
npm install
npm run dev   # http://localhost:5173
# build: npm run build
# preview: npm run preview
```

Make sure backend CORS allows the frontend origin and credentials.

## 8) Deployment notes
- Serve frontend build (`npm run build`) via any static host (Netlify/Vercel/S3+CloudFront/Nginx).
- Backend: set strong `JWT_SECRET`, use HTTPS, cookies `Secure` + `SameSite=None`, and allow your frontend origin with `credentials: true`.
- Run backend with a process manager (PM2/Systemd) and attach logs/metrics.

## 9) What to showcase (internship/placement)
- Auth flow with protected routes and context (no Redux bloat).
- Clean feature-based frontend structure with commented components.
- Backend with middleware-driven auth, validation, and stateful connection logic.
- Paginated feed + actionable cards (Interested/Ignore) and request review flow.
- Responsive UI using Tailwind + DaisyUI with loading/error/empty states.

## 10) Useful scripts
- Frontend: `npm run dev`, `npm run build`, `npm run preview`
- Backend: `npm run dev`, `npm start`

## 11) Future enhancers
- Refresh-token rotation + remember-me
- Rate limiting + audit logging
- Notifications (email/push) on requests and accepts
- Role-based access or org-level grouping
- E2E tests for critical flows

## Thank You for Visiting 




