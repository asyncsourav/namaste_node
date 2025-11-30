# DevTinder Backend – Practice Repo

This repo is a practice backend for the DevTinder app built while following the Namaste Node.js course. The goal here is not a production product, but a clean sandbox to learn how real-world backends handle authentication, validation, and database persistence.

---

## What this repo demonstrates

- Building an Express REST API with a modular `src/` structure (routes, controllers, models, config, middlewares).
- Connecting a Node.js server to MongoDB using Mongoose and working with schemas and models.
- Handling full auth flow: signup, login, protected routes, JWT-based sessions stored in HTTP-only cookies.
- Validating and sanitizing user input before it ever touches the database.
- Hashing and safely storing user passwords instead of saving them in plain text.

---

## Key npm packages and why they matter

- **express** – https://www.npmjs.com/package/express  
  Express provides a minimal but powerful HTTP framework on top of Node’s core modules, giving clean routing, middleware support, and better request/response handling with far less boilerplate than bare Node servers.[web:57][web:63]

- **mongoose** – https://www.npmjs.com/package/mongoose  
  Mongoose adds an ODM layer on top of MongoDB so the app can define schemas, validation rules, and models in JavaScript, which improves data consistency and makes database operations more predictable and easier to maintain.[web:53][web:59]

- **bcrypt** – https://www.npmjs.com/package/bcrypt  
  bcrypt is used to hash passwords with a one‑way algorithm and salt, so even if the database is leaked, raw passwords are not exposed and brute‑force attacks become significantly harder.[web:45][web:46][web:55]

- **jsonwebtoken** – https://www.npmjs.com/package/jsonwebtoken  
  jsonwebtoken implements the JWT standard for issuing and verifying signed tokens, enabling stateless authentication where the server can trust the token’s payload without storing session data in memory or the database.[web:52][web:58][web:64]

- **cookie-parser** – https://www.npmjs.com/package/cookie-parser  
  cookie-parser automatically parses the `Cookie` header into `req.cookies` and supports signed cookies, which simplifies working with HTTP-only auth cookies and helps detect tampering on the client side.[web:50][web:56][web:62]

- **validator** – https://www.npmjs.com/package/validator  
  validator offers a rich set of helpers (email, URL, string sanitization, etc.) so request bodies can be strictly validated and cleaned before hitting business logic, reducing bugs and common security issues like malformed input or basic XSS vectors.[web:54][web:60]

---

## How to run locally

- Install dependencies:

    npm install

- Create a `.env` file with values like:

    PORT=5000  
    MONGODB_URI=<your-mongodb-uri>  
    JWT_SECRET=<your-jwt-secret>  
    NODE_ENV=development  

- Start the app:

    # production-style  
    npm start      # runs: node src/app.js  

    # development (with nodemon)  
    npm run dev    # runs: nodemon src/app.js  

The main entry point is `src/app.js`, which wires together the database connection, middlewares, routes, and error handling for the DevTinder practice backend.

---