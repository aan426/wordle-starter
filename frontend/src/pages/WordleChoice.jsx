import { useState } from 'react' //store info that changes over time
import './WordleChoice.css'
import { Link } from "react-router-dom";


const API_URL = 'http://localhost:8000'

function WordleChoice() {
  // const [message, setMessage] = useState('')
  // const [loading, setLoading] = useState(true)
  const [userInput, setUserInput] = useState('')
  const [targetWord, setTargetWord] = useState('')


  async function sendInput(){
    const result = await fetch(`${API_URL}/api/wordle/board`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ userInput })
    });
    const data = await result.json();
    setTargetWord(data.message);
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

          <button className="begin-button" onClick={sendInput}>
            Begin
          </button>

        </div>
      </div>

       <p>{targetWord}</p>
    </div>
  )
}

export default WordleChoice;