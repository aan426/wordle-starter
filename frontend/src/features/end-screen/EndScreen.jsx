import { Link } from "react-router-dom";
import { useEffect, useState } from 'react';

import './EndScreen.css';

const API_URL = 'http://localhost:8000'

function EndScreen({ winStatus, gameId }) {
    const [targetWord, setTargetWord] = useState('');
    console.log("EndScreen gameId:", gameId); 
    useEffect(() => {
        async function fetchTargetWord() {
            try {
                const response = await fetch(
                    `${API_URL}/api/wordle/target-word/${gameId}`
                );

                if (!response.ok) {
                    throw new Error('Unable to retrieve target word');
                }

                const data = await response.json();
                setTargetWord(data.target_word);

            } catch (error) {
                console.error(error);
            }
        }

        fetchTargetWord();
    }, [gameId]);

    return (
        <div className="end-screen-overlay">
            <div className="end-screen-modal">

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
                    <Link to="/" className='back-button'> 
                        exit
                    </Link>
                    {/* probably change to button with onClick to re-use userId */}
                    <Link to="/wordle" className='back-button'>
                        again
                    </Link>
                </div>
            </div>
            
        </div>
    );
}

export default EndScreen;