# AI IT Support Desk — Requirements

## Core experience

Build a polished responsive frontend for the existing AI-Based IT Support Ticket Management System. The main audience is an administrator or support operator working on desktop or tablet.

## Required capabilities

- Secure login using the existing Spring Boot JWT API.
- Self-service user registration using the existing Spring Boot registration endpoint, with a clear switch between Sign in and Create account.
- Dashboard showing total tickets, open, assigned, in-progress, resolved, closed and average resolution hours.
- Ticket creation form with title and description.
- Ticket list with search, status filtering, category and priority badges.
- Ticket detail view with description, ML category, ML priority, confidence-compatible presentation, assigned team and workflow timestamps.
- Admin assignment controls.
- Strict workflow controls reflecting the backend transitions.
- Comments timeline for ticket collaboration.
- Loading, empty, success and error states.
- Responsive desktop/tablet layout.

## Integration assumptions

- Spring Boot API runs locally at `http://localhost:8080`.
- Login endpoint: `POST /api/auth/login`.
- Registration endpoint: `POST /api/auth/register`.
- Current-user verification: `GET /api/users/me`.
- Ticket creation: `POST /api/tickets`.
- User tickets: `GET /api/tickets/mine`.
- Assignment: `PUT /api/tickets/{id}/assign`.
- Status updates: `PUT /api/tickets/{id}/status`.
- Dashboard summary: `GET /api/dashboard/summary`.
- Comments: `/api/tickets/{id}/comments` routes exposed by the existing backend.
- The browser must never call the FastAPI ML service directly.

## Product boundaries

- No new database or authentication system in the frontend.
- Existing backend remains the source of truth.
- Notification power-up is not required for the first implementation; existing backend email notifications remain authoritative.
