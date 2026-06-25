# /api/user/me

def test_get_me(client, auth_headers, registered_user):
    r = client.get("/api/user/me", headers=auth_headers)
    assert r.status_code == 200
    data = r.json()
    assert data["username"] == registered_user["username"]
    assert data["email"] == registered_user["email"]
    assert "hashed_password" not in data


def test_get_me_unauthenticated(client):
    r = client.get("/api/user/me")
    assert r.status_code == 401


def test_get_me_invalid_token(client):
    r = client.get("/api/user/me", headers={"Authorization": "Bearer invalid.token.here"})
    assert r.status_code == 401


# /api/user/me/results

def test_results_empty(client, auth_headers):
    r = client.get("/api/user/me/results", headers=auth_headers)
    assert r.status_code == 200
    assert r.json() == []


def test_results_returns_submitted(client, auth_headers, result_payload):
    client.post("/api/test/submit", json=result_payload, headers=auth_headers)
    r = client.get("/api/user/me/results", headers=auth_headers)
    assert r.status_code == 200
    results = r.json()
    assert len(results) == 1
    assert results[0]["total_questions"] == result_payload["total_questions"]
    assert results[0]["accuracy"] == result_payload["accuracy"]


def test_results_ordered_most_recent_first(client, auth_headers, result_payload):
    payload1 = {**result_payload, "correct_answers": 10, "accuracy": 25.0}
    payload2 = {**result_payload, "correct_answers": 35, "accuracy": 87.5}
    client.post("/api/test/submit", json=payload1, headers=auth_headers)
    client.post("/api/test/submit", json=payload2, headers=auth_headers)
    r = client.get("/api/user/me/results", headers=auth_headers)
    results = r.json()
    assert len(results) == 2
    assert results[0]["correct_answers"] == 35
    assert results[1]["correct_answers"] == 10


def test_results_pagination(client, auth_headers, result_payload):
    for _ in range(5):
        client.post("/api/test/submit", json=result_payload, headers=auth_headers)
    r = client.get("/api/user/me/results?skip=2&limit=2", headers=auth_headers)
    assert r.status_code == 200
    assert len(r.json()) == 2


def test_results_unauthenticated(client):
    r = client.get("/api/user/me/results")
    assert r.status_code == 401


def test_results_do_not_leak_across_users(client, result_payload):
    client.post("/api/auth/register",
        json={"email": "user1@x.com", "username": "user1", "password": "pass1234"})
    client.post("/api/auth/register",
        json={"email": "user2@x.com", "username": "user2", "password": "pass1234"})

    def login(username):
        r = client.post("/api/auth/login", data={"username": username, "password": "pass1234"})
        return {"Authorization": f"Bearer {r.json()['access_token']}"}

    headers1, headers2 = login("user1"), login("user2")
    client.post("/api/test/submit", json=result_payload, headers=headers1)

    r2 = client.get("/api/user/me/results", headers=headers2)
    assert r2.json() == []


# /api/user/me/stats

def test_stats_no_results(client, auth_headers):
    r = client.get("/api/user/me/stats", headers=auth_headers)
    assert r.status_code == 200
    data = r.json()
    assert data["total_tests"] == 0
    assert data["average_accuracy"] == 0
    assert data["average_time"] == 0


def test_stats_correct_aggregation(client, auth_headers, result_payload):
    payload_a = {**result_payload, "accuracy": 80.0, "total_time": 44.0}
    payload_b = {**result_payload, "accuracy": 60.0, "total_time": 45.0}
    client.post("/api/test/submit", json=payload_a, headers=auth_headers)
    client.post("/api/test/submit", json=payload_b, headers=auth_headers)

    r = client.get("/api/user/me/stats", headers=auth_headers)
    data = r.json()
    assert data["total_tests"] == 2
    assert data["average_accuracy"] == round((80.0 + 60.0) / 2, 2)
    assert data["best_accuracy"] == 80.0
    assert data["fastest_time"] == 44.0


def test_stats_unauthenticated(client):
    r = client.get("/api/user/me/stats")
    assert r.status_code == 401


def test_stats_phase_metrics_stored_correctly(client, auth_headers, result_payload):
    client.post("/api/test/submit", json=result_payload, headers=auth_headers)
    results = client.get("/api/user/me/results", headers=auth_headers).json()
    assert results[0]["phase_metrics"] == result_payload["phase_metrics"]
