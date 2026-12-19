// Component to generate the on screen keyboard
import './WordleKeyboard.css';

function WordleKeyboard({
    onLetterInput,
    onBackspace,
    onSubmitGuess,
    currentRow,
    userInput,
    board,
    isSubmitting,
    isRowSubmitted,
    inputRefs
}) {
    const keyboardRows = [
        ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
        ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
        ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'BACKSPACE']
    ];
    const isDisabled = isSubmitting || isRowSubmitted;

    function handleKeyPress(key){
        if(isDisabled){
            return;
        }

        if(key === 'ENTER'){
            onSubmitGuess();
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

            if (firstEmptyIndex !== -1) {
                onLetterInput(currentRow, firstEmptyIndex, key);
            }
        }
    }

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
                            }`}
                            key={key}
                            disabled={isDisabled} //prevents button from being pushed if disabled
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

export default WordleKeyboard;
