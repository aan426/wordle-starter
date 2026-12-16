import { useState } from 'react' //store info that changes over time
import './Wordle.css'

const API_URL = 'http://localhost:8000'

function Wordle() {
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
    <div>
      <input
        type="number"
        placeholder="Enter a number 5-8"
        value={userInput}
        onChange={(e) => setUserInput(e.target.value)}
        min="5"
        max="8"
      />

      <button onClick={sendInput}>
        Continue
      </button>

       <p>{targetWord}</p>
    </div>
  )
}

export default Wordle