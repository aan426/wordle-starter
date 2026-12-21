from services.game_services import calculate_guess_result


def test_all_letters_correct():
    assert calculate_guess_result("APPLE", "APPLE") == [2, 2, 2, 2, 2]


def test_all_letters_incorrect():
    assert calculate_guess_result("CRANE", "SLOTH") == [0, 0, 0, 0, 0]


def test_letters_in_wrong_positions():
    assert calculate_guess_result("EARTH", "HEART") == [1, 1, 1, 1, 1]


def test_duplicate_letters():
    assert calculate_guess_result("SPEED", "EERIE") == [0,0,1,1,0]