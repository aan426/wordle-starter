## Word List Generator

The project includes a Python script that generates Wordle guess and answer banks using the `enable1.txt` word list. The script separates plural words into guessBank but not answerBank.

### Run script:
Only run the script if wordBank/AnswerBank/ or wordBank/GuessBank/ is empty since there were words that were manually removed from AnswerBank due to appropriateness. If AnswerBank/ and GuessBank/ do not exist, create them first

from backend/
```bash
cd wordBank/
python filterEnable1List.py
```

### Run Backend Tests
Some simple tests to ensure backend is working properly

```
cd backend/
python -m pytest
```
### Backend Architecture
Game logic, word-bank operations, and API routes are separated 
to improve maintainability and testability.

### Basic File Structure
```
backend/
├── models/
│   ├── __init__.py
│   ├── user.py
│   └── wordle_game.py
│
├── routes/
│   ├── __init__.py
│   ├── user_routes.py
│   └── wordle_game_routes.py
|
├── services/
│   ├── __init__.py
│   ├── game_services.py
│   └── word_bank_services.py
|
├── tests/
│   ├── __init__.py
│   ├── test_game_routes.py
│   ├── test_game_services.py
│   ├── test_user_class.py
│   ├── test_word_bank_services.py
│   └── test_wordle_game_services.py
│
├── wordBank/
│   ├── AnswerBank/
│   │   ├── 5LetterWordAnswers.txt
│   │   ├── 6LetterWordAnswers.txt
│   │   ├── 7LetterWordAnswers.txt
│   │   └── 8LetterWordAnswers.txt
│   │
│   ├── GuessBank/
│   │   ├── 5LetterWordGuesses.txt
│   │   ├── 6LetterWordGuesses.txt
│   │   ├── 7LetterWordGuesses.txt
│   │   └── 8LetterWordGuesses.txt
│   │
│   ├── enable1.txt
│   └── filterEnable1List.py
│
├── storage.py
├── main.py
├── README.md
└── requirements.txt
```

File / Directory	Responsibility
- routes/ – Contains API endpoints separated for WordleGame and User.
- services/ – Contains reusable application logic.
- models/ – Contains WordleGame and User data models.
- tests/ – Contains automated backend tests for services and API routes.
- wordBank/ – Contains word lists and script used to generate and filter Wordle word banks.
    - GuessBank/ – Contains accepted guesses for each supported word length (5–8 letters).
    - AnswerBank/ – Contains possible target answers for each supported word length (5–8 letters).
- storage.py – Maintains shared in-memory dictionaries for games and users.
- main.py – Initializes FastAPI, configures CORS, and registers API routers.
- requirements.txt – Lists Python dependencies

## Data Storage
- all_games = Stores WordleGame object index by game_id
- all_users = Stores User object index by user_id

## End points

### Wordle Game Routes (/api/wordle)
Creates a new Wordle game.
- POST  /game 

Submits and validates a guess.
- POST  /guess 

Retrieves the current game state and guess history.
- GET   /game/{game_id}/{user_id} 

Retrieves the target word after game completion.
- GET   /target-word/{game_id}/{user_id}

Deletes a completed game.
- DELETE /game/{game_id}/{user_id}

### User Routes (/api/wordle)
Creates a new user
- POST   /user

Retrieves user stats
- GET    /score/{user_id}

Delete user
- DELETE /user/{user_id}