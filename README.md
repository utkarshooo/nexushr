# NexusHR

AI-Enabled Enterprise HR & Workforce Intelligence Platform (Java 21, Spring Boot, React, TypeScript, PostgreSQL, Redis).

This repo currently covers **Day 1 and Day 2**: infrastructure, schema, JWT authentication, role-based access and the React login with role dashboards.

## Prerequisites
- JDK 21, Maven 3.9+
- Node 18+ (Node 20 recommended)
- Docker Desktop

## Run it

**1. Start PostgreSQL and Redis**
```bash
docker compose up -d
docker compose ps        # both should show "healthy"
```

**2. Start the backend** (port 8080)
```bash
cd backend
mvn spring-boot:run
```
First boot runs the Flyway migration and seeds demo users (dev profile).
Swagger UI: http://localhost:8080/swagger-ui.html

**3. Start the frontend** (port 5173)
```bash
cd frontend
npm install
npm run dev
```
Open http://localhost:5173 and use the demo account buttons.

## Demo accounts (dev profile only)
Password for all: `Password@123`

| Role | Email |
|---|---|
| Admin | admin@nexushr.com |
| HR | hr@nexushr.com |
| Manager | manager@nexushr.com |
| Employee | emp@nexushr.com |

## Verify role-based access
1. Sign in as `emp@nexushr.com`, click **Test HR-only endpoint** → expect **HTTP 403**.
2. Sign out, sign in as `hr@nexushr.com`, click it again → expect **HTTP 200**.

Or with curl:
```bash
TOKEN=$(curl -s -X POST localhost:8080/api/v1/auth/login \
  -H 'Content-Type: application/json' \
  -d '{"email":"hr@nexushr.com","password":"Password@123"}' | python3 -c "import sys,json;print(json.load(sys.stdin)['accessToken'])")
curl -i localhost:8080/api/v1/check/hr -H "Authorization: Bearer $TOKEN"
```

## Tests
```bash
cd backend && mvn test
```

## Configuration
| Variable | Default | Purpose |
|---|---|---|
| `JWT_SECRET` | dev-only value | Base64 key, 256-bit or longer. Set your own outside local dev: `openssl rand -base64 32` |
| `DB_URL`, `DB_USER`, `DB_PASSWORD` | local compose values | PostgreSQL connection |
| `CORS_ORIGINS` | `http://localhost:5173` | Allowed frontend origins |
| `SPRING_PROFILES_ACTIVE` | `dev` | Set to `prod` to disable the demo seeder |
| `VITE_API_URL` | `http://localhost:8080/api/v1` | Backend URL for the frontend |

## Structure
```
backend/   Spring Boot modular monolith (auth, employee, common, config)
frontend/  React + TypeScript + Vite + Tailwind
docker-compose.yml   PostgreSQL 16 + Redis 7
```

## Notes
- `common/RbacCheckController` exists only to prove RBAC works. Delete it once real modules exist.
- The access token is kept in `localStorage` for simplicity. For production, prefer httpOnly cookies.
- Refresh tokens and the Redis token blacklist are planned for Day 12.
