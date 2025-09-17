#!/usr/bin/env bash
set -euo pipefail
BASE=${BASE:-http://localhost:3000}

echo "== 1) Seed users =="
curl -s -X POST "$BASE/auth/seed" -H "Content-Type: application/json" | jq . || true

echo "== 2) Login as admin1 =="
ADMIN=$(curl -s -X POST "$BASE/auth/login" -H "Content-Type: application/json" \
  -d '{"username":"admin1","password":"1234"}' | jq -r .access_token)
echo "ADMIN token len: ${#ADMIN}"

echo "== 3) Login as slave1 =="
SLAVE=$(curl -s -X POST "$BASE/auth/login" -H "Content-Type: application/json" \
  -d '{"username":"slave1","password":"1234"}' | jq -r .access_token)
echo "SLAVE token len: ${#SLAVE}"

echo "== 4) Create victim (SLAVE) =="
curl -s -X POST "$BASE/victims" -H "Authorization: Bearer $SLAVE" -H "Content-Type: application/json" \
  -d '{"name":"Prueba OK","skills":"TS","status":"CAPTURED"}' | jq .

echo "== 5) SLAVE - /victims/mine =="
curl -s "$BASE/victims/mine" -H "Authorization: Bearer $SLAVE" | jq .

echo "== 6) ADMIN - list all victims =="
curl -s "$BASE/victims" -H "Authorization: Bearer $ADMIN" | jq .

echo "== 7) Leaderboard (ADMIN) =="
curl -s "$BASE/leaderboard" -H "Authorization: Bearer $ADMIN" | jq .

echo "== 8) Tips & Feedback (public) =="
curl -s "$BASE/tips" | jq .
curl -s -X POST "$BASE/feedback" -H "Content-Type: application/json" \
  -d '{"message":"I saw a Slave near the lab"}' | jq .
curl -s "$BASE/feedback" | jq .

echo "== 9) Security: passwordHash hidden =="
curl -s "$BASE/victims" -H "Authorization: Bearer $ADMIN" | grep -q passwordHash && echo '❌ passwordHash exposed' && exit 1 || echo '✅ passwordHash hidden'
