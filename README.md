# PinStory - Backend

REST API for **PinStory**, an experience-sharing platform where users pin places they visited on a map.
Μηχανική Λογισμικού ΙΙ (2026-2027), Team 6.

Built with **Node.js + Express**. All data is **hardcoded mock data** kept in memory
(`data/mockData.js`), so the server always starts with the same demo data.

## How to run

```bash
npm install
npm start          # or: npm run dev  (auto-restart with nodemon)
```

- API: http://localhost:3001/api
- Swagger UI: http://localhost:3001/api-docs
- OpenAPI file: [`docs/swagger.json`](docs/swagger.json)

Optional: copy `.env.example` to `.env` to change the port or the allowed frontend origin.

## Mock users

| id | email | password | profile |
|----|-------|----------|---------|
| u1 | katie@pinstory.com | 123456 | public |
| u2 | maria@pinstory.com | 123456 | public |
| u3 | orestis@pinstory.com | 123456 | private |
| u4 | anna@pinstory.com | 123456 | public |
| u5 | alex@pinstory.com | 123456 | public |

**Authentication (mock):** call `POST /api/auth/login`, then send the user's id in the
`x-user-id` header (e.g. `x-user-id: u1`) on requests that change data.

## Entities

User, Experience, Picture, Comment, Follow, Report, Notification.
They interact: users follow each other, mutual followers can be added to an experience,
members of an experience upload pictures, users comment and report, follows create notifications.

## Endpoints (23)

| Method | Route | Description | Req. |
|--------|-------|-------------|------|
| POST | /api/auth/login | Sign in (mock) | |
| GET | /api/categories | Experience categories | R-25 |
| GET | /api/experiences | Search / list (`keyword`, `category`, `ownerID`, `experienceID`, `sortByRating`) | R-7, R-8 |
| POST | /api/experiences | Add a new experience | R-24, R-25, R-10 |
| GET | /api/experiences/:expID | Experience details | |
| PUT | /api/experiences/:expID | Edit description, rating, etc. | R-11, R-26, R-27 |
| DELETE | /api/experiences/:expID | Delete experience | R-12 |
| POST | /api/experiences/:expID/pictures | Upload picture (.jpg/.png) | R-1, R-6 |
| DELETE | /api/pictures/:pictureID | Delete picture | R-12 |
| POST | /api/experiences/:expID/comments | Add comment | R-4, R-28 |
| PUT | /api/comments/:commentID | Edit comment | R-11 |
| DELETE | /api/comments/:commentID | Delete comment | R-12 |
| POST | /api/experiences/:expID/users | Add mutual follower | R-13 |
| GET | /api/users/:userID | User profile | |
| PUT | /api/users/:userID | Personal information | R-21 |
| PUT | /api/users/:userID/profileType | Public / private profile | R-22 |
| GET | /api/users/:userID/mutual-followers | Mutual followers | R-13 |
| POST | /api/users/:followedID/followers | Follow user | R-2, R-9 |
| DELETE | /api/users/:followedID/followers/:followerID | Unfollow | R-3, R-14 |
| PUT | /api/users/:userID/followers/requests/:followerID | Accept / reject request | R-5 |
| GET | /api/users/:userID/notifications | My notifications | R-9 |
| POST | /api/users/:userID/notifications | Send notification | R-9, R-14 |
| POST | /api/reports | Report content | R-23 |

Every response has the shape `{ success, data, error, message }`.

## Project structure

```
server.js / app.js   entry points
routes/              Express routers (all mounted in routes/index.js)
controllers/         request handlers
services/            business logic
models/              plain JavaScript object factories
middleware/          auth, validation, upload, logger, errorHandler
config/              constants, database (mock data)
utils/               responses, validators, helpers
data/mockData.js     hardcoded mock data
docs/swagger.json    final OpenAPI specification
```
