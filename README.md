# Juan Sao API

REST API built with NestJS and TypeScript, with authentication, role-based access control and interactive Swagger docs.

## Stack

- NestJS and TypeScript
- PostgreSQL, run with Docker Compose
- Swagger for API documentation

## Running it

```bash
docker compose up -d
npm install
npm run start:dev
```

Swagger UI is served at http://localhost:3000/docs

Copy .env.example to .env first if you want to change the defaults.

## Endpoints

POST /auth/seed creates the database seed and three demo accounts. POST /auth/login returns a token.

- Public: GET /tips, POST /feedback, GET /feedback
- Authenticated user: POST /victims, GET /victims/mine
- Admin: GET /victims, GET /leaderboard, POST /rewards, GET /rewards

## Tests

An end-to-end script covers the full flow:

```bash
chmod +x test_api.sh
./test_api.sh
```

A Postman collection is included as postman_collection.json
