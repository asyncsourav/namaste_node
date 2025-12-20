# DevTinder Backend API (Production Ready)

Backend for the DevTinder networking platform. It delivers secure auth, profile management, a stateful connection workflow, and paginated discovery feeds — built with clean routing, validation, and middleware-driven security. The goal is to mirror production patterns you’d discuss in interviews: cookie-based JWT sessions, centralized validation, explicit request states, and pagination that excludes previously actioned users.

![API Overview](https://via.placeholder.com/1200x500.png?text=DevTinder+Backend+API+Flow)

## 1) Highlights
1. **JWT + HTTP-only cookies** for secure, browser-friendly sessions.
2. **User profiles** with validated edits, password updates, and deletion (with cookie clear).
3. **Connection lifecycle** (interested, ignored, accepted, rejected) with guardrails against duplicates and self-targeting.
4. **Discovery feed** that excludes self, any prior interaction, and accepted/rejected users; supports pagination metadata.
5. **Consistent validation** (email, strong passwords, skill count, gender domain) centralized in utils.
6. **Deployment-ready**: env-driven config, CORS with credentials, and HTTPS-friendly cookie posture.

## 2) Tech Stack
- Node.js 20+, Express 5
- MongoDB + Mongoose
- JWT for auth, bcrypt for hashing
- cookie-parser, CORS (credentials-aware)

## 3) Project Structure
```
src/
  config/          database connection
  middlewares/     auth (JWT+cookie)
  models/          user, connectionRequest
  routes/          auth, profile, requests, user
  utils/           validation helpers
  app.js           bootstrap
```

![Architecture](https://via.placeholder.com/1000x360.png?text=Backend+Architecture)

## 4) API Surface (v1)
### Auth
- `POST /auth/signup` - create user, hashed password
- `POST /auth/login` - issue JWT cookie (1h)
- `POST /auth/logout` - clear cookie

### Profile (protected)
- `GET /profile/view`
- `PUT /profile/edit`
- `PUT /profile/updatePassword`
- `DELETE /profile/delete`

### Requests (protected)
- `POST /request/send/:status/:toUserId` - interested/ignored
- `POST /request/review/:status/:fromUserId` - accept/reject

### Users (protected)
- `GET /user/feed?page&limit` - paginated discovery
- `GET /user/requests` - pending incoming requests
- `GET /user/connections` - accepted connections

All protected routes require `Authorization` via the JWT cookie; `userAuth` middleware attaches `req.user`.

## 5) Models (summary)
- **User**: firstName, lastName, emailID (unique), password (hashed), age, gender, photoUrl, about, skills[1..5], timestamps.
- **ConnectionRequest**: fromUserId, toUserId, status ∈ {interested, ignored, accepted, rejected}, timestamps.

## 6) Validation & Security
- Strong password enforcement (validator).
- Email format + uniqueness.
- Allowed gender values and skill count limits.
- CORS configured for localhost dev (5173/3000/5174) with credentials.
- JWT secret and DB URI pulled from env; cookies are HTTP-only.

## 7) Local Setup
1. Install deps: `npm install`
2. Create `.env`:
   ```
   PORT=5000
   MONGODB_URI=mongodb+srv://...
   JWT_SECRET=change_me
   ```
3. Run dev: `npm run dev` (nodemon)
   Run prod: `npm start`
4. Health check: `http://localhost:5000/auth/login` (POST) or `/profile/view` (GET, with cookie)

## 8) Deployment Checklist
- Set strong `JWT_SECRET`.
- Configure `MONGODB_URI` with least-privilege user.
- Enable CORS for your frontend origin; keep `credentials: true`.
- Behind HTTPS, mark cookies `Secure` and set `SameSite=None`.
- Add process manager (PM2/Systemd) and logging/metrics.

## 9) Extensibility Ideas
- Refresh tokens and rotation
- Rate limiting and request logging
- Email/phone verification
- Soft deletes and audit logs
- Notification/webhook layer for request events

## Thank You for Visiting 