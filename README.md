# Team-6-BackEnd
# PinStory Backend REST API

An enterprise-grade Node.js & Express backend for the **PinStory** experience-sharing platform.

## Features
* **15+ REST Endpoints** covering experiences, users, followers, comments, reports, and notifications.
* **Dual Persistence Mode**: Connects to MongoDB via Mongoose or gracefully falls back to in-memory mock data.
* **Centralized Error Handling**: Robust error middleware catching validation, cast, and custom errors with standard JSON response envelopes (`{ success, data, error, message }`).
* **ES6 Modules & JSDoc**: Fully modern ES6+ codebase with complete asynchronous architecture and JSDoc documentation.

## Getting Started

1. Install dependencies:
   ```bash
   npm install