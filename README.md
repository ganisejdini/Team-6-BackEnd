# 🗺️ PinStory Backend API

PinStory ("Map your moments") RESTful API backend service developed with Node.js and Express.

## 🚀 Features
- **18 REST API endpoints** covering experiences, user management, followers, comments, ratings, pictures, notifications, and reports.
- **7 Domain Entities:** User, Experience, Comment, Picture, Report, Notification, Follower.
- **Mock Data Engine:** Immediate zero-config development with realistic Greek location & user data.
- **Swagger / OpenAPI 3.0 Documentation:** Accessible at `/api/docs` and located in `/docs/swagger.json`.
- **Architectural Patterns:** Layered architecture (Routes → Controllers → Services → Mock Data/Models) adhering to Boundary-Entity-Control (BEC) guidelines.
- **Centralized Error Handling & Logging.**

## 📋 API Endpoints Summary

### Experiences
- `GET /api/experiences` — Search and list experiences (`keyword`, `experienceID`, `sortByRating`).
- `GET /api/experiences/:expID` — Retrieve experience details with pictures and comments.
- `POST /api/experiences` — Create a new experience.
- `PUT /api/experiences/:expID` — Update an existing experience description/details.
- `DELETE /api/experiences/:expID` — Delete an experience.
- `POST /api/experiences/:expID/pictures` — Attach picture to an experience.
- `POST /api/experiences/:expID/comments` — Add comment to an experience.
- `POST /api/experiences/:expID/users` — Add mutual follower to an experience.

### Users & Followers
- `GET /api/users` — Retrieve all users.
- `GET /api/users/:userID` — Retrieve user profile.
- `PUT /api/users/:userID` — Update user personal info / profile settings.
- `POST /api/users/:followedID/followers` — Follow a user.
- `DELETE /api/users/:followedID/followers/:followerID` — Unfollow a user.
- `PUT /api/users/:userID/followers/requests/:followerID` — Accept or reject follow requests.

### Comments
- `PUT /api/comments/:commentID` — Edit comment.
- `DELETE /api/comments/:commentID` — Delete comment.

### Notifications & Reports
- `POST /api/users/:recipientID/notifications` — Send notification.
- `POST /api/reports` — Report inappropriate content.

### Authentication
- `POST /api/auth/login` — Sign in with email and password.

## 🛠️ Setup & Execution

### 1. Install dependencies
```bash
npm install
```

### 2. Configure Environment
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```
Default port is `5000`.

### 3. Start Server
```bash
# Production mode
npm start

# Development mode (with live watch)
npm run dev
```

### 4. Verify Endpoints
- Base: `http://localhost:5000/`
- Swagger Docs: `http://localhost:5000/api/docs`
- Experiences: `http://localhost:5000/api/experiences`
