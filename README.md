Yes. On GitHub:

1. Open your repository.
2. Click `README.md`.
3. Click the pencil icon.
4. Press `Cmd + A`.
5. Paste the following Markdown.
6. Scroll down and click **Commit changes**.

```markdown
# AI IT Support Ticket Management System

A full-stack IT support ticket management platform built with Spring Boot, React, PostgreSQL, JWT authentication, FastAPI, and machine learning.

The system allows employees to create support tickets and enables administrators to classify, assign, track, and resolve tickets through a controlled workflow.

[![Spring Boot](https://img.shields.io/badge/Backend-Spring%20Boot%204-6DB33F?logo=springboot&logoColor=white)](ticket-management)
[![React](https://img.shields.io/badge/Frontend-React%20%2B%20TypeScript-61DAFB?logo=react&logoColor=black)](supportdesk-frontend)
[![PostgreSQL](https://img.shields.io/badge/Database-PostgreSQL-4169E1?logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Machine Learning](https://img.shields.io/badge/ML-TF--IDF%20%2B%20Logistic%20Regression-F7931E?logo=scikit-learn&logoColor=white)](ticket-management/ml-service)

## Features

- Employee registration and login
- JWT-based authentication
- BCrypt password hashing
- Role-based authorization
- Employee and administrator views
- Ticket creation and management
- AI-based category prediction
- AI-based priority prediction
- Administrator ticket assignment
- Support team management
- Ticket comments
- Dashboard statistics
- Ticket activity history
- Email notifications
- Responsive React frontend
- Strict ticket workflow validation

## Ticket workflow

```text
OPEN → ASSIGNED → IN_PROGRESS → RESOLVED → CLOSED
```

The backend prevents invalid transitions such as skipping stages, moving backward, or repeating an already completed stage.

## System architecture

```text
Employee or Administrator
          |
          v
React + TypeScript Frontend
          |
          | JWT REST API
          v
Spring Boot Backend
      |          |
      v          v
PostgreSQL   FastAPI ML Service
                  |
          -------------------
          |                 |
          v                 v
   Category Model     Priority Model
```

## Technology stack

| Layer | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite |
| Backend | Java, Spring Boot 4.0.0 |
| Security | Spring Security, JWT, BCrypt |
| Database | PostgreSQL |
| ML Service | Python, FastAPI |
| Machine Learning | Scikit-learn, TF-IDF, Logistic Regression |
| Notifications | Spring Mail, SMTP |
| Build Tools | Maven, npm, pnpm |

## Machine-learning integration

The machine-learning model was trained using the [Multilingual Customer Support Tickets dataset](https://www.kaggle.com/datasets/tobiasbueck/multilingual-customer-support-tickets) from Kaggle.

The model combines the ticket title and description, converts the text into TF-IDF features, and predicts the ticket category and priority.

### Model results

| Prediction | Classes | Accuracy |
|---|---|---:|
| Category | ACCOUNT, HARDWARE, NETWORK, OTHER, SECURITY, SOFTWARE | 80.66% |
| Priority | HIGH, LOW, MEDIUM | 61.45% |

The trained model files are stored here:

```text
ticket-management/ml-service/models/category_pipeline.joblib
ticket-management/ml-service/models/priority_pipeline.joblib
```

### ML service endpoints

```text
GET  /health
POST /predict
```

Example request:

```json
{
  "title": "Unable to connect to office Wi-Fi",
  "description": "My laptop cannot access the office network."
}
```

Example response:

```json
{
  "category": "NETWORK",
  "priority": "HIGH",
  "confidence": 0.721
}
```

## Project structure

```text
.
├── ticket-management/
│   ├── src/main/java/
│   ├── src/main/resources/
│   ├── ml-service/
│   │   ├── app.py
│   │   ├── models/
│   │   └── requirements.txt
│   ├── pom.xml
│   └── mvnw
├── supportdesk-frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.ts
├── PROJECT_REPORT.md
├── RESUME_CONTENT.md
└── .gitignore
```

## Main API endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register an employee |
| POST | `/api/auth/login` | Login and receive a JWT |
| GET | `/api/users/me` | Get the authenticated user |
| POST | `/api/tickets` | Create a ticket |
| GET | `/api/tickets/mine` | Get the user's tickets |
| PUT | `/api/tickets/{id}/assign` | Assign a ticket to a team |
| PUT | `/api/tickets/{id}/status` | Update ticket status |
| GET | `/api/tickets/{id}/comments` | Get ticket comments |
| POST | `/api/tickets/{id}/comments` | Add a comment |
| GET | `/api/dashboard/summary` | Get dashboard statistics |

Protected endpoints use:

```text
Authorization: Bearer <JWT_TOKEN>
```

## Local setup

### Prerequisites

Install:

- Java 17 or later
- PostgreSQL
- Python 3.11 or later
- Node.js
- npm or pnpm

### 1. Create the database

```bash
createdb ticket_management
```

### 2. Configure the backend

```bash
cd ticket-management

cp src/main/resources/application-example.properties \
   src/main/resources/application.properties
```

Update the local file with your PostgreSQL, JWT, ML service, and SMTP values.

Do not commit the real `application.properties` file. It is excluded through `.gitignore`.

### 3. Start the ML service

```bash
cd ticket-management/ml-service

python3 -m venv .venv
source .venv/bin/activate

pip install -r requirements.txt
python -m uvicorn app:app --host 127.0.0.1 --port 8000
```

Test the ML service:

```bash
curl http://127.0.0.1:8000/health
```

### 4. Start the Spring Boot backend

Open another terminal:

```bash
cd ticket-management
./mvnw spring-boot:run
```

The backend runs at:

```text
http://localhost:8080
```

### 5. Start the frontend

Open another terminal:

```bash
cd supportdesk-frontend
npm install
npm run dev
```

The frontend runs at:

```text
http://localhost:5173
```

Set the frontend API URL to:

```text
VITE_API_BASE_URL=http://localhost:8080
```

## Security and privacy

- Passwords are stored using BCrypt hashing.
- API requests are protected with signed JWT tokens.
- Administrator actions use role-based authorization.
- Real database credentials are excluded from Git.
- SMTP credentials are excluded from Git.
- `.env`, `node_modules`, `.venv`, `target`, and `dist` are ignored.
- Production registration should be restricted to approved company email domains or administrator invitations.

## Verification completed

The following features were tested:

- Employee registration
- Login and JWT generation
- Protected API requests
- Ticket creation
- AI ticket classification
- Ticket assignment
- Workflow status transitions
- Ticket comments
- Dashboard metrics
- Email notification flow
- Frontend API integration
- Frontend production build

## Documentation

- [Project report and interview revision guide](PROJECT_REPORT.md)
- [Resume-ready project content](RESUME_CONTENT.md)
- [Spring Boot backend](ticket-management/)
- [React frontend](supportdesk-frontend/)
- [FastAPI ML service](ticket-management/ml-service/)

## Future improvements

- Restrict registration to company email domains
- Add administrator invitation links
- Add refresh-token support
- Add Flyway or Liquibase database migrations
- Improve priority prediction with a more balanced dataset
- Add automated CI tests
- Add Docker Compose deployment
- Add production monitoring and audit logging

## Author

**Ujjwal Kumar**

GitHub: [ujjwalroyal14](https://github.com/ujjwalroyal14)

Project: [AI IT Support Ticket Management System](https://github.com/ujjwalroyal14/ai-it-support-ticket-system)
```

After committing the README on GitHub, refresh the repository page. The new project description will appear on the main repository page.
