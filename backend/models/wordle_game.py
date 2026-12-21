from services.word_bank_services import get_random_answer

# Class for storing target word and guess bank
class WordleGame:
    def __init__(self, target_len: int, user_id: str):
        self._target_len = target_len
        self._target_word = get_random_answer(target_len)

        self._is_finished = False
        self._win_status = False
        # self._guesses_used = 0
        self._guess_history = []

        self._user_id = user_id

    # Fields we want to read only or specifically handle change
    @property
    def guesses_used(self) -> int:
        # Derive guesses-used from history --> not get out of sync
        return len(self._guess_history)

    @property
    def target_len(self) -> int:
        return self._target_len

    @property
    def target_word(self) -> str:
        return self._target_word

    @property
    def is_finished(self) -> bool:
        return self._is_finished

    @property
    def win_status(self) -> bool:
        return self._win_status

    @property
    def guess_history(self) -> list:
        return self._guess_history.copy() # returns copy to prevent outside manipulation

    @property
    def user_id(self) -> str:
        return self._user_id

    # State modification methods

    def add_guess(self, guess: str, result: list[int]) -> None:
        if self._is_finished:
            raise ValueError("Cannot add guesses to a completed game")

        self._guess_history.append({
            "guess": guess,
            "result": result
        })

    def finish_game(self, won: bool) -> None:
        if self._is_finished:
            raise ValueError("Game is already completed")

        self._is_finished = True
        self._win_status = won