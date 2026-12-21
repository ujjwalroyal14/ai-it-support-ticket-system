# AI IT Support Desk Frontend

This is the polished React + TypeScript frontend for the existing Spring Boot IT Support Ticket Management System.

## Run on macOS

Copy this folder into:

```text
~/Documents/it-support-ticket-system/supportdesk
```

From the frontend folder, install dependencies and create the local API configuration:

```bash
pnpm install
cp .env.example .env
pnpm dev
```

The frontend uses:

```text
VITE_API_BASE_URL=http://localhost:8080
```

Keep the Spring Boot backend running on port `8080`. Keep FastAPI running on port `8000`; the browser does not call FastAPI directly. Ticket creation goes through Spring Boot, which calls the trained ML service.

Open the Vite URL shown in Terminal, normally:

```text
http://localhost:5173
```

The UI starts in Preview mode with sample data. Select **Connect workspace** and sign in with the existing account:

```text
Email: ujjwal4@example.com
Password: password123
```

## Backend CORS requirement

Because the frontend and backend use different local ports, allow the Vite origin in Spring Security. Add `WebCorsConfig.java` from `backend-integration/` to the package `com.support.ticketmanagement.config`, then add `.cors(cors -> {})` to the existing `SecurityConfig` chain as described in `backend-integration/SecurityConfig-change.txt`.

Do not commit real passwords, JWT secrets or email credentials. The frontend stores the JWT only in browser session storage for this local project.

## Available UI

The frontend includes a responsive overview dashboard, ticket search and filtering, ML category and priority badges, ticket detail drawer, workflow controls, assignment controls, comments entry, login modal, loading states, error toasts and mobile layout.
