# Habit Tracker API

A REST API for tracking habits, built with Node.js, Express, and MongoDB.

## Overview

This backend provides a clean implementation for habit tracking, featuring JWT authentication, habit management, and an automated streak calculation engine. The project follows a modular, service-based architecture to ensure maintainability and security.

## Technologies Used

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB & Mongoose
- **Validation**: Zod
- **Authentication**: JWT & bcryptjs
- **Date Handling**: dayjs (UTC normalized)
- **Security**: Helmet, express-rate-limit, express-mongo-sanitize

## Architecture

The project uses a service-based architecture to separate concern and keep the codebase manageable:

- **Controllers**: Orchestrate requests and responses.
- **Services**: Handle the core business logic (e.g., streak calculations).
- **Models**: Mongoose schemas and data relationships.
- **Middlewares**: Centralized auth, validation, and error handling.
- **Validations**: Zod schemas for strict request validation.

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (Local or Atlas)

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd "Habbit Tracking"
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   - Create a `.env` file in the root directory.
   - Use `.env.example` as a template:
     ```bash
     cp .env.example .env
     ```
   - Update the `MONGODB_URI` and `JWT_SECRET` with your credentials.

4. Start the server:
   - **Development**: `npm run dev` (uses nodemon)
   - **Production**: `npm start`

## API Routes

### Health Check
- `GET /health` - Verify API status.

### Authentication (`/api/v1/auth`)
- `POST /register` - Register a new user.
- `POST /login` - Login and receive a JWT token.

### Habits (`/api/v1/habits`)
- `POST /` - Create a new habit.
- `GET /` - List all habits for the authenticated user (supports `page` and `limit` query params).
- `GET /:id` - Get details of a specific habit.
- `PATCH /:id` - Update a habit.
- `DELETE /:id` - Delete a habit.

### Tracking (`/api/v1/habits/:id`)
- `POST /track` - Mark a habit as completed for the current day.
- `GET /history` - Get completion history for the last 7 days.
- `GET /streak` - Get the current completion streak for a habit.

## Engineering Features

- **Auth**: JWT-based session management with secure password hashing.
- **Tracking Logic**: Uses normalized UTC dates to ensure streak consistency across timezones.
- **One completion per day**: Enforced via a compound unique index in MongoDB.
- **Security**: Includes NoSQL injection protection, rate-limiting on auth routes, and secure HTTP headers via Helmet.
- **Pagination**: Built-in support for `page` and `limit` on listing endpoints.

## Verification

The API has been tested end-to-end to ensure stability:
- **Authentication**: Verified registration, duplicate prevention, and login flows.
- **CRUD Operations**: Tested habit lifecycle and ownership isolation.
- **Tracking**: Verified one-per-day completion and history retrieval.
- **Streak Calculation**: Validated edge cases where streaks remain active if only "yesterday" was completed.
- **Security**: Confirmed rate-limiting and unauthorized access rejection.

## Assumptions

- Dates are handled in UTC to avoid timezone-related streak issues.
- A "daily" habit streak breaks if a single day is missed.
- The system is designed as a RESTful API and does not serve frontend assets.
