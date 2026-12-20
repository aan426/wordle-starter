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

- Problems:
  - Where to get a valid list of answers and guesses for characters 5 - 8 in length
    - Solution: 
      - Free Source for wordBank: https://github.com/dolph/dictionary/blob/master/enable1.txt
      - Script a filter for all words by length and plurality
  - How to determine plurality
    - Solution:
      - Use python inflex library
  - Set up the grid 
    - Solution:
      - useState() of a 2D array, limit the row using .map()
      - gridTemplateColumns: 'repeat()' lets me create as many columns, of equal size
  - How to automatically move from one box to the next/previous box
    - Solution:
      - Use useRef()
        why:
          - safer to use with React than DOM methods
            - component encapsulation & reusability
              - each reference is unique and you can render the components many times
            - synchronizes with React Lifecycle
              - will automatically reset ref.current to null is the element is deleted
            - works with Reacts render engine
              - focusing on a input, playing a video, scrolling 
          - creates objects that store info between renders
            - we can store each HTML reference between each input
              --> each input causes a re-render because of useState, but we don't need to change anything visually when storing the html divs
    - Losing game Id when page refreshes
      - Solution:
        - use sessionStorage, but it won't save information if the tab is exited (fine since we're not using an account)
    - Changing tile color with animation
      - Solution:
        - use React with css animation instead of DOM manipulation for better consistency, persistence, and maintanence
    - Auto scroll to next line
      - Solution:
        - useEffect allows a rerender to complete before performing an operation based on a useState variable change
    - Add on screen keyboard
      - Solution:
        - using HTML and CSS over prebuilt keyboards
          - better control over design and abilities
    - Adding user_id, deciding who owns the game info and what verifications should be required
      - Originally went with just saving game_id on sessionStorage
      - Added user_id to game for score abilities
        - added complications for each backend route, what checks need to be done and how to get the information. Should frontend keep user_id or just get it from backend
      - Solution:
        - added user_id to session_state and if the user_id went stale, it would be recreated in the backend
        - why: clearer user_id persistence from frontend to backend
---

## Getting Started

This repository includes boilerplate code to help you get started quickly.

### Project Structure

```
wordle-starter/
├── frontend/           # React application (Vite)
├── backend/            # FastAPI application
│   ├── main.py
│   ├── requirements.txt
│   └── Dockerfile
├── docker-compose.yml
└── README.md
```

### Frontend

The frontend is a React application built with Vite. It is pre-configured with CORS support to communicate with the backend.

### env file
create an .env file in frontend/ and copy the content from .env.example

### run frontend local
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

Run backend using Docker Compose:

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

## Word List Generator

The project includes a Python script that generates Wordle guess and answer banks using the `enable1.txt` word list. The script separates plural words into guessBank but not answerBank.

### Dependencies

The generator requires the `inflect` Python library to identify plural nouns.

Install all project dependencies using:

```bash
cd backend/
pip install -r requirements.txt
```

### Run script:
from backend
```bash
cd wordBank/
python filterEnable1List.py
```

### File Structure
```
wordBank/
├── filterEnable1List.py
├── enable1.txt
├── GuessBank/
│   ├── 5LetterWordGuesses.txt
│   ├── 6LetterWordGuesses.txt
│   ├── 7LetterWordGuesses.txt
│   └── 8LetterWordGuesses.txt
└── AnswerBank/
    ├── 5LetterWordAnswers.txt
    ├── 6LetterWordAnswers.txt
    ├── 7LetterWordAnswers.txt
    └── 8LetterWordAnswers.txt
```