# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

### Frontend Project Structure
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

Folder Organization
- features/ – Feature-specific components, styles, and logic.
    - end-screen/ – Displays the end-of-game screen.
    - wordle/ – Contains the main Wordle game, including reusable components, custom hooks, and styles.
    - home/ – Contains the homepage.
    - wordle-choice/ – Handles Wordle game mode selection.
- services/ – Handles most communication with the backend API 
    - wordle/hooks/useWordleGame handles wordle communication.
- App.jsx – Main application component.
- config.js – Application configuration.
- main.jsx – Application entry point.

## Decisions
- User Id can start empty or be reused from a past game. If the Id is stale, 
the user id is deleted and recreated
- If backend restarts, navigation from endscreen and wordle board still work,
but all data saved is lost (like starting from a new user)