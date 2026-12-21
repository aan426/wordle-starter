//Todo: determine if isLoading is necessary

import { useNavigate } from "react-router-dom";
import { useEffect, useState } from 'react';
import './EndScreen.css';

import {
    getTargetWord,
    getUserScore,
    deleteWordleGame,
    deleteWordleUser
} from '../../services/wordleApi';

function EndScreen({ winStatus, gameId, userId }) {
    const [targetWord, setTargetWord] = useState('');
    const [wins, setWins] = useState(0);
    const [totalGames, setTotalGames] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    // Replacing two fetches into one Promise.all(), moved api calls to wordleApi.js
    useEffect(() => {
        async function fetchEndScreenData() {
            setIsLoading(true);
            setError('');

            try {
                const [targetWordData, scoreData] = await Promise.all([
                    getTargetWord(gameId, userId),
                    getUserScore(userId)
                ]);

                setTargetWord(targetWordData);
                setWins(scoreData.wins);
                setTotalGames(scoreData.totalGames);

            } catch (error) {
                console.error(error);
                setError(error.message);

            } finally {
                setIsLoading(false);
            }
        }

        if (gameId && userId) {
            fetchEndScreenData();
        } else {
            setError('Game or user does not exist');
        }

    }, [gameId, userId]);

    if (isLoading) {
        return <div className="wordle-score">Loading scores...</div>;
    }

    if (error) {
        return <div className="wordle-score">{error}</div>;
    }

    async function deleteGame(destination, saveUser) {
        if (isDeleting) return;

        setIsDeleting(true);
        setError('');

        try {
            await deleteWordleGame(gameId, userId);

            // If exiting, also delete the user
            if (!saveUser) {
                await deleteWordleUser(userId);
            }

            sessionStorage.removeItem('gameId');
            sessionStorage.removeItem('userInput');

            if (!saveUser) {
                sessionStorage.removeItem('userId');
            }


        } catch (error) {
            console.error(error);
            setError(error.message || 'Something went wrong. Please try again');

        } finally {
            setIsDeleting(false);
            navigate(destination);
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
                <p className="scores">
                    Current Scores:<br />
                    Wins: {wins}<br />
                    Total Games: {totalGames}
                </p>
                <p className="play-again">Want to play again?</p>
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