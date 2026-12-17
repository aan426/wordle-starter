import { useLocation } from 'react-router-dom'; //access to any state passed during navigation
import { useState, useRef } from 'react'; //useRef allows for automatic cursor movement
//useState --> rerend, useRef --> keep track of things without needing to rerender

import './WordleBoard.css'
const API_URL = 'http://localhost:8000'


function WordleBoard() {
    const location = useLocation();
    const userInput = Number(location.state?.userInput || sessionStorage.getItem('userInput')); // if page refreshes, get info from sessionStorage
    const gameId = location.state?.gameId || sessionStorage.getItem('gameId');
    const boxSize = userInput <= 6 ? 75 : 60;

    const [board, setBoard] = useState(
        Array.from({length: userInput + 1}, () => Array(userInput).fill('')) //set board to be array with (n+1, n) sizing
    );
    const [currentRow, setCurrentRow] = useState(0); //Track the current row
    const inputRefs = useRef([]); //hold references to input boxes
    const [guessResults, setGuessResults] = useState({});
    const [error, setError] = useState('');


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

    async function handleSubmitGuess(rowIndex, colIndex){
        if(colIndex !== userInput - 1){
            setError('Please fill in every box');
            return;
        }
        setError('');

        const guess = board[rowIndex].join('');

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
            // if(!data.valid){
            //     setError(data.message);
            //     return;
            // }

            // console.log(data.result)
            // setGuessResults(data.result);
        }
        catch{
            console.error(error);
        }
    }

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
                        <div 
                            className="wordle-row" 
                            key={rowIndex}
                            style={{
                                gridTemplateColumns: `repeat(${userInput}, 1fr)` //dynamic col display -> ex: repeat(6, 1fr) means 6 equally sized columns
                            }}
                        >
                            {row.map((letter, colIndex) => ( //loops through each row -> sets each box in the row as an input
                                <input
                                    key={colIndex}
                                    ref={(element) => { //ref= says to save this HTML element (<input>) 
                                        inputRefs.current[rowIndex * userInput + colIndex] = element; //storing the reference of the input html into inputRefs
                                    }}
                                    className="letter-box"
                                    type="text"
                                    maxLength="1"
                                    value={letter}
                                    disabled={rowIndex !== currentRow}
                                    style={{
                                        width: `${boxSize}px`,
                                        height: `${boxSize}px`
                                    }}

                                    onChange={(e) => 
                                        handleLetterInput(rowIndex, colIndex, e.target.value)
                                    }

                                    onKeyDown={(e) => {
                                        if (e.key === 'Backspace') {
                                            handleBackspace(rowIndex, colIndex);
                                        }
                                        if (e.key === 'Enter') {
                                            handleSubmitGuess(rowIndex, colIndex);
                                        }
                                    }}
                                />
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
export default WordleBoard;