from pathlib import Path
from functools import lru_cache
import random

# use base_dir to access files instead of relative paths
BASE_DIR = Path(__file__).resolve().parent.parent

# Cache database once per session
@lru_cache(maxsize=4)
def get_answer_bank(word_len: int) -> tuple[str, ...]:
    file_path = (
        BASE_DIR / "wordBank" / "AnswerBank"
        / f"{word_len}LetterWordAnswers.txt"
    )

    if not file_path.exists():
        raise FileNotFoundError(f"Answer bank not found: {file_path}")

    with open(file_path, "r") as file:
        words = tuple(
            word.strip().upper()
            for word in file
            if word.strip()
        )

    if not words:
        raise ValueError("Answer bank is empty")

    return words


@lru_cache(maxsize=4)
def get_guess_bank(word_len: int) -> frozenset[str]:
    file_path = (
        BASE_DIR / "wordBank" / "GuessBank"
        / f"{word_len}LetterWordGuesses.txt"
    )

    if not file_path.exists():
        raise FileNotFoundError(f"Guess bank not found: {file_path}")

    with open(file_path, "r") as file:
        words = frozenset(
            word.strip().upper()
            for word in file
            if word.strip()
        )

    if not words:
        raise ValueError("Guess bank is empty")

    return words

#  Methods relating to database checking
def get_random_answer(word_len: int) -> str:
    answer_bank = get_answer_bank(word_len)
    return random.choice(answer_bank)


def is_valid_guess(word_len: int, guess: str, target_word: str) -> bool:
    return guess.upper() in get_guess_bank(word_len) or guess.upper() == target_word