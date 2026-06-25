def test_submit_anonymous(client, result_payload):
    r = client.post("/api/test/submit-anonymous", json=result_payload)
    assert r.status_code == 201
    data = r.json()
    assert data["user_id"] is None
    assert data["total_questions"] == 40


def test_submit_authenticated(client, auth_headers, result_payload):
    r = client.post("/api/test/submit", json=result_payload, headers=auth_headers)
    assert r.status_code == 201
    assert r.json()["user_id"] is not None


def test_submit_missing_field(client):
    r = client.post("/api/test/submit-anonymous", json={"total_time": 45.0})
    assert r.status_code == 422


def test_submit_zero_questions(client, auth_headers):
    r = client.post("/api/test/submit", headers=auth_headers, json={
        "total_time": 45.0,
        "correct_answers": 0,
        "total_questions": 0,
        "accuracy": 0.0,
        "phase_metrics": [{"time": 45.0, "correct": 0, "total": 0, "accuracy": 0.0}],
        "avg_response_time": 0.0,
    })
    assert r.status_code == 201
    assert r.json()["total_questions"] == 0
