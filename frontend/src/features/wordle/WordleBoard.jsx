// TODO:
// fix user id logic

import { useNavigate } from 'react-router-dom'; //access to any state passed during navigation
import { useRef, useEffect } from 'react'; //useRef allows for automatic cursor movement
//useState --> rerend, useRef --> keep track of things without needing to rerender
//useEffect perform this operation once you've updated/rerendered the component (ex: called a set useState)
import './WordleBoard.css';
import WordleRow from './components/WordleRow.jsx';
import useWordleGame from './hooks/useWordleGame.jsx';
import EndScreen from '../end-screen/EndScreen.jsx';
import WordleKeyBoard from './components/WordleKeyBoard.jsx';
import WordleScore from './components/WordleScore.jsx';
import WordleTimer from './components/WordleTimer.jsx';

function WordleBoard() {
    // const location = useLocation();
    const gameId = sessionStorage.getItem('gameId');
    const userId = sessionStorage.getItem('userId');
    const userInput = Number(sessionStorage.getItem('userInput'));
    const inputRefs = useRef([]); //hold references to input boxes
    const boxSize = userInput <= 6 ? 75 : 60;
    const navigate = useNavigate();

    // Moved all game logic to useWordleGame.jsx, all useStates variables are now managed by it
    const {
        board, 
        currentRow,
        guessResults,
        error,
        isRestoring,
        restoreError,
        isSubmitting,
        showEndScreen,
        winStatus,
        handleLetterInput,
        handleBackspace,
        handleSubmitGuess,
        handleRevealComplete
    } = useWordleGame(userInput, gameId, inputRefs, userId);


    // This triggers after currentRow gets updated
    useEffect(() => { //runs after setCurrentRow rerender is complete
        if (!isRestoring && currentRow <= userInput && !showEndScreen) {
            inputRefs.current[currentRow * userInput]?.focus();
        }
    }, [currentRow, isRestoring, showEndScreen, userInput]); // says which variable update triggers the operation

    // Initialize timer when game starts / refreshes
    useEffect(() => {
        if (!gameId) return;

        const startKey = `wordle_start_${gameId}`;

        // Only initialize if this game doesn't already have a timer
        if (!sessionStorage.getItem(startKey)) {
            sessionStorage.setItem(startKey, Date.now());
        }
    }, [gameId]);

    // Validate game information
    if (!gameId || !userInput) {
        return (
            <div className="wordle-board-page">
                <h1>No active game found</h1>
                <p>Please start a new game.</p>
                <button
                    className="back-button"
                    onClick={() => navigate('/wordle')}
                >
                    ← Back
                </button>
            </div>
        );
    }

    // Wait for backend restoration
    if (isRestoring) {
        return (
            <div className="wordle-board-page">
                <h1>Infinite Wordle</h1>
                <p>Restoring your game...</p>
            </div>
        );
    }

    // Handle restoration errors
    if (restoreError) {
        return (
            <div className="wordle-board-page">
                <h1>Unable to restore game</h1>
                <button
                    className="back-button"
                    onClick={() => navigate('/wordle')}
                >
                    ← Back
                </button>
            </div>
        );
    }
    
    return (
        <div className="wordle-board-page">
            <h1>Infinite Wordle</h1>
            {error && (
                <p className="error-message">
                    {error}
                </p>
            )}
            <div className="wordle-game-layout">

                <div className="wordle-sidebar">

                    <button
                        className="back-button"
                        onClick={() => navigate('/wordle', { 
                            state: { 
                                userId: userId 
                            } 
                        })}
                    >
                        ← Back
                    </button>

                    <WordleScore
                        userId={userId}
                    />

                </div>
                <div 
                    className="wordle-board-container"
                    // dynamically change box size for user input
                    style={{
                        width: `${Number(userInput) * (userInput <= 6 ? 95 : 75)}px`, //allows for dynamic width change of wordle box
                    }}
                >
                    <div className="wordle-board-content">
                        {board.map((row, rowIndex) => ( //dynamically creates n+1 divs (1 for each row)
                            <WordleRow //moved row and letter box handling to components
                                key={rowIndex}
                                rowLetters={row}
                                rowIndex={rowIndex}
                                currentRow={currentRow}
                                currRowGuessResults={guessResults[rowIndex]}
                                boxSize={boxSize}
                                userInput={userInput}
                                inputRefs={inputRefs}
                                onLetterInput={handleLetterInput}
                                onBackspace={handleBackspace}
                                onSubmitGuess={handleSubmitGuess}
                                onRevealComplete={handleRevealComplete}
                            />
                        ))}
                    </div>
                    <WordleKeyBoard 
                        onLetterInput={handleLetterInput}
                        onBackspace={handleBackspace}
                        onSubmitGuess={handleSubmitGuess}
                        currentRow={currentRow}
                        userInput={userInput}
                        board={board}
                        isSubmitting={isSubmitting}
                        isRowSubmitted={!!guessResults[currentRow]}
                        inputRefs={inputRefs}
                        guessResults={guessResults}
                    />
                </div>

                <div className="wordle-timer-sidebar">
                    <WordleTimer
                        gameId={gameId}
                        isFinished={showEndScreen}
                    />
                </div>

                {showEndScreen && (
                    <EndScreen 
                        winStatus={winStatus} 
                        gameId={gameId}
                        userId={userId}
                    />
                )}
            </div>
        </div>
    );
}
export default WordleBoard;