# Ensures both route files access the same storage object
from models.wordle_game import WordleGame
from models.user import User

all_games: dict[str, WordleGame] = {}
all_users: dict[str, User] = {}