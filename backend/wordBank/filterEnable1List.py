# Guesses can be plural, must be real words
# Answers cannot be plural, must be real words

import inflect
from pathlib import Path

checker = inflect.engine()

# Get Python script directory, allows the script to run from any directory
BASE_DIR = Path(__file__).resolve().parent

# input and output file paths
input_file_path = BASE_DIR / "enable1.txt"

guess_bank_dir = BASE_DIR / "GuessBank"
answer_bank_dir = BASE_DIR / "AnswerBank"

# Create AnswerBank and GuessBank files if they don't exist
guess_bank_dir.mkdir(parents=True, exist_ok=True)
answer_bank_dir.mkdir(parents=True, exist_ok=True)

# readFile = open("enable1.txt", "r") # would need to explicity close the file after reading it
with open(input_file_path, "r") as readFile: # automatically closes the file after reading it
    with open(guess_bank_dir / "5LetterWordGuesses.txt", "w") as writeGuessFile5, \
        open(guess_bank_dir / "6LetterWordGuesses.txt", "w") as writeGuessFile6, \
        open(guess_bank_dir / "7LetterWordGuesses.txt", "w") as writeGuessFile7, \
        open(guess_bank_dir / "8LetterWordGuesses.txt", "w") as writeGuessFile8, \
        open(answer_bank_dir / "5LetterWordAnswers.txt", "w") as writeAnswerFile5, \
        open(answer_bank_dir / "6LetterWordAnswers.txt", "w") as writeAnswerFile6, \
        open(answer_bank_dir / "7LetterWordAnswers.txt", "w") as writeAnswerFile7, \
        open(answer_bank_dir / "8LetterWordAnswers.txt", "w") as writeAnswerFile8:
        for line in readFile:
            # print(line.strip()) # .strip() removes the whitespace and newline character at the end of each line
            word = line.strip()
            if len(word) == 5:
                writeGuessFile5.write(word + "\n")
                if not checker.singular_noun(word):
                    writeAnswerFile5.write(word + "\n")
            elif len(word) == 6:
                writeGuessFile6.write(word + "\n")
                if not checker.singular_noun(word):
                    writeAnswerFile6.write(word + "\n")
            elif len(word) == 7:
                writeGuessFile7.write(word + "\n")
                if not checker.singular_noun(word):
                    writeAnswerFile7.write(word + "\n")
            elif len(word) == 8:
                writeGuessFile8.write(word + "\n")
                if not checker.singular_noun(word):
                    writeAnswerFile8.write(word + "\n")