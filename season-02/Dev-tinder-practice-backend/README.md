
# DevTinder – Backend API

DevTinder is a backend service for a developer‑matching application. It provides secure user registration, authentication, profile management, and request workflows (interested, rejected, accepted) that power the main DevTinder UI.

---

## Core capabilities

- JWT + HTTP‑only cookie based authentication with signup, login and logout flows.
- Strong validation on every entry point (signup, profile edit, password update).
- Opinionated profile model with skills, photo, about, gender and age fields.
- Request system for sending interest / rejection and reviewing incoming requests.
- Modular Express app structure designed for extension and production hardening.

---

## High‑level architecture

| Layer       | Responsibility                                                                 |
|------------|---------------------------------------------------------------------------------|
| `app.js`   | Bootstraps Express, applies JSON & cookie middlewares, mounts feature routers. |
| `config/`  | Database connection and environment‑specific configuration.                     |
| `models/`  | Mongoose schemas and models (e.g. `User`).                                     |
| `routes/`  | HTTP routes grouped by domain: auth, profile, requests.                        |
| `middlewares/` | Cross‑cutting concerns like `userAuth` (JWT verification).                 |
| `utils/`   | Pure utility logic such as request validation.                                 |

The API is designed so that the frontend can treat it as a clean REST service with predictable JSON responses.

---

## Data model – User

The `User` model captures the core properties required for matching and profile discovery:

- `firstName`, `lastName`: basic identity, with minimum length checks.
- `emailID`: unique, normalized and validated email used as the primary login identifier.
- `password`: hashed using bcrypt before persisting, never stored in plain text.
- `age`, `gender`: basic demographics with type, range and allowed‑value validation.
- `photoUrl`: profile image URL, validated for proper URL format.
- `about`: free‑form bio with length constraints to avoid empty or spammy content.
- `skills`: limited string array, enforcing a realistic skill list size for matching.

The schema is backed by Mongoose with timestamps enabled, ensuring consistent created/updated metadata.

---

## Authentication and authorization

Authentication is handled through a dedicated middleware and auth router:

- **Signup** (`POST /auth/signup`)  
  Validates the allowed fields and their formats, hashes the password, creates a `User` instance and persists it. Validation failures return clear 4xx responses.

- **Login** (`POST /auth/login`)  
  Looks up the user by email, compares the password using bcrypt, and on success issues a signed JWT containing the user identifier and email. The JWT is set in an HTTP‑only cookie named `token`.

- **Logout** (`POST /auth/logout`)  
  Clears the `token` cookie and returns a success response, allowing the frontend to reset client state.

- **userAuth middleware**  
  Reads the `token` cookie, verifies the JWT, fetches the corresponding user from the database, and attaches it to `req.user`. If verification fails or the user does not exist, the request is rejected with a 401 response.

All profile and request routes use this middleware, so they are only accessible to authenticated users.

---

## Profile management API

Mounted under `/profile`, these routes give authenticated users full control of their account:

- `GET /profile/view` – Returns the current authenticated user’s profile.
- `PUT /profile/edit` – Validates update payload, then applies allowed changes such as `photoUrl`, `about`, `skills`, `gender`, and `age` using Mongoose with `runValidators` enabled.
- `DELETE /profile/delete` – Deletes the current user and clears the auth cookie.
- `PUT /profile/updatePassword` – Verifies old password, validates new password strength, hashes it, and updates it in the database.

Validation logic for signup, profile edit, and password updates is centralized in the `utils/validation.js` module so rules stay consistent across routes.

---

## Request workflow API

The request router models the core “tinder‑style” interactions between users and can be extended later to persist full request entities:

- `POST /request/send/interested/:userId` – Marks that the current user has expressed interest in `userId`.
- `POST /request/send/rejected/:userId` – Marks that the current user has rejected `userId`.
- `POST /request/review/accepted/:requestId` – Accepts an incoming request.
- `POST /request/review/rejected/:requestId` – Rejects an incoming request.

At this stage, the routes emit structured JSON responses and logs, and can be wired to a dedicated `Request` model or notification system without changing the public API.

---

## Running the backend locally

- Install dependencies:

    npm install

- Configure environment:

  Create a `.env` or config mechanism of your choice and supply:

    PORT=5000  
    MONGODB_URI=<your-mongodb-uri>  
    JWT_SECRET=<your-jwt-secret>  

  The `config/database.js` module is responsible for establishing the MongoDB connection.

- Start the server:

    npm start        # node src/app.js  
    npm run dev      # nodemon src/app.js (if configured)  

On successful startup, the app connects to MongoDB and begins listening on the configured port for HTTP traffic.

---

## Future evolution

The backend is structured so that future iterations can add:

- Persistent request and match models plus activity timelines.
- Rate limiting, CORS configuration and security headers for production.
- Role‑based authorization (admin / user) on sensitive endpoints.
- Advanced search and filtering APIs for discovering compatible developers.
- Integration tests around auth, profile and request flows to prevent regressions.
