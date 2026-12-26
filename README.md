# School Inventory Backend

## Requirements

- Node.js 20 or newer
- MongoDB

## Setup

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env` and set `MONGODB_URI` and a private `JWT_SECRET` of at least 32 characters.
3. Start the API with `npm start` (or `npm run dev` for watch mode).

The API listens on `PORT` (default `3000`) and exposes `GET /health`.

## Authentication

- `POST /api/auth/register` with `{ "name", "email", "password" }` creates a teacher account and returns a bearer token.
- `POST /api/auth/login` with `{ "email", "password" }` returns a bearer token.
- `GET /api/auth/me` returns the authenticated account. Send the token as `Authorization: Bearer <token>`.

Passwords must be at least 8 characters and no more than 72 UTF-8 bytes. Email addresses are normalized to lowercase. Public registration cannot assign privileged roles; new accounts are teachers. Passwords are stored as bcrypt hashes. Access tokens expire according to `JWT_EXPIRES_IN` (default `1h`). Since these are stateless tokens, clients should discard a token to log out.