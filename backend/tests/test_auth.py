def test_register_success(client):
    r = client.post("/api/auth/register",
        json={"email": "a@b.com", "username": "alice", "password": "secret123"})
    assert r.status_code == 201
    data = r.json()
    assert data["email"] == "a@b.com"
    assert data["username"] == "alice"
    assert "password" not in data


def test_register_duplicate_email(client):
    payload = {"email": "a@b.com", "username": "alice", "password": "secret123"}
    client.post("/api/auth/register", json=payload)
    r = client.post("/api/auth/register", json={**payload, "username": "alice2"})
    assert r.status_code == 400


def test_register_duplicate_username(client):
    payload = {"email": "a@b.com", "username": "alice", "password": "secret123"}
    client.post("/api/auth/register", json=payload)
    r = client.post("/api/auth/register", json={**payload, "email": "b@b.com"})
    assert r.status_code == 400


def test_login_success(client, registered_user):
    r = client.post("/api/auth/login",
        data={"username": registered_user["username"], "password": registered_user["password"]})
    assert r.status_code == 200
    assert "access_token" in r.json()
    assert r.json()["token_type"] == "bearer"


def test_login_wrong_password(client, registered_user):
    r = client.post("/api/auth/login",
        data={"username": registered_user["username"], "password": "wrongpassword"})
    assert r.status_code == 401


def test_login_unknown_user(client):
    r = client.post("/api/auth/login",
        data={"username": "ghost", "password": "anything"})
    assert r.status_code == 401
