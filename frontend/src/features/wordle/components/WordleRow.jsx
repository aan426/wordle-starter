import LetterBox from './LetterBox.jsx'

function WordleRow({
    rowLetters,
    rowIndex,
    currentRow, 
    currRowGuessResults, 
    boxSize,
    userInput,
    inputRefs, 
    onLetterInput,
    onBackspace,
    onSubmitGuess,
    onRevealComplete
}) {

    const firstFreeCol = rowLetters.findIndex(
        letter => letter === ''
    );
    const targetIndex = firstFreeCol === -1
        ? userInput - 1
        : firstFreeCol;
    return (
        <div
            className="wordle-row" 
            style={{
                gridTemplateColumns: `repeat(${userInput}, 1fr)` //dynamic col display
            }}
        >
            {rowLetters.map((letter, colIndex) => ( //loops through each row -> sets each box in the row as a LetterBox
                <LetterBox //pass over only necessary info
                    key={colIndex}
                    letter={letter}
                    rowIndex={rowIndex}
                    colIndex={colIndex}
                    firstFreeCol={targetIndex}
                    isActive={
                        rowIndex === currentRow &&
                        !currRowGuessResults
                    }
                    result={currRowGuessResults?.[colIndex]}
                    boxSize={boxSize}
                    isLast={colIndex === userInput - 1}
                    inputRef={(element) => {
                        inputRefs.current[rowIndex * userInput + colIndex] = element;
                    }}
                    onLetterInput={onLetterInput} //passing handleLetterInput
                    onBackspace={onBackspace} //passing handleBackspace
                    onSubmitGuess={onSubmitGuess} //passing handleSubmitGuess
                    onRevealComplete={onRevealComplete} //passing handleRevealComplete
                />
            ))}
        </div>
    );
}

export default WordleRow;