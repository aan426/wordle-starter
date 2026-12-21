# Ensures both route files access the same storage object
from models.wordle_game import WordleGame
from models.user import User

# # Data Storage of all games [game_id, Game obj]
all_games: dict[str, WordleGame] = {}

# # Data Storage for all users [user_id, User obj]
all_users: dict[str, User] = {}