import { useState, useEffect } from 'react';
import { API_URL } from '../../../config';
import '../styles/WordleScore.css';

function WordleScore({ userId }) {
    const [wins, setWins] = useState(0);
    const [totalGames, setTotalGames] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    useEffect(() => {
        async function getScores() {
            if (!userId) return;

            try {
                setIsLoading(true);
                setError('');

                const response = await fetch(
                    `${API_URL}/api/wordle/score/${userId}`
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.detail || 'Unable to retrieve scores'
                    );
                }

                setWins(data.win_score);
                setTotalGames(data.total_games);

            } catch (err) {
                console.error('Score retrieval error:', err);
                setError(err.message);

            } finally {
                setIsLoading(false);
            }
        }

        getScores();

    }, [userId]);

    if (isLoading) {
        return <div className="wordle-score">Loading scores...</div>;
    }

    if (error) {
        return <div className="wordle-score">{error}</div>;
    }

    return (
        <div className="wordle-score">
            <h3>Score</h3>

            <div className="score-item">
                <span>Wins:</span>
                <strong>{wins}</strong>
            </div>

            <div className="score-item">
                <span>Total Games:</span>
                <strong>{totalGames}</strong>
            </div>
        </div>
    );
}

export default WordleScore;