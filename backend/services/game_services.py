from collections import Counter
from fastapi import HTTPException
from models.wordle_game import WordleGame
from models.user import User

# Generate the result []
def calculate_guess_result(
    guess: str,
    target_word: str
) -> list[int]:

    freq_map = Counter(target_word)
    result = [0] * len(target_word)

    # Match all correct values first
    for index, char in enumerate(guess):
        if char == target_word[index]:
            result[index] = 2
            freq_map[char] -= 1

    for index, char in enumerate(guess):
        if result[index] == 0 and freq_map.get(char, 0) > 0:
            result[index] = 1
            freq_map[char] -= 1

    return result

# Ensure the user and game is valid
def validate_game_access(game: WordleGame, user: User, user_id: str) -> None:
    if game is None:
        raise HTTPException(
            status_code=404,
            detail="Game not found"
        )
    if user is None:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )
    if game.user_id != user_id:
        raise HTTPException(
            status_code=403,
            detail="Invalid user"
        )