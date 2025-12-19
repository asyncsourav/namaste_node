# DevTinder Backend API

A production‑style backend service for a developer‑matching platform, inspired by real networking products. This project focuses on **authentication, profile management, and user‑to‑user interaction workflows**, rather than simple CRUD endpoints.

The goal of this backend is to model how real applications manage users, secure access, and stateful relationships between users in a scalable and readable way.

---

## Problem this backend solves

Most beginner backends stop at authentication and basic CRUD. This project goes a step further by handling:

* Secure user authentication
* Controlled profile updates
* Discovery feeds
* Multi‑state connection requests between users
* Authorization‑aware APIs that reflect real product behavior

It is designed to be frontend‑agnostic and consumed as a clean REST API.

---

## Tech stack

* **Node.js** – runtime environment
* **Express.js** – HTTP server and routing
* **MongoDB** – document database
* **Mongoose** – schema modeling and validation
* **JWT** – stateless authentication
* **bcrypt** – password hashing
* **HTTP‑only cookies** – secure token storage

---

## Project structure

```
src/
 ├─ config/            # Database connection and environment setup
 │   └─ database.js
 │
 ├─ middlewares/       # Cross‑cutting concerns
 │   └─ auth.js        # JWT authentication middleware
 │
 ├─ models/            # Mongoose schemas
 │   ├─ user.js
 │   └─ connectionRequest.js
 │
 ├─ routes/            # Domain‑based routing
 │   ├─ authRouter.js
 │   ├─ profileRouter.js
 │   ├─ requestsRouter.js
 │   └─ userRouter.js
 │
 ├─ utils/             # Pure utility and validation logic
 │   └─ validation.js
 │
 └─ app.js             # Express app bootstrap
```

This separation keeps routing, business rules, and data models isolated, making the codebase easier to extend and refactor.

---

## Core features

### Authentication & authorization

* User signup, login, and logout
* Passwords hashed using bcrypt before storage
* JWT issued on login and stored in an HTTP‑only cookie
* Central `userAuth` middleware protects private routes
* Authenticated user is attached to `req.user` for downstream logic

---

### User profile management

Authenticated users can:

* View their profile
* Edit allowed fields (bio, skills, photo, age, gender)
* Update password with old‑password verification
* Delete their account

Validation rules are centralized to ensure consistency across routes and prevent unintended updates.

---

### Connection & request workflow

The backend models real user interaction states instead of simple flags:

* Send interest to another user
* Ignore or reject a user
* Accept or reject incoming requests
* View pending requests
* View connected users
* Generate a discovery feed

This workflow mimics real networking platforms where relationships evolve through explicit actions rather than instant connections.

---

## Data modeling

### User model (high‑level)

* `firstName`, `lastName` – identity with length validation
* `emailID` – unique, normalized login identifier
* `password` – hashed, never stored in plain text
* `age`, `gender` – constrained demographic fields
* `photoUrl` – validated profile image URL
* `about` – short bio with length limits
* `skills` – controlled array to avoid unbounded data

Mongoose timestamps are enabled to track creation and update events automatically.

---

### Connection request model

Represents stateful interactions between users, enabling:

* One‑to‑one request tracking
* Explicit request states (interested, accepted, rejected, ignored)
* Future extensibility for notifications and analytics

---

## API overview

### Auth routes

* `POST /auth/signup` – create a new user
* `POST /auth/login` – authenticate user and issue JWT
* `POST /auth/logout` – clear authentication cookie

### Profile routes (protected)

* `GET /profile/view`
* `PUT /profile/edit`
* `PUT /profile/editPassword`
* `DELETE /profile/delete`

### Request routes (protected)

* `POST /request/interested/:userId`
* `POST /request/ignored/:userId`
* `POST /request/accepted/:requestId`
* `POST /request/rejected/:requestId`

### User routes (protected)

* `GET /user/feed`
* `GET /user/requests`
* `GET /user/connections`

All protected routes require a valid JWT and fail fast with clear authorization errors.

---

## Running the project locally

### 1. Install dependencies

```
npm install
```

### 2. Environment variables

Create a `.env` file and provide:

```
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### 3. Start the server

```
npm start
```

The server connects to MongoDB and listens on the configured port.

---

## Design decisions (interview‑friendly)

* **JWT + HTTP‑only cookies** for security against XSS
* **Middleware‑driven auth** to keep routes clean
* **Domain‑based routing** instead of flat route files
* **Centralized validation** to avoid rule duplication
* **State‑based request handling** to model real user behavior

These choices prioritize clarity, extensibility, and real‑world applicability over shortcuts.

---

## Future improvements

* Controller and service layers for thinner routes
* Pagination and filtering on feed endpoints
* Global error‑handling middleware
* Role‑based access control
* Rate limiting and security headers
* Automated tests for auth and request flows
* Frontend integration using React

---

## Status

Backend complete and stable. Frontend integration planned as the next phase.

This project represents a transition from learning backend concepts to building systems that resemble real production workflows.

