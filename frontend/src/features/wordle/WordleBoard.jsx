// TODO, rec approach
// Add on screen keyboard
    // Build a keyboard using buttons in React
    // Use a third-party keyboard library
    // Use a hidden input field
    // Create a reusable keyboard component with a callback
// SessionStorage
    // Save board, currentRow, and guessResults whenever they change.
// Correct results
    // Check the API's win indicator and display a win message: done
// Loss results
    // Display a lose message: done with the target word: need
// Add a timer

import { useLocation, useNavigate } from 'react-router-dom'; //access to any state passed during navigation
import { useState, useRef, useEffect, use } from 'react'; //useRef allows for automatic cursor movement
//useState --> rerend, useRef --> keep track of things without needing to rerender
//useEffect perform this operation once you've updated/rerendered the component (ex: called a set useState)
import './WordleBoard.css';
import WordleRow from './components/WordleRow.jsx';
import useWordleGame from './hooks/useWordleGame.jsx';
import EndScreen from '../end-screen/EndScreen.jsx';
import WordleKeyboard from './components/WordleKeyBoard.jsx';
const API_URL = 'http://localhost:8000'


function WordleBoard() {
    const location = useLocation();
    const userInput = Number(location.state?.userInput || sessionStorage.getItem('userInput')); // if page refreshes, get info from sessionStorage
    const gameId = location.state?.gameId || sessionStorage.getItem('gameId');
    const boxSize = userInput <= 6 ? 75 : 60;
    const inputRefs = useRef([]); //hold references to input boxes

    // Moved all game logic to useWordleGame.jsx, all useStates variables are now managed by it
    const {
        board, 
        currentRow,
        guessResults,
        error,
        isSubmitting,
        showEndScreen,
        winStatus,
        handleLetterInput,
        handleBackspace,
        handleSubmitGuess,
        handleRevealComplete
    } = useWordleGame(userInput, gameId, inputRefs);

    // This triggers after currentRow gets updated
    useEffect(() => { //runs after setCurrentRow rerender is complete
        if (currentRow <= userInput) {
            inputRefs.current[currentRow * userInput]?.focus();
        }
    }, [currentRow]); // says which variable update triggers the operation

    return (
        <div className="wordle-board-page">
            <h1>Wordle Board</h1>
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
                <WordleKeyboard 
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
            {showEndScreen && (
                <EndScreen 
                    winStatus={winStatus} 
                    gameId={gameId}
                />
            )}
        </div>
    );
}
export default WordleBoard;