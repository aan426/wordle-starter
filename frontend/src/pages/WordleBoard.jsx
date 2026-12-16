import { useLocation } from 'react-router-dom'; //access to any state passed during navigation
import { useState} from 'react';

import './WordleBoard.css'

function WordleBoard() {
    const location = useLocation();
    const userInput = Number(location.state?.userInput || 5);
    const boxSize = userInput <= 6 ? 75 : 60;

    const [board, setBoard] = useState(
        Array.from({length: userInput + 1}, () => Array(userInput).fill('')) //set board to be array with (n+1, n) sizing
    );
    //Track the current row
    const [currentRow, setCurrentRow] = useState(0);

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
                                    className="letter-box"
                                    type="text"
                                    maxLength="1"
                                    value={letter}
                                    disabled={rowIndex !== currentRow}
                                    style={{
                                        width: `${boxSize}px`,
                                        height: `${boxSize}px`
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