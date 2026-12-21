# Todo: update readme
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routes.wordle_game_routes import router as wordle_game_router
from routes.user_routes import router as user_router

app = FastAPI()

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Routes:
app.include_router(wordle_game_router)
app.include_router(user_router)