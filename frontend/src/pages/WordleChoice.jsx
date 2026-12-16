import { useState } from 'react' //store info that changes over time
import './WordleChoice.css'
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom"; //better for page navigation than link bc of async functions


const API_URL = 'http://localhost:8000'

function WordleChoice() {
  const [userInput, setUserInput] = useState('')
  const [targetWord, setTargetWord] = useState('')
  const navigate = useNavigate();

  // variable that disables begin button if input is invalid (not between 5 and 8)
  const isValid = Number(userInput) >= 5 && Number(userInput) <= 8;

  async function sendInput() {
    try {
      const result = await fetch(`${API_URL}/api/wordle/board`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ userInput })
      });

      if (!result.ok) {
        throw new Error('Failed to create Wordle board');
      }

      const data = await result.json();
      setTargetWord(data.message);

      navigate('/wordle/board', { state: { userInput } }); // send userInput to next page

    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div className="page-container">
      
      <div className="getting-started-box">
        <div className="getting-started-content">
          <h1>Lets Get Started!</h1>
          <p>Select or Input a word length (5-8 letters):</p>
          <input
            className="input-field"
            type="number"
            placeholder="Enter a number 5-8"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            min="5"
            max="8"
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

       <p>{targetWord}</p>
    </div>
  )
}

export default WordleChoice;