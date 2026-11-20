# Team-6-BackEnd

PinStory is a map-based experience journal built with Node.js and Express. This service provides the API for the first Software Engineering II deliverable.

## Run locally

Use Node.js 22.12 or newer.

```sh
npm ci
npm start
```

The default address is http://localhost:3000. Copy `.env.example` to `.env` to customize the port or the permitted frontend origin. The final OpenAPI 3.0 specification is in [docs/swagger.json](docs/swagger.json) and is served at `/docs/swagger.json`.

## Try the API

Sign in using `POST /api/sessions` with JSON fields `email` and `password`. The seeded emails are `katie@pinstory.example`, `maria@pinstory.example` and `alex@pinstory.example`. All three use the demo password `PinStoryDemo1!`. Send the returned `data.token` as `Authorization: Bearer <token>` with subsequent requests. Signing out revokes the token. Sessions expire after eight hours.

Katie and Maria follow each other. Katie can add Maria to her café experience. Sign in as Maria to contribute a picture. Alex has a private profile and does not follow Katie back. These accounts and shared credentials are for local classroom demonstrations.

Register with `POST /api/accounts` using `name`, `surname`, `email` and a password of 8-128 characters. Registration returns a session token and creates an in-memory account.

## Data and tests

Experiences, comments, ratings, pictures, profiles, follows, notifications and reports live in memory. Restarting the process restores the seed data. Photos accept JPG and PNG files up to 2 MB. Successful mutations use the account in the session to enforce ownership.

```sh
npm test
```

The test starts an isolated HTTP server, exercises every documented operation and covers authentication, ownership, private experiences, mutual followers and image validation.
