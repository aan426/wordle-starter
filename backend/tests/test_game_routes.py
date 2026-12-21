from fastapi.testclient import TestClient
from main import app

client = TestClient(app)


def test_create_user():
    response = client.post("/api/wordle/user")

    assert response.status_code == 200

    data = response.json()

    assert "user_id" in data
    assert data["win_score"] == 0
    assert data["total_games"] == 0


def test_create_game():
    response = client.post(
        "/api/wordle/game",
        json={"user_input": 5}
    )

    assert response.status_code == 200

    data = response.json()

    assert "game_id" in data
    assert "user_id" in data