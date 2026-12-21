# Wordle Full Stack Assessment

## Background

Wordle is a simple game in which you have to guess a five-letter word. You get six guesses, learning a little more information with each guess, and eventually narrow your guesses down to find the answer.

You can play an online version of Wordle [here](https://www.nytimes.com/games/wordle/index.html).

## Rules

1. Letters that are in the answer and in the right place turn green.
2. Letters that are in the answer but in the wrong place turn yellow.
3. Letters that are not in the answer turn gray.
4. Answers are never plural.
5. Letters can appear more than once. So if your guess includes two of one letter, they may both turn yellow, both turn green, or one could be yellow and the other green.
6. Each guess must be a valid word in Wordle's dictionary. You can't guess ABCDE, for instance.
7. You do not have to include correct letters in subsequent guesses.
8. You have six guesses to solve the Wordle.

## Goal

Your goal is to design and build a full stack Wordle application with both a REST API backend and a React frontend.

In our version of Wordle, there are 2 key differences from the original:

1. **Multiple Games**: The user can create and play as many games as they want.
2. **Configurable Word Length**: The user can configure the number of letters in the target word to be anywhere between 5 to 8 letters, but they will always only have N+1 turns to guess the word. For instance, traditional Wordle involves guessing a five-letter word over six turns, but in our version, the user can pick 7 as the number of letters and get 8 turns to guess the word.

### Backend Requirements

- Build a REST API that supports:
  - Creating a new game (with configurable word length 5-8)
  - Submitting guesses and receiving feedback (green/yellow/gray for each letter)
  - Retrieving game state
  - Validating that guesses are real words
- Use appropriate data storage for game state

### Frontend Requirements

- Build a React UI that allows users to:
  - Start a new game with a selected word length (5-8 letters)
  - Enter guesses via an on-screen keyboard or physical keyboard
  - See feedback for each guess (green/yellow/gray letters)
  - View their guess history for the current game
  - See when they've won or lost

**Use of AI is allowed and encouraged for this assessment.**

### Assumptions
- Rules:
  - Guesses can be plural, but not answers
  - Use 2 different sets of words for valid answer options vs valid guesses
    - Free Source for wordBank: https://github.com/dolph/dictionary/blob/master/enable1.txt
---

## SetUp

### Basic Project Structure
Detailed structures on specified ReadMes
```
wordle-starter/
├── frontend/           # React application (Vite)
├── backend/            # FastAPI application
├── docker-compose.yml
└── README.md
```

### Frontend

The frontend is a React application built with Vite. It is pre-configured with CORS support to communicate with the backend.

```bash
cd frontend
npm install
npm run dev
```

The frontend will be available at `http://localhost:5173`.

**Key files to modify:**
- `frontend/src/App.jsx` - Main application component, start building your UI here
- `frontend/src/App.css` - Application styles
- Add new components in `frontend/src/components/` as needed

### Backend

The backend is a FastAPI application with CORS already configured for the frontend. Before running backend, the backend relies on a set of generated word lists described below. 

### Dependencies

The word bank generator requires the `inflect` Python library to identify plural nouns.
Backend testing uses `pytest` and `httpx` for running tests and testing API endpoints.

Install all project dependencies using:

```bash
cd backend/
pip install -r requirements.txt
```

### Run backend using Docker Compose:

```bash
docker compose up --build
```

This will build and start the backend container with hot-reloading enabled. The API will be available at `http://localhost:8000`.

To run in detached mode (background):

```bash
docker compose up -d --build
```

To stop the container:

```bash
docker compose down
```

API documentation is automatically available at `http://localhost:8000/docs`.

**Key files to modify:**
- `backend/main.py` - Add your API endpoints here
- `backend/requirements.txt` - Add any additional Python dependencies

### Development Workflow

1. Start the backend with `docker compose up --build`
2. Start the frontend with `cd frontend && npm install && npm run dev`
3. Build your API endpoints in `backend/main.py`
4. Build your UI in the `frontend/src/` directory
5. The frontend is configured to make requests to `http://localhost:8000`
6. For ease of testing, wordle_game_routes.py has a # print(game.target_word) in create_wordle_board(). 
Un-comment to display the target_word in terminal upon starting a game

## Technical Decisions

### Word Banks
Separate answer and guess dictionaries are used to ensure
that valid guesses can include words that are not eligible
to be selected as target answers.

### Game State
Each game is assigned a unique identifier and a user_id to 
track of users' scores and ensure the same user is logged-in 
the whole session.

### Guess Evaluation
The backend evaluates each letter using a two-pass approach 
to first handle correctly placed letters and then repeated 
letters to prevent incorrect yellow feedback.

Feedback is given in the form 0, 1, 2 for incorrect, wrong 
place, and correct.

### Authentication
- No user authentication. Supports anonymous users via unique id 
and only saves a user's scores when they play continuously.
- Games are accessible through their unique ids and associated 
user that started the game.

### Data Storage
- Simple in game memory storage that clears once the backend stops.
- Frontend uses sessionStorage that clears any lingering data at the
start and end of every game.