from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

import random
from pydantic import BaseModel

class WordleRequest(BaseModel):
    userInput: int # tells FastAPI to expect JSON { "userInput": 5 }, auto converts to int and validates it as an integer

app = FastAPI()

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global Variables
# guess_bank = set()

@app.get("/")
def read_root():
    return {"message": "Hello World"}


@app.get("/health")
def health_check():
    return {"status": "healthy"}

@app.post("/api/wordle/board")
def create_wordle_board(request: WordleRequest):
    word_len = request.userInput

    with open(f"wordBank/AnswerBank/{word_len}LetterWordAnswers.txt", "r") as ans_file:
        answer_bank = [word.strip() for word in ans_file]

    # with open(f"AnswerBank/{word_len}LetterWordGuesses.txt", "r") as ans_file:
    #     guess_bank = {word.strip() for word in ans_file}

    target_word = random.choice(answer_bank)
    # Placeholder for the actual logic to create the Wordle board
    return {"message": target_word}