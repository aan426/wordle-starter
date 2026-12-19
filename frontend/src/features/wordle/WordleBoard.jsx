// TODO, rec approach
// Add on screen keyboard
    // Build a keyboard using buttons in React
    // Use a third-party keyboard library
    // Use a hidden input field
    // Create a reusable keyboard component with a callback
// SessionStorage
    // Save board, currentRow, and guessResults whenever they change.
// Correct results
    // Check the API's win indicator and display a win message.
// Loss results
    // Display a lose message with the target word
// Add a timer

import { useLocation } from 'react-router-dom'; //access to any state passed during navigation
import { useState, useRef, useEffect } from 'react'; //useRef allows for automatic cursor movement
//useState --> rerend, useRef --> keep track of things without needing to rerender
//useEffect perform this operation once you've updated/rerendered the component (ex: called a set useState)
import './WordleBoard.css'
import WordleRow from './components/WordleRow.jsx'
const API_URL = 'http://localhost:8000'


function WordleBoard() {
    const location = useLocation();
    const userInput = Number(location.state?.userInput || sessionStorage.getItem('userInput')); // if page refreshes, get info from sessionStorage
    const gameId = location.state?.gameId || sessionStorage.getItem('gameId');
    const boxSize = userInput <= 6 ? 75 : 60;

    //saves all word guesses
    const [board, setBoard] = useState(
        Array.from({length: userInput + 1}, () => Array(userInput).fill('')) //set board to be array with (n+1, n) sizing
    );
    const [currentRow, setCurrentRow] = useState(0); //Track the current row
    const inputRefs = useRef([]); //hold references to input boxes
    const [guessResults, setGuessResults] = useState({}); //saves all results
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false); // to prevent users from submitting multiple times


    function handleLetterInput(rowIndex, colIndex, value) {
        //limit to adding letters only
        const letter = value.replace(/[^a-zA-Z]/g, '').toUpperCase().slice(0, 1); //replace() remove if not a letter, toUpperCase, slice() 1 character is stored

        //Need a copy to update board state
        const updatedBoard = [...board];
        updatedBoard[rowIndex] = [...updatedBoard[rowIndex]];

        //Update & save specific letter box in board
        updatedBoard[rowIndex][colIndex] = letter;
        setBoard(updatedBoard); //updates board

        //moves focus to next box (if possible) if a letter was entered
        if (letter && colIndex < userInput - 1) {
            inputRefs.current[rowIndex * userInput + colIndex + 1]?.focus(); //.focus is a DOM method that allows a user to interact with an element without clicking on it. if the next input reference exists, .focus() says to the browser to move the cursor there
        }
    }

    function handleBackspace(rowIndex, colIndex){
        const updatedBoard = [...board];
        updatedBoard[rowIndex] = [...updatedBoard[rowIndex]]

        //delete current input if there's a letter
        if(updatedBoard[rowIndex][colIndex] != ''){
            updatedBoard[rowIndex][colIndex] = '';
            setBoard(updatedBoard);

        } else if (colIndex > 0) {
            // Otherwise, move to the previous box
            inputRefs.current[rowIndex * userInput + colIndex - 1]?.focus();

            updatedBoard[rowIndex][colIndex - 1] = '';
            setBoard(updatedBoard);
        }
    }

    async function handleSubmitGuess(){
        // Check that a submission isn't underway
        if (isSubmitting || guessResults[currentRow]) {
            return;
        }

        const guess = board[currentRow].join('');

        // Check that the submission length is the full length
        if(guess.length !== userInput){
            setError('Please fill in every box');
            return;
        }

        setError('');
        setIsSubmitting(true);        

        try {
            const result = await fetch(`${API_URL}/api/wordle/guess`, {
                method: 'Post',
                headers: {
                    'Content-Type':'application/json'
                },
                body: JSON.stringify({ 
                    game_id : gameId,
                    guess : guess
                })
            });

            const data = await result.json();
            
            console.log("Status:", result.status);
            console.log("Response:", data);
            console.log("Game ID:", gameId);
            console.log("Guess:", guess);

            if(!result.ok || !data.valid){
                setError(data.message || 'Unable to submit guess');
                return;
            }

            // setGuessResults(data.result); //this just replaces the current saved result
            setGuessResults(prev => ({
                ...prev, // now we save all past results
                [currentRow]: data.result // with the current
            }));
            // setCurrentRow(rowIndex + 1); //moved to after animation is done
        } catch (err){
            console.error(err);
            setError('Something went wrong. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    }

    function handleRevealComplete(rowIndex){
        if(currentRow === rowIndex && guessResults[rowIndex]){
            setCurrentRow(prev => prev + 1); //ensure we are advancing to the next row correctly
        }
    }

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
                        <WordleRow 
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
                        // <div 
                        //     className="wordle-row" 
                        //     key={rowIndex}
                        //     style={{
                        //         gridTemplateColumns: `repeat(${userInput}, 1fr)` //dynamic col display -> ex: repeat(6, 1fr) means 6 equally sized columns
                        //     }}
                        // >
                        //     {row.map((letter, colIndex) => ( //loops through each row -> sets each box in the row as an input
                        //         // <input
                        //         //     key={colIndex}
                        //         //     ref={(element) => { //ref= says to save this HTML element (<input>) 
                        //         //         inputRefs.current[rowIndex * userInput + colIndex] = element; //storing the reference of the input html into inputRefs
                        //         //     }}
                        //         //     // className="letter-box"
                        //         //     className={`letter-box ${
                        //         //         guessResults[rowIndex]
                        //         //             ? `result-${guessResults[rowIndex][colIndex]}` //adding a number to the end of the class name once a result has been submitted
                        //         //             : ''
                        //         //     } ${
                        //         //         guessResults[rowIndex] ? 'flipping' : '' // animation targets .letter-box.flipping
                        //         //     }`}
                        //         //     type="text"
                        //         //     maxLength="1"
                        //         //     value={letter}
                        //         //     disabled={rowIndex !== currentRow || Boolean(guessResults[rowIndex])}
                        //         //     style={{
                        //         //         width: `${boxSize}px`,
                        //         //         height: `${boxSize}px`,
                        //         //         animationDelay: `${colIndex * 300}ms` //for flipping delay
                        //         //     }}

                        //         //     onChange={(e) => 
                        //         //         handleLetterInput(rowIndex, colIndex, e.target.value)
                        //         //     }

                        //         //     onKeyDown={(e) => {
                        //         //         if (e.key === 'Backspace') {
                        //         //             handleBackspace(rowIndex, colIndex);
                        //         //         }
                        //         //         if (e.key === 'Enter') {
                        //         //             handleSubmitGuess();
                        //         //         }
                        //         //     }}
                        //         //     onAnimationEnd={() => {
                        //         //         if (currentRow === rowIndex && guessResults[rowIndex] && colIndex === userInput - 1) {
                        //         //             handleRevealComplete(rowIndex);
                        //         //         }
                        //         //     }}
                        //         // />
                        //         <LetterBox //pass over only necessary info
                        //             key={colIndex}
                        //             letter={letter}
                        //             rowIndex={rowIndex}
                        //             colIndex={colIndex}
                        //             isActive={
                        //                 rowIndex === currentRow &&
                        //                 !guessResults[rowIndex]
                        //             }
                        //             result={guessResults[rowIndex]?.[colIndex]}
                        //             boxSize={boxSize}
                        //             isLast={colIndex === userInput - 1}
                        //             inputRef={(element) => {
                        //                 inputRefs.current[rowIndex * userInput + colIndex] = element;
                        //             }}
                        //             onLetterInput={handleLetterInput}
                        //             onBackspace={handleBackspace}
                        //             onSubmitGuess={handleSubmitGuess}
                        //             onRevealComplete={handleRevealComplete}
                        //         />
                        //     ))}
                        // </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
export default WordleBoard;