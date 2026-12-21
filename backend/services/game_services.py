from collections import Counter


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