from services.word_bank_services import get_answer_bank

def test_answer_bank_is_cached():
    bank1 = get_answer_bank(5)
    bank2 = get_answer_bank(5)

    assert bank1 is bank2


def test_answer_bank_contains_uppercase_words():
    bank = get_answer_bank(5)

    assert len(bank) > 0
    assert all(word == word.upper() for word in bank)


def test_answer_bank_has_correct_word_length():
    bank = get_answer_bank(5)

    assert all(len(word) == 5 for word in bank)