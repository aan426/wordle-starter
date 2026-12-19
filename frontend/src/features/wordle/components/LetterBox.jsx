//All the parameters are called props
function LetterBox({
    letter,
    rowIndex,
    colIndex,
    isActive, //replacement for currentRow because letter box just needs to know if it's active
    result, //letter box only needs to know its own result
    boxSize,
    inputRef, //letter box only needs to know its own ref
    isLast,
    onLetterInput,
    onBackspace,
    onSubmitGuess,
    onRevealComplete
}) {
    return (
        <input
            ref={inputRef}
            className={`letter-box ${
                result !== undefined
                    ? `result-${result}`
                    : ''
            } ${
                result !== undefined ? 'flipping' : ''
            } ${
                colIndex !== 0 ? 'no-click' : ''
            }`}
            type="text"
            maxLength="1"
            value={letter}
            disabled={!isActive}
            style={{
                width: `${boxSize}px`,
                height: `${boxSize}px`,
                animationDelay: `${colIndex * 300}ms`
            }}
            onChange={(e) =>
                onLetterInput(rowIndex, colIndex, e.target.value)
            }
            onKeyDown={(e) => {
                if (e.key === 'Backspace') {
                    onBackspace(rowIndex, colIndex);
                }

                if (e.key === 'Enter') {
                    onSubmitGuess();
                }
            }}
            onAnimationEnd={() => {
                if (result !== undefined && isLast) {
                    onRevealComplete(rowIndex);
                }
            }}
        />
    );
}

export default LetterBox;