import { useState, useEffect } from 'react'; //useRef allows for automatic cursor movement
// import EndScreen from './EndScreen';

import { API_URL } from '../../../config'; //now from config file

// Storing Game Logic
function useWordleGame(userInput, gameId, inputRefs, userId) {
    // // Get from backend
    // const[userId, setUserId] = useState('');

    //Game board
    const [board, setBoard] = useState(
        Array.from({length: userInput + 1}, () => Array(userInput).fill('')) //set board to be array with (n+1, n) sizing
    );
    const [currentRow, setCurrentRow] = useState(0); //Track the current row
    const [guessResults, setGuessResults] = useState({}); //saves all results
    
    //Game status
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false); // to prevent users from submitting multiple times
    const [showEndScreen, setShowEndScreen] = useState(false);
    const [winStatus, setWinStatus] = useState(null);

    // Restoration status
    const [isRestoring, setIsRestoring] = useState(true);
    const [restoreError, setRestoreError] = useState('');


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
        if (isRestoring || isSubmitting || guessResults[currentRow]) {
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
                method: 'POST',
                headers: {
                    'Content-Type':'application/json'
                },
                body: JSON.stringify({ 
                    game_id : gameId,
                    user_id : userId,
                    guess : guess
                })
            });

            const data = await result.json();
            
            // console.log("Status:", result.status);
            // console.log("Response:", data);
            // console.log("Game ID:", gameId);
            // console.log("User ID:", userId);
            // console.log("Guess:", guess);

            if(!result.ok || !data.valid){
                setError(data.message || data.detail || 'Invalid Guess');
                
                return;
            }

            // setGuessResults(data.result); //this just replaces the current saved result
            setGuessResults(prev => ({
                ...prev, // now we save all past results
                [currentRow]: data.result // with the current
            }));

            setWinStatus(data.win_status);
        } catch (err){
            console.error(err);
            setError(err.message || 'Something went wrong. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    }

    function handleRevealComplete(rowIndex){
        if (currentRow !== rowIndex || !guessResults[rowIndex]) {
            return;
        }

        if(winStatus){
            // setWinStatus(true);
            setShowEndScreen(true);
            return;
        }

        //No more guesses left
        if(currentRow === userInput){
            setWinStatus(false);
            setShowEndScreen(true);
            return;
        }

        setCurrentRow(prev => prev + 1); //ensure we are advancing to the next row correctly
    }

    // Setup / restore game
    useEffect(() => {
        async function restoreGame() {
            setIsRestoring(true);
            setRestoreError('');

            try {
                if(!gameId || !userId){
                    throw new Error('No active game found.');
                }

                const response = await fetch(
                    `${API_URL}/api/wordle/game/${gameId}/${userId}`
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.detail || 'Unable to restore game'
                    );
                }

                const inputLength = Number(data.user_input);
                if (!Number.isInteger(inputLength) ||
                    inputLength < 5 || inputLength > 8) {
                    throw new Error('Invalid game configuration.');
                }

                // setUserInput(inputLength);
                // setUserId(data.user_id);

                // Reconstruct / Initialize empty board
                const restoredBoard = Array.from(
                    { length: userInput + 1 },
                    () => Array(userInput).fill('')
                );

                // Reconstruct previous guesses and their results
                const restoredResults = {};

                data.guess_history.forEach((entry, index) => {
                    restoredBoard[index] = entry.guess.split('');
                    restoredResults[index] = entry.result;
                });

                setBoard(restoredBoard);
                setGuessResults(restoredResults);

                // Restore the next available row
                setCurrentRow(
                    Math.min(data.guesses_used, userInput)
                );

                // Restore game completion status
                setWinStatus(data.win_status);
                setShowEndScreen(data.is_finished);

            } catch (error) {
                console.error('Game restoration error:', error);
                setRestoreError(error.message);
            } finally {
                setIsRestoring(false);
            }
        }

        restoreGame();

    }, [gameId]);

    return {
        userId,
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
    };
}

export default useWordleGame;