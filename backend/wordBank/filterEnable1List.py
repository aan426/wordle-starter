# Guesses can be plural, must be real words
# Answers cannot be plural, must be real words

import inflect
checker = inflect.engine()


# readFile = open("enable1.txt", "r") # would need to explicity close the file after reading it
with open("enable1.txt", "r") as readFile: # automatically closes the file after reading it
    with open("GuessBank/5LetterWordGuesses.txt", "w") as writeGuessFile5, \
        open ("GuessBank/6LetterWordGuesses.txt", "w") as writeGuessFile6, \
        open ("GuessBank/7LetterWordGuesses.txt", "w") as writeGuessFile7, \
        open ("GuessBank/8LetterWordGuesses.txt", "w") as writeGuessFile8, \
        open("AnswerBank/5LetterWordAnswers.txt", "w") as writeAnswerFile5, \
        open ("AnswerBank/6LetterWordAnswers.txt", "w") as writeAnswerFile6, \
        open ("AnswerBank/7LetterWordAnswers.txt", "w") as writeAnswerFile7, \
        open ("AnswerBank/8LetterWordAnswers.txt", "w") as writeAnswerFile8:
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