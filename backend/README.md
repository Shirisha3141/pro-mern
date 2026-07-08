# Campus Connect Backend

This backend uses Node.js, Express, MongoDB, and JWT-authentication to support the Campus Connect application.

## Setup

1. `cd backend`
2. `npm install`
3. Create a `.env` file if not present and update environment values.
4. `npm run dev`

## Available APIs

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/profile`
- `GET /api/clubs`
- `POST /api/clubs`
- `PUT /api/clubs/:id`
- `DELETE /api/clubs/:id`
- `GET /api/events`
- `POST /api/events`
- `GET /api/events/:id`
- `PUT /api/events/:id`
- `DELETE /api/events/:id`
- `POST /api/registrations`
- `DELETE /api/registrations/:id`
- `GET /api/registrations/me`
- `GET /api/registrations/event/:eventId`
- `GET /api/admin/users`
- `DELETE /api/admin/users/:id`
- `PUT /api/admin/organizers/:id/approve`
- `GET /api/admin/dashboard`
