from models.user import User


def test_user_initializes_with_zero_stats():
    user = User()

    assert user.win_score == 0
    assert user.total_games == 0


def test_record_win():
    user = User()

    user.record_win()

    assert user.win_score == 1
    assert user.total_games == 1


def test_record_loss():
    user = User()

    user.record_loss()

    assert user.win_score == 0
    assert user.total_games == 1


def test_multiple_games():
    user = User()

    user.record_win()
    user.record_loss()
    user.record_win()

    assert user.win_score == 2
    assert user.total_games == 3