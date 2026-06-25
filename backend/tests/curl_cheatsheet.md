# API Curl Cheatsheet

Base URL: `http://localhost:8000`

## Health

```bash
curl http://localhost:8000/
curl http://localhost:8000/health
```

## Auth

### Register
```bash
curl -X POST http://localhost:8000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","username":"myuser","password":"mypassword"}'
```

### Login & store token
```bash
TOKEN=$(curl -s -X POST http://localhost:8000/api/auth/login \
  -d "username=myuser&password=mypassword" | jq -r '.access_token')
echo $TOKEN
```

## Test submission

### Anonymous
```bash
curl -X POST http://localhost:8000/api/test/submit-anonymous \
  -H "Content-Type: application/json" \
  -d '{
    "total_time": 45.0,
    "correct_answers": 30,
    "total_questions": 40,
    "accuracy": 75.0,
    "phase_metrics": [{"time": 45.0, "correct": 30, "total": 40, "accuracy": 75.0}],
    "avg_response_time": 1.125
  }'
```

### Authenticated
```bash
curl -X POST http://localhost:8000/api/test/submit \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "total_time": 45.0,
    "correct_answers": 30,
    "total_questions": 40,
    "accuracy": 75.0,
    "phase_metrics": [{"time": 45.0, "correct": 30, "total": 40, "accuracy": 75.0}],
    "avg_response_time": 1.125
  }'
```

## User data retrieval

### Current user info
```bash
curl http://localhost:8000/api/user/me \
  -H "Authorization: Bearer $TOKEN"
```

### Results history
```bash
curl http://localhost:8000/api/user/me/results \
  -H "Authorization: Bearer $TOKEN"

# With pagination
curl "http://localhost:8000/api/user/me/results?skip=0&limit=5" \
  -H "Authorization: Bearer $TOKEN"
```

### Stats
```bash
curl http://localhost:8000/api/user/me/stats \
  -H "Authorization: Bearer $TOKEN"
```

## Error cases

### No auth token
```bash
curl http://localhost:8000/api/user/me
# Expected: 401
```

### Invalid token
```bash
curl http://localhost:8000/api/user/me \
  -H "Authorization: Bearer invalid.token.here"
# Expected: 401
```

### Missing required field
```bash
curl -X POST http://localhost:8000/api/test/submit-anonymous \
  -H "Content-Type: application/json" \
  -d '{"total_time": 45.0}'
# Expected: 422
```

### Wrong password
```bash
curl -X POST http://localhost:8000/api/auth/login \
  -d "username=myuser&password=wrongpassword"
# Expected: 401
```
