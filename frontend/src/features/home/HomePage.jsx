import './HomePage.css';
import { useState } from 'react'

import { API_URL } from '../../config'; //now from config file
import { useNavigate } from 'react-router-dom';

function HomePage() {
    const [error, setError] = useState('');

    const navigate = useNavigate();

    async function createUser(){
        setError('');
        try {
            const result = await fetch(`${API_URL}/api/wordle/user`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify()
            });
        
            const data = await result.json();
        
            if (!result.ok) {
                setError(data.detail || data.message || 'Failed to create new user.');
                return;
            }
    
            navigate('/wordle', { 
                state: { 
                    userId: data.user_id 
                } 
            }); // send userInputLen and gameId to next page
    
        } catch (error) {
            console.error(error);
            setError(error.message || 'Unable to connect to the server');
        }
    }
    return (
        <div className="home-page">
            <div className="welcome-box">
                {error && (
                    <p className="error-message">
                        {error}
                    </p>
                )}
                <div className="welcome-content">
                    <h1>Welcome to Infinite Wordle!</h1>
                    <p>Infinite Wordle is a fun twist on the classic word-guessing game.</p>
                    <p> Pick the word length (5-8 letters) and begin Guessing. 
                        How fast you can guess the hidden word?</p>
                    <p>Click the start button to begin!</p>

                </div> 
            
                <button className="start-button" onClick={createUser}>
                    Start
                </button>

            </div>
        </div>
    )
}

export default HomePage;