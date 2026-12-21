class User:
    def __init__(self):
        self._win_score = 0
        self._total_games = 0

    @property
    def win_score(self) -> int:
        return self._win_score

    @property
    def total_games(self) -> int:
        return self._total_games

    def record_win(self) -> None:
        self._win_score += 1
        self._total_games += 1

    def record_loss(self) -> None:
        self._total_games += 1