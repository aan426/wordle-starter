# Todo: separate parts of the file?
# Turn guess Bank and ans bank into a dictionary? or a cache?

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from uuid import uuid4

# Methods from services/
from services.word_bank_services import is_valid_guess
from services.game_services import (
    calculate_guess_result,
    validate_game_access
)

# import classes from models/
from models.wordle_game import WordleGame
from models.user import User

# Schema
class WordleRequest(BaseModel):
    user_input: int = Field(ge=5, le=8) # tells FastAPI to expect JSON { "user_input": 5 }, auto converts to int and validates it as an integer
    user_id: str | None = None # Optional only for creating a new game

class WordleGuess(BaseModel):
    game_id: str
    user_id: str
    guess: str

app = FastAPI()

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Data Storage of all games [game_id, Game obj]
all_games: dict[str, WordleGame] = {}
# Data Storage for all users [user_id, User obj]
all_users: dict[str, User] = {}

# Routes:

# Create a new game object
@app.post("/api/wordle/game")
def create_wordle_board(request: WordleRequest):
    user_id = request.user_id

    if user_id:
        if user_id not in all_users: # stale user id or can't be a value that's not in the dictionary
            raise HTTPException(
                status_code=404,
                detail="User not found"
            )
    else: # user id can start empty
        user_id = str(uuid4())
        all_users[user_id] = User()
    
    word_len = request.user_input
    if word_len < 5 or word_len > 8:
        raise HTTPException(
            status_code=400,
            detail="Guess must be exactly 5-8 letters long"
        )
    game = WordleGame(word_len, user_id)
    
    print(game.target_word) # for testing purpose, this is left in

    game_id = str(uuid4())
    all_games[game_id] = game
    return { "game_id": game_id, "user_id": user_id }

# Verify a guess and update game state
@app.post("/api/wordle/guess")
def verify_guess(guessRequest: WordleGuess):
    
    user_guess = guessRequest.guess.upper()
    game_id = guessRequest.game_id
    user_id = guessRequest.user_id

    user = all_users.get(user_id)
    game = all_games.get(game_id)

    # if game is None:
    #     raise HTTPException(
    #         status_code=404,
    #         detail="Game not found"
    #     )
    # if user is None:
    #     raise HTTPException(
    #         status_code=404,
    #         detail="User not found"
    #     )
    # if game.user_id != user_id:
    #     raise HTTPException(
    #         status_code=403,
    #         detail="Invalid user"
    #     )
    validate_game_access(game, user, user_id)
    if game.is_finished:
        raise HTTPException(
            status_code=403,
            detail="Game already completed"
        )
    
    
    target_word = game.target_word
    valid_guess = is_valid_guess(game.target_len, user_guess, target_word)
    if not valid_guess:
        return {"valid": False}

    result = calculate_guess_result(
        user_guess,
        target_word
    )

    game.add_guess(user_guess, result)

    if user_guess == target_word:
        game.finish_game(won=True)
        user.record_win()

    elif game.guesses_used >= game.target_len + 1:
        game.finish_game(won=False)
        user.record_loss()

    return {"valid" : True, "result" : result, "win_status" : game.win_status}

# Get game state by game_id and user_id
@app.get("/api/wordle/game/{game_id}/{user_id}")
def get_game_state(game_id: str, user_id: str):

    user = all_users.get(user_id)
    game = all_games.get(game_id)

    # if game is None:
    #     raise HTTPException(
    #         status_code=404,
    #         detail="Game not found"
    #     )
    # if user is None:
    #     raise HTTPException(
    #         status_code=404,
    #         detail="User not found"
    #     )
    # if game.user_id != user_id:
    #     raise HTTPException(
    #         status_code=403,
    #         detail="Invalid user"
    #     )
    validate_game_access(game, user, user_id)
    

    return {
        "game_id": game_id,
        "user_id": game.user_id,
        "user_input": game.target_len,
        "guesses_used": game.guesses_used,
        "guess_history": game.guess_history,
        "is_finished": game.is_finished,
        "win_status": game.win_status
    }

# Get target word by game_id and user_id
@app.get("/api/wordle/target-word/{game_id}/{user_id}")
def get_target_word(game_id: str, user_id: str):
    user = all_users.get(user_id)
    game = all_games.get(game_id)

    # if game is None:
    #     raise HTTPException(
    #         status_code=404,
    #         detail="Game not found"
    #     )
    # if user is None:
    #     raise HTTPException(
    #         status_code=404,
    #         detail="User not found"
    #     )
    # if game.user_id != user_id:
    #     raise HTTPException(
    #         status_code=403,
    #         detail="Invalid user"
    #     )
    validate_game_access(game, user, user_id)

    if not game.is_finished:
        raise HTTPException(
            status_code=403,
            detail="Game not completed"
        )
    return {"target_word" : game.target_word}

# Delete game by game_id and user_id
@app.delete("/api/wordle/game/{game_id}/{user_id}")
def delete_game(game_id: str, user_id: str):
    user = all_users.get(user_id)
    game = all_games.get(game_id)

    # if game is None:
    #     raise HTTPException(
    #         status_code=404,
    #         detail="Game not found"
    #     )
    # if user is None:
    #     raise HTTPException(
    #         status_code=404,
    #         detail="User not found"
    #     )
    # if game.user_id != user_id:
    #     raise HTTPException(
    #         status_code=403,
    #         detail="Invalid user"
    #     )
    validate_game_access(game, user, user_id)

    if not game.is_finished:
        raise HTTPException(
            status_code=403,
            detail="Game not completed"
        )

    del all_games[game_id]

    return {
        "message": "Game deleted successfully"
    }

# Create New User
@app.post("/api/wordle/user")
def create_user():
    user_id = str(uuid4())

    all_users[user_id] = User()

    return {
        "user_id": user_id,
        "win_score": 0,
        "total_games": 0
    }

@app.get("/api/wordle/score/{user_id}")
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