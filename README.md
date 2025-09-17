# Juan Sao API – Backend completo (First Deliverable)

## Setup
1) Copia `.env.example` a `.env` si quieres personalizar.
2) DB:
```bash
docker compose up -d
```
3) Instala y levanta:
```bash
npm i
npm run start:dev
```
Swagger: http://localhost:3000/docs

## Flujo rápido
- `POST /auth/seed` → admin1/slave1/dev1 (pass 1234)
- `POST /auth/login`
- SLAVE: `POST /victims`, `GET /victims/mine`
- ADMIN: `GET /victims`, `GET /leaderboard`, `POST/GET /rewards`
- Público: `GET /tips`, `POST/GET /feedback`

## Test E2E
```bash
chmod +x test_api.sh
./test_api.sh
```
