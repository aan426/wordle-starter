from models.wordle_game import WordleGame


def test_game_initializes_correctly():
    game = WordleGame(5, "user123")

    assert game.target_len == 5
    assert game.user_id == "user123"
    assert game.guesses_used == 0
    assert game.is_finished is False


def test_guesses_used_derived_from_history():
    game = WordleGame(5, "user123")

    game.add_guess("CRANE", [0, 1, 0, 0, 0])

    assert game.guesses_used == 1


def test_guess_history_returns_copy():
    game = WordleGame(5, "user123")

    history = game.guess_history
    history.append({"guess": "CRANE", "result": [0, 0, 0, 0, 0]})

    assert game.guesses_used == 0


def test_finish_game():
    game = WordleGame(5, "user123")

    game.finish_game(won=True)

    assert game.is_finished is True
    assert game.win_status is True