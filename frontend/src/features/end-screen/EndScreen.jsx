//Todo: determine if isLoading is necessary

import { useNavigate } from "react-router-dom";
import { useEffect, useState } from 'react';
import './EndScreen.css';

import { API_URL } from '../../config'; //now from config file

function EndScreen({ winStatus, gameId, userId }) {
    const [targetWord, setTargetWord] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        async function fetchTargetWord() {
            setIsLoading(true);
            setError('');
            setTargetWord('');

            try {
                const response = await fetch(
                    `${API_URL}/api/wordle/target-word/${gameId}/${userId}`
                );
                
                const data = await response.json();
                
                if (!response.ok || !data.target_word) {
                    throw new Error(data.detail || 'Unable to retrieve target word');
                }

                setTargetWord(data.target_word);

            } catch (error) {
                console.error(error);
                setError(error.message);
            } finally {
                setIsLoading(false);
            }
        }

        if (gameId) {
            fetchTargetWord();
        } else {
            setError('Game does not exist');
            setIsLoading(false);
        }
    }, [gameId]);

    async function deleteGame(destination, saveUser) {
        if (isDeleting) return;
        setIsDeleting(true);

        try {
            const response = await fetch(
                `${API_URL}/api/wordle/game/${gameId}/${userId}`,
                {
                    method: 'DELETE'
                }
            );
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.detail || 'Unable to retrieve target word');
            }

            sessionStorage.removeItem('gameId');
            sessionStorage.removeItem('userInput');
            if(saveUser){
                navigate(destination);
            }
            else{
                sessionStorage.removeItem('userId');
                navigate(destination);
            }
        } catch (error) {
            console.error(error);
            setError(error.message || 'Something went wrong. Please try again');
            
        } finally {
            setIsDeleting(false);
        }

        
    }

    return (
        <div className="end-screen-overlay">
            <div className="end-screen-modal">
                {error && (
                    <p className="error-message">
                        {error}
                    </p>
                )}
                {winStatus ? (
                    <h1 className="winner">You Win! 🎉</h1>
                ) : (
                    <h1 className="lost">You Lose! 💔</h1>
                )}
                <h2>Target Word: {targetWord || 'Loading...'}</h2>
                <p>Want to play again?</p>
                <p>(exiting will reset your score)</p>

                <div className="buttons">
                    {/* probably change to button with onClick to delete user */}
                    <button
                        className="back-button-end"
                        onClick={() => deleteGame('/', false)}
                        disabled={isDeleting}
                    >
                        Exit
                    </button>
                    {/* probably change to button with onClick to re-use userId */}
                    <button
                        className="again-button"
                        onClick={() => deleteGame('/wordle', true)}
                        disabled={isDeleting}
                    >
                        Again
                    </button>
                </div>
            </div>
            
        </div>
    );
}

export default EndScreen;