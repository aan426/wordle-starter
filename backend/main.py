from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

import random
from pydantic import BaseModel
from uuid import uuid4
from collections import Counter

class WordleRequest(BaseModel):
    userInput: int # tells FastAPI to expect JSON { "userInput": 5 }, auto converts to int and validates it as an integer

class WordleGuess(BaseModel):
    game_id: str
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
    def __init__(self, target_len: int):
        self.target_len = target_len
        self.target_word = None
        self.guess_bank = set()
        self.freq_map = {}

    # Todo: think about caching
    def initialize_board(self):
        with open(f"wordBank/AnswerBank/{self.target_len}LetterWordAnswers.txt", "r") as ans_file:
            answer_bank = [word.strip().upper() for word in ans_file]

        self.target_word = random.choice(answer_bank).upper()

        with open(f"wordBank/GuessBank/{self.target_len}LetterWordGuesses.txt", "r") as guess_file:
            self.guess_bank = {word.strip().upper() for word in guess_file}

        # incase target word isn't in guess word bank
        self.guess_bank.add(self.target_word)

        self.freq_map = Counter(self.target_word)

    def get_target_word(self):
        return self.target_word
    
# Data Storage of all games
all_games: dict[str, WordleGame] = {}

@app.post("/api/wordle/target-word")
def create_wordle_board(request: WordleRequest):
    word_len = request.userInput
    game = WordleGame(word_len)
    game.initialize_board()
    print(game.target_word)

    game_id = str(uuid4())
    all_games[game_id] = game
    return { "game_id": game_id }

@app.post("/api/wordle/guess")
def verify_guess(guessRequest: WordleGuess):
    user_guess = guessRequest.guess.upper()
    game_id = guessRequest.game_id

    game = all_games.get(game_id)

    if game is None:
        raise HTTPException(
            status_code=404,
            detail="Game not found"
        )
    if user_guess not in game.guess_bank:
        return {"valid": False}

    target_word = game.get_target_word()
    freq_map_copy = game.freq_map.copy()

    result = [0] * len(target_word) 

    # Match all correct values first
    for index, char in enumerate(user_guess):
        if user_guess[index] == target_word[index]:
            result[index] = 2
            freq_map_copy[char] -= 1

    for index, char in enumerate(user_guess):
        if result[index] == 0 and freq_map_copy.get(char, 0) > 0:
            result[index] = 1
            freq_map_copy[char] -= 1

    return {"valid" : True, "result" : result, "win_status" : user_guess == target_word}

@app.get("/api/wordle/target-word/{game_id}")
def get_target_word(game_id: str):
    game = all_games.get(game_id)
    if game is None:
        raise HTTPException(
            status_code=404,
            detail="Game not found"
        )
    return {"target_word" : game.get_target_word()}