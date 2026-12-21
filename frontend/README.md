# Infinite Wordle FrontEnd

## Technologies Used

### Frontend
- React
- JavaScript
- CSS
- Vite

### Features
- Configurable Word Length: Choose a target word length between 5 and 8 letters.
- Interactive Keyboard: Submit guesses using either the on-screen keyboard or physical keyboard.
- Guess Feedback: Letters are color-coded to indicate correct letters and positions.
- Guess History: View previous guesses and their feedback.
- Game Timer: Track how long it takes to solve the word.
- Score Tracking: View wins and total games played.
- Game Results: Displays a win or loss screen with the target word and current scores.
- Session Management: Preserves game and user information across page refreshes using sessionStorage.

### Frontend Project Structure
```
frontend/
├── public/
├── src/
│   ├── assets/
│   │
│   ├── features/
│   │   ├── end-screen/
│   │   │   ├── EndScreen.jsx
│   │   │   └── EndScreen.css
│   │   │
│   │   ├── wordle/
│   │   │   ├── components/
│   │   │   │   ├── LetterBox.jsx
│   │   │   │   ├── WordleKeyBoard.jsx
│   │   │   │   ├── WordleRow.jsx
│   │   │   │   ├── WordleScore.jsx
│   │   │   │   └── WordleTimer.jsx
│   │   │   │
│   │   │   ├── hooks/
│   │   │   │   └── useWordleGame.js
│   │   │   │
│   │   │   ├── styles/
│   │   │   │   ├── WordleBoard.css
│   │   │   │   ├── WordleKeyBoard.css
│   │   │   │   ├── WordleScore.css
│   │   │   │   └── WordleTimer.css
│   │   │   │
│   │   │   └── WordleBoard.jsx
│   │   │
│   │   ├── home/
│   │   │   ├── HomePage.jsx
│   │   │   └── HomePage.css
│   │   │
│   │   └── wordle-choice/
│   │       ├── WordleChoice.jsx
│   │       └── WordleChoice.css
│   │
│   ├── services/
│   │   └── wordleApi.js
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── config.js
│   ├── index.css
│   └── main.jsx
│
├── .env.example
├── index.html
├── package.json
├── README.md
└── vite.config.js
```

Folder Organization
- features/ – Feature-specific components, styles, and logic.
    - end-screen/ – Displays the end-of-game screen.
    - wordle/ – Contains the main Wordle game, including reusable components, custom hooks, and styles.
    - home/ – Contains the homepage.
    - wordle-choice/ – Handles Wordle game mode selection.
- services/ – Handles most communication with the backend API 
    - wordle/hooks/useWordleGame handles game logic and communication.
- App.jsx – Main application component.
- config.js – Application configuration.
- main.jsx – Application entry point.

## Design Decisions
### User ID Management
- Users are assigned a unique ID by the backend.
- Existing user IDs can be reused across multiple games.
- Previously stored user IDs are verified against the backend before reuse.
- If a user ID is stale (the user no longer exists), it is removed from sessionStorage, allowing a new user to be created.

### Session Management
- Game and user information is stored in sessionStorage to preserve the current session across page refreshes.
- Previous game information is cleared when entering game selection or exiting a game.
- Users can start another game while retaining their existing user ID and scores.

### API Communication
- Shared API requests are organized in services/wordleApi.js.
- Game-specific API communication and state management are handled within useWordleGame.js.
- API errors are caught and handled by the components responsible for displaying the corresponding information.