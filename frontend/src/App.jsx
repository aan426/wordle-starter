import { useState, useEffect } from 'react' //store info that changes over time
import './App.css'

const API_URL = 'http://localhost:8000'

function App() {
  // const [message, setMessage] = useState('')
  // const [loading, setLoading] = useState(true)
  const [userInput, setUserInput] = useState('')
  const [targetWord, setTargetWord] = useState('')


  // useEffect(() => {
  //   fetch(`${API_URL}/`)
  //     .then((response) => response.json())
  //     .then((data) => {
  //       setMessage(data.message)
  //       setLoading(false)
  //     })
  //     .catch((error) => {
  //       console.error('Error fetching from API:', error)
  //       setMessage('Failed to connect to API')
  //       setLoading(false)
  //     })
  // }, [])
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
    // <>
    //   <h1>Wordle</h1>
    //   <div className="card">
    //     <p>API Response: {loading ? 'Loading...' : message}</p>
    //   </div>
    // </>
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

export default App