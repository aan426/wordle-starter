from fastapi import APIRouter, HTTPException
from uuid import uuid4

from models.user import User
from storage import all_users

router = APIRouter(tags=["Users"])


# Create New User
@router.post("/api/wordle/user")
def create_user():
    user_id = str(uuid4())

    all_users[user_id] = User()

    return {
        "user_id": user_id,
        "win_score": 0,
        "total_games": 0
    }

# Get user's scores
@router.get("/api/wordle/score/{user_id}")
def get_user_scores(user_id : str):
    user = all_users.get(user_id)

    if user is None:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    return {
        "win_score": user.win_score,
        "total_games": user.total_games
    }

# delete user
@router.delete("/api/wordle/user/{user_id}")
def delete_user(user_id: str):
    user = all_users.get(user_id)

    if user is None:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    del all_users[user_id]

    return {
        "message": "User deleted successfully"
    }