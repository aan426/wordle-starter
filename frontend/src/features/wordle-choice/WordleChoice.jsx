import { useState } from 'react' //store info that changes over time
import './WordleChoice.css'
import { Link } from "react-router-dom";
import { useNavigate, useLocation } from "react-router-dom"; //better for page navigation than link bc of async functions

import { API_URL } from '../../config'; //now from config file

function WordleChoice() {
  const [userInput, setUserInput] = useState('')
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const location = useLocation();
  const userId = location.state?.userId; //if empty, backend will handle it

  // variable that disables begin button if input is invalid (not between 5 and 8)
  const isValid = Number(userInput) >= 5 && Number(userInput) <= 8;

  async function sendInput() {
    try {
      const result = await fetch(`${API_URL}/api/wordle/game`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ user_input : Number(userInput), user_id : userId })
      });

      const data = await result.json();

      if (!result.ok) {
        setError(data.detail || data.message || 'Failed to create Wordle board.');
        return;
      }

      // Save session state even if page refreshes
      sessionStorage.setItem('gameId', data.game_id);
      sessionStorage.setItem('userInput', userInput);
      // sessionStorage.setItem('userId', data.user_id);

      navigate('/wordle/board', { 
        state: { 
          gameId: data.game_id,
          userInput: userInput
        } 
      }); // send gameId to next page

    } catch (error) {
      console.error(error);
      setError(error.message || 'Unable to connect to the server');
    }
  }

  return (
    <div className="page-container">
      
      <div className="getting-started-box">
        {error && (
            <p className="error-message">
                {error}
            </p>
        )}
        <div className="getting-started-content">
          <h1>Lets Get Started!</h1>
          <p>Select or Input a word length (5-8 letters):</p>
          <input
            className="input-field"
            type="number"
            placeholder="Enter a number 5-8"
            value={userInput}
            onChange={(e) => {
                const value = e.target.value;
                // ensure only whole numbers are input
                if (value === '' || /^\d+$/.test(value)) {
                    setUserInput(value);
                }
            }}
            min="5"
            max="8"
            step="1"
          />
        </div>

        <div className="buttons">
          <Link to="/" className='back-button'>
            Return
          </Link>

          {isValid ? (
            <button className="begin-button" onClick={sendInput}>
              Begin
            </button>
          ) : (
            <button className="begin-button disabled" disabled>
              Begin
            </button>
          )}

        </div>
      </div>
    </div>
  )
}

export default WordleChoice;