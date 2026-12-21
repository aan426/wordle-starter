import { useState, useEffect } from 'react';

//All the parameters are called props
function LetterBox({
    letter,
    rowIndex,
    colIndex,
    firstFreeCol,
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
    const [showResult, setShowResult] = useState(false);

    // Ensure animation only reveals color one at a time
    useEffect(() => {
        setShowResult(false);

        if (result === undefined) return;

        const timer = setTimeout(() => {
            setShowResult(true);
        }, colIndex * 300 + 300);

        return () => clearTimeout(timer);
    }, [result, colIndex]);

    return (
        <input
            ref={inputRef}
            className={`letter-box ${
                showResult && result !== undefined
                    ? `result-${result}`
                    : ''
            } ${
                result !== undefined ? 'flipping' : ''
            } ${
                colIndex !== firstFreeCol ? 'no-click' : ''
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