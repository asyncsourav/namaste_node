# DevTinder Frontend (Production Ready)

Modern React SPA for the DevTinder platform (developer networking). Designed for production: documented, typed-through props, guarded routes, loading/error UX, and clear deployment steps.

![UI Preview](https://via.placeholder.com/1200x630.png?text=DevTinder+UI+Preview)

## 1) Highlights
1. **Authentication** – signup/login/logout with JWT cookies; protected routes.
2. **Profile Suite** – view, edit, update password, delete account.
3. **Matching Feed** – paginated discovery, “Interested / Ignore” actions.
4. **Requests & Connections** – review incoming requests, see accepted connections.
5. **Production UX** – loading states, error banners, empty states, responsive layout.
6. **Clean Architecture** – feature folders, API utilities, auth context.

## 2) Tech Stack
- React 19 + React Router 7
- Tailwind CSS 4 + DaisyUI
- Axios (with credentials) + Vite build

## 3) Project Structure (src/)
```
components/
  auth/ (Login, Signup)
  common/ (ProtectedRoute)
  connections/ (ConnectionCard, ConnectionsList)
  feed/ (Feed, UserCard)
  profile/ (ProfileView, ProfileEdit, UpdatePassword)
  requests/ (RequestCard, RequestsList)
context/ (AuthContext)
pages/ (Home)
utils/ (api.js)
App.jsx | Body.jsx | NavBar.jsx | Footer.jsx | index.css | main.jsx
```

## 4) API Contracts (frontend ↔ backend)
- `POST /auth/signup` — register user
- `POST /auth/login` — login + set JWT cookie
- `POST /auth/logout` — clear session
- `GET /profile/view` — current user profile
- `PUT /profile/edit` — update profile fields
- `PUT /profile/updatePassword` — change password
- `DELETE /profile/delete` — remove account
- `GET /user/feed` — paginated discovery feed
- `GET /user/requests` — pending requests
- `GET /user/connections` — accepted connections
- `POST /request/send/:status/:toUserId` — interested/ignored
- `POST /request/review/:status/:fromUserId` — accept/reject

## 5) Quickstart
1. Install deps: `npm install`
2. Dev server: `npm run dev` (default http://localhost:5173)
3. Production build: `npm run build`
4. Preview build: `npm run preview`
5. Configure backend URL: set `API_BASE_URL` in `src/utils/api.js` (default `http://localhost:5000`)

## 6) Environment & Auth
- Axios is configured with `withCredentials` for cookie-based auth.
- Protected routes are wrapped by `ProtectedRoute` and pull session via `AuthContext`.
- Update `API_BASE_URL` when deploying (e.g., `https://api.dev-tinder.com`).

## 7) UX Notes
- All forms include basic validation and inline error messages.
- Loading indicators on network actions.
- Empty-state messaging for feed/requests/connections.
- Responsive layout validated on mobile/tablet/desktop.

## 8) Deployment Tips
- Build static assets: `npm run build` → `dist/`
- Serve via any static host (e.g., Vercel, Netlify, S3+CloudFront, Nginx).
- Ensure CORS on backend allows your frontend origin and credentials.
- Set HTTPS + secure cookies in production.

![Architecture](https://via.placeholder.com/1000x400.png?text=Frontend+Architecture)

## 9) License
ISC (see root).
