# Infinite Wordle

## Background

Infinite Wordle is a twist on the Wordle game. You can change the word length and replay infinite times.

You can play an online version of Wordle [here](https://www.nytimes.com/games/wordle/index.html).

## Rules

1. You enter a value 5-8 to begin a new game.
2. You have to fill out each box in order and enter a valid word.
3. If the guess is validL
  - Letters that are in the right place turn green.
  - Letters that are in the target word but in the wrong place turn yellow.
  - Letters that are not in the target word turn gray.
4. Answers are never plural.
5. You have the length of target word plus 1 guesses to solve the Wordle.
6. You can return to selecting a word length and keep your current scores.
7. Once the game is complete you can see your current scores.
8. You have the option to play again or exit, but once you exit all of your scores are gone.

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

### Development Workflow

1. Start the backend with `docker compose up --build`
2. Start the frontend with `cd frontend && npm install && npm run dev`
3. Build your API endpoints in `backend/main.py`
4. Build your UI in the `frontend/src/` directory
5. The frontend is configured to make requests to `http://localhost:8000`
6. For ease of testing, wordle_game_routes.py has a # print(game.target_word) in create_wordle_board(). 
Un-comment to display the target_word in terminal upon starting a game

## Technical Decisions

### Authentication
- No user authentication. Supports anonymous users via unique id 
and only saves a user's scores when they play continuously.
- Games are accessible through their unique ids and associated 
user that started the game.

### Data Storage
- Simple in game memory storage that clears once the backend stops.
- Frontend uses sessionStorage that clears any lingering data at the
start and end of every game.
