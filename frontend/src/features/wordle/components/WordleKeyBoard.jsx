// Component to generate the on screen keyboard
import '../styles/WordleKeyBoard.css';

function WordleKeyBoard({
    onLetterInput,
    onBackspace,
    onSubmitGuess,
    currentRow,
    userInput,
    board,
    isSubmitting,
    isRowSubmitted,
    inputRefs,
    guessResults
}) {
    const keyboardRows = [
        ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
        ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
        ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'BACKSPACE']
    ];
    const isDisabled = isSubmitting || isRowSubmitted;
    const letterStatuses = {};

    function handleKeyPress(key){
        if(isDisabled){
            return;
        }

        if(key === 'ENTER'){
            onSubmitGuess();
            // Refocus after hitting enter
            const lastFilledIndex = board[currentRow].findLastIndex(
                letter => letter !== ''
            );
            
            const targetIndex = lastFilledIndex === -1
                ? userInput - 1
                : lastFilledIndex;
                
            // Keep focus within the current row
            if(targetIndex + 1 < userInput){
                inputRefs.current[
                    currentRow * userInput + targetIndex + 1
                ]?.focus();
            }
            else{
                inputRefs.current[
                    currentRow * userInput + targetIndex
                ]?.focus();
            }
        }
        else if(key === 'BACKSPACE'){
            const lastFilledIndex = board[currentRow].findLastIndex(
                letter => letter !== ''
            );

            if (lastFilledIndex !== -1) {
                onBackspace(currentRow, lastFilledIndex);

                // Refocus the letter box after deleting
                inputRefs.current[
                    currentRow * userInput + lastFilledIndex
                ]?.focus();
            }
        }
        else{
            // Find the first empty col in the current row
            const firstEmptyIndex = board[currentRow].findIndex(
                letter => letter === ''
            );

            const targetIndex = firstEmptyIndex === -1
                ? userInput - 1
                : firstEmptyIndex;

            onLetterInput(currentRow, targetIndex, key);

            // Keep focus within the current row
            if(targetIndex + 1 < userInput){
                inputRefs.current[
                    currentRow * userInput + targetIndex + 1
                ]?.focus();
            }
            else{
                inputRefs.current[
                    currentRow * userInput + targetIndex
                ]?.focus();
            }
        }
    }

    // Builds letterStatuses by looping through previous guesses
    guessResults && Object.entries(guessResults)
    .filter(([rowIndex]) => Number(rowIndex) < currentRow)
    .forEach(([rowIndex, results]) => {
        results.forEach((result, colIndex) => {
            const letter = board[rowIndex][colIndex];

            // Only replace a status if the new result is better
            if (
                letterStatuses[letter] === undefined ||
                result > letterStatuses[letter]
            ) {
                letterStatuses[letter] = result;
            }
        });
    }
);

    return (
        <div className="wordle-keyboard">
            {keyboardRows.map((row, rowIndex) => (
                <div className="keyboard-row" key={rowIndex}>
                    {row.map((key) => (
                        <button
                            type="button"
                            className={`keyboard-key ${
                                key === 'ENTER' || key === 'BACKSPACE'
                                    ? 'keyboard-special-key'
                                    : ''
                            } ${
                                letterStatuses[key] === 2
                                    ? 'result-correct'
                                    : letterStatuses[key] === 1
                                    ? 'result-present'
                                    : letterStatuses[key] === 0
                                    ? 'result-absent'
                                    : ''
                            }`}
                            key={key}
                            disabled={isDisabled}
                            onClick={() => handleKeyPress(key)}
                        >
                            {key === 'BACKSPACE' ? '⌫' : key}
                        </button>
                    ))}
                </div>
            ))}
        </div>
    );
}

export default WordleKeyBoard;
