import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.main import app
from app.database import Base, get_db

SQLALCHEMY_DATABASE_URL = "sqlite://"

engine = create_engine(
    SQLALCHEMY_DATABASE_URL,
    connect_args={"check_same_thread": False},
    poolclass=StaticPool,
)
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


@pytest.fixture(scope="function", autouse=True)
def setup_db():
    Base.metadata.create_all(bind=engine)
    yield
    Base.metadata.drop_all(bind=engine)


def override_get_db():
    db = TestingSessionLocal()
    try:
        yield db
    finally:
        db.close()


app.dependency_overrides[get_db] = override_get_db


@pytest.fixture
def client():
    return TestClient(app)


@pytest.fixture
def registered_user(client):
    payload = {"email": "test@example.com", "username": "testuser", "password": "testpass123"}
    client.post("/api/auth/register", json=payload)
    return payload


@pytest.fixture
def auth_headers(client, registered_user):
    resp = client.post(
        "/api/auth/login",
        data={"username": registered_user["username"], "password": registered_user["password"]},
    )
    token = resp.json()["access_token"]
    return {"Authorization": f"Bearer {token}"}


@pytest.fixture
def result_payload():
    return {
        "total_time": 45.0,
        "correct_answers": 30,
        "total_questions": 40,
        "accuracy": 75.0,
        "phase_metrics": [{"time": 45.0, "correct": 30, "total": 40, "accuracy": 75.0}],
        "avg_response_time": 1.125,
    }
