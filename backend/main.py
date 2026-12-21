# Todo: separate parts of the file?
# Turn guess Bank and ans bank into a dictionary? or a cache?

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

# moved to services
# import random
# from pathlib import Path
from services.word_bank_services import (
    get_random_answer,
    is_valid_guess
)
from services.game_services import calculate_guess_result

from pydantic import BaseModel
from uuid import uuid4
from collections import Counter


# use base_dir to access files instead of relative paths
# BASE_DIR = Path(__file__).resolve().parent

class WordleRequest(BaseModel):
    user_input: int # tells FastAPI to expect JSON { "user_input": 5 }, auto converts to int and validates it as an integer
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

# Class for storing target word and guess bank
class WordleGame:
    def __init__(self, target_len: int, user_id: str):
        self.target_len = target_len
        self.target_word = get_random_answer(target_len)
        self.freq_map = Counter(self.target_word)

        self.is_finished = False
        self.win_status = False
        self.guesses_used = 0
        self.guess_history = []
        self.user_id = user_id

    # Todo: think about caching
    # def initialize_board(self):
    #     answer_file_path = BASE_DIR / "wordBank" / "AnswerBank" / f"{self.target_len}LetterWordAnswers.txt"
    #     if not answer_file_path.exists():
    #         raise FileNotFoundError(f"Answer bank not found: {answer_file_path}")
        
    #     with open(answer_file_path, "r") as ans_file:
    #         answer_bank = [word.strip().upper() for word in ans_file]

    #     if not answer_bank:
    #         raise ValueError("Answer bank is empty")
    
    #     self.target_word = random.choice(answer_bank).upper()

    #     guess_file_path = BASE_DIR / "wordBank" / "GuessBank" / f"{self.target_len}LetterWordGuesses.txt"
    #     if not guess_file_path.exists():
    #         raise FileNotFoundError(f"Guess bank not found: {guess_file_path}")
        
    #     with open(guess_file_path, "r") as guess_file:
    #         self.guess_bank = {word.strip().upper() for word in guess_file}

    #     if not self.guess_bank:
    #         raise ValueError("Answer bank is empty")
        
    #     # incase target word isn't in guess word bank
    #     self.guess_bank.add(self.target_word)

    #     self.freq_map = Counter(self.target_word)

    def get_target_word(self):
        return self.target_word

    def get_is_finished(self):
        return self.is_finished

    def set_is_finished(self, is_finished: bool):
        self.is_finished = is_finished

    def get_guesses_used(self):
        return self.guesses_used
    
    def incr_guesses_used(self):
        self.guesses_used += 1

class User:
    def __init__(self):
        self.win_score = 0
        self.total_games = 0

    def get_win_score(self):
        return self.win_score

    def incr_win_score(self):
        self.win_score += 1

    def get_total_games(self):
        return self.total_games

    def incr_total_games(self):
        self.total_games += 1

# Data Storage of all games [game_id, Game obj]
all_games: dict[str, WordleGame] = {}
# Data Storage for all users [user_id, User obj]
all_users: dict[str, User] = {}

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
    # game.initialize_board()
    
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

    if game is None:
        raise HTTPException(
            status_code=404,
            detail="Game not found"
        )
    if user is None:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )
    if game.is_finished:
        raise HTTPException(
            status_code=403,
            detail="Game already completed"
        )
    if game.user_id != user_id:
        raise HTTPException(
            status_code=403,
            detail="Invalid user"
        )
    
    # if user_guess not in game.guess_bank:
    #     return {"valid": False}
    target_word = game.get_target_word()
    valid_guess = is_valid_guess(game.target_len, user_guess, target_word)
    if not valid_guess:
        return {"valid": False}
    
    # freq_map_copy = game.freq_map.copy()

    # result = [0] * len(target_word) 

    # # Match all correct values first
    # for index, char in enumerate(user_guess):
    #     if user_guess[index] == target_word[index]:
    #         result[index] = 2
    #         freq_map_copy[char] -= 1

    # for index, char in enumerate(user_guess):
    #     if result[index] == 0 and freq_map_copy.get(char, 0) > 0:
    #         result[index] = 1
    #         freq_map_copy[char] -= 1

    result = calculate_guess_result(
        user_guess,
        game.target_word
    )
        
    game.incr_guesses_used()

    game.guess_history.append({
        "guess": user_guess,
        "result": result
    })

    if user_guess == target_word:
        game.set_is_finished(True)
        game.win_status = True
        user.incr_win_score()
        user.incr_total_games()

    elif game.get_guesses_used() >= game.target_len + 1:
        game.set_is_finished(True)
        game.win_status = False
        user.incr_total_games()

    return {"valid" : True, "result" : result, "win_status" : game.win_status}

# Get game state by game_id and user_id
@app.get("/api/wordle/game/{game_id}/{user_id}")
def get_game_state(game_id: str, user_id: str):

    user = all_users.get(user_id)
    game = all_games.get(game_id)

    if game is None:
        raise HTTPException(
            status_code=404,
            detail="Game not found"
        )
    if user is None:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )
    if game.user_id != user_id:
        raise HTTPException(
            status_code=403,
            detail="Invalid user"
        )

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

    if game is None:
        raise HTTPException(
            status_code=404,
            detail="Game not found"
        )
    if user is None:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )
    if game.user_id != user_id:
        raise HTTPException(
            status_code=403,
            detail="Invalid user"
        )
    if not game.is_finished:
        raise HTTPException(
            status_code=403,
            detail="Game not completed"
        )
    return {"target_word" : game.get_target_word()}

# Delete game by game_id and user_id
@app.delete("/api/wordle/game/{game_id}/{user_id}")
def delete_game(game_id: str, user_id: str):
    user = all_users.get(user_id)
    game = all_games.get(game_id)

    if game is None:
        raise HTTPException(
            status_code=404,
            detail="Game not found"
        )
    if user is None:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )
    if game.user_id != user_id:
        raise HTTPException(
            status_code=403,
            detail="Invalid user"
        )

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
        "win_score": user.get_win_score(),
        "total_games": user.get_total_games()
    }